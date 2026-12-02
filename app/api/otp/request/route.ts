import { NextRequest, NextResponse } from 'next/server'
import { currentUserId } from '@/app/lib/clerk/server'
import { createDataClient } from '@/app/lib/supabase/data'
import { getNumber, getFormattedServices, setStatus } from '@/app/lib/sms-activate'
import { OTP_WINDOW_MS } from '@/app/lib/otp-settlement'

export async function POST(request: NextRequest) {
  try {
    const userId = await currentUserId()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = createDataClient()
    const body = await request.json()
    const { country, service, serviceName, countryName, referralCode } = body

    if (!country || !service) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Server-side price recalculation — never trust client price
    const formattedServices = await getFormattedServices(country)
    const matched = formattedServices.find((s) => s.code === service)
    if (!matched) {
      return NextResponse.json({ error: 'Invalid service for this country' }, { status: 400 })
    }
    let basePrice = matched.price
    let discount = 0
    let referralData: any = null

    if (referralCode) {
      const { data: refCode } = await supabase
        .from('referral_codes')
        .select('*')
        .eq('code', referralCode.toUpperCase())
        .eq('active', true)
        .single()

      if (refCode) {
        referralData = refCode
        discount = Math.round((basePrice * refCode.discount_percent) / 100)
        basePrice = basePrice - discount
      }
    }

    const result = await getNumber(country, service)

    if (!result.phoneNumber) {
      return NextResponse.json({ error: 'Failed to get number' }, { status: 500 })
    }

    // Atomic wallet deduction + transaction insert
    const { data: walletResult } = await supabase.rpc('deduct_wallet', {
      p_user_id: userId,
      p_amount: basePrice,
      p_description: `${serviceName || service} OTP - ${countryName || country} (${result.phoneNumber})`,
      p_referral_code_id: referralData?.id || null,
    })

    const walletData = walletResult as unknown as { success: boolean; error?: string }
    if (!walletData?.success) {
      // We already hold the number with the provider; release it so we aren't charged for it.
      await setStatus(result.activationId.toString(), 'CANCELLED')
      return NextResponse.json({ error: walletData?.error || 'Payment failed' }, { status: 400 })
    }

    const { data: otpRequest, error: insertError } = await supabase
      .from('otp_requests')
      .insert({
        user_id: userId,
        country_code: country,
        service,
        phone_number: result.phoneNumber,
        provider_number_id: result.activationId.toString(),
        status: 'pending',
        amount_paid: basePrice,
        referral_code_id: referralData?.id || null,
      })
      .select()
      .single()

    if (insertError || !otpRequest) {
      // The wallet was charged but the order couldn't be saved: release the number and pay the user back.
      await setStatus(result.activationId.toString(), 'CANCELLED')
      await supabase.rpc('refund_wallet', {
        p_user_id: userId,
        p_amount: basePrice,
        p_description: `Refund: ${serviceName || service} order could not be completed`,
      })
      return NextResponse.json({ error: 'We could not complete that order. Your wallet has been refunded.' }, { status: 500 })
    }

    // Referral commission via atomic RPC
    if (referralData) {
      const commission = Math.round((basePrice * referralData.commission_percent) / 100)
      await supabase.rpc('transfer_commission', {
        p_influencer_id: referralData.influencer_id,
        p_amount: commission,
        p_referral_code_id: referralData.id,
        p_description: `Commission from ${serviceName || service} OTP`,
      })
    }

    return NextResponse.json({
      success: true,
      request: {
        id: otpRequest.id,
        status: 'pending',
        phone_number: otpRequest.phone_number,
        amount_paid: otpRequest.amount_paid,
        expiresAt: new Date(new Date(otpRequest.created_at).getTime() + OTP_WINDOW_MS).toISOString(),
      },
      id: otpRequest.id,
      phoneNumber: result.phoneNumber,
      amountCharged: basePrice,
      discount,
    })
  } catch (error: any) {
    console.error('OTP request error:', error)
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 })
  }
}
