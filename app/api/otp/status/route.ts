import { NextRequest, NextResponse } from 'next/server'
import { currentUserId } from '@/app/lib/clerk/server'
import { createDataClient } from '@/app/lib/supabase/data'
import { settleOtpRequest, type OtpRow } from '@/app/lib/otp-settlement'

export async function GET(request: NextRequest) {
  try {
    const userId = await currentUserId()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = createDataClient()
    const requestId = request.nextUrl.searchParams.get('id')

    if (!requestId) {
      return NextResponse.json({ error: 'Request ID required' }, { status: 400 })
    }

    const { data: otpRequest } = await supabase
      .from('otp_requests')
      .select('*')
      .eq('id', requestId)
      .eq('user_id', userId)
      .single()

    if (!otpRequest) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 })
    }

    const result = await settleOtpRequest(supabase, otpRequest as OtpRow)

    return NextResponse.json({
      id: otpRequest.id,
      phone_number: otpRequest.phone_number,
      ...result,
    })
  } catch (error: any) {
    console.error('OTP status error:', error)
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 })
  }
}
