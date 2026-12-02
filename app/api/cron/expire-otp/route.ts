import { NextRequest, NextResponse } from 'next/server'
import { createDataClient } from '@/app/lib/supabase/data'
import { OTP_WINDOW_MS, settleOtpRequest, type OtpRow } from '@/app/lib/otp-settlement'

/**
 * Settles numbers that are past their 20-minute window, so buyers who closed
 * the page still get their refund. Safe to run as often as you like: each
 * order can only be refunded once.
 *
 * If CRON_SECRET is set, callers must send `Authorization: Bearer <CRON_SECRET>`.
 */
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET
  if (secret && request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createDataClient()
  const cutoff = new Date(Date.now() - OTP_WINDOW_MS).toISOString()

  const { data: stale, error } = await supabase
    .from('otp_requests')
    .select('*')
    .eq('status', 'pending')
    .lt('created_at', cutoff)
    .order('created_at', { ascending: true })
    .limit(50)

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }

  let refunded = 0
  let received = 0
  const failures: string[] = []

  for (const row of stale ?? []) {
    try {
      const result = await settleOtpRequest(supabase, row as OtpRow)
      if (result.status === 'received') received++
      else if (result.status !== 'pending' && result.refunded) refunded++
    } catch (e) {
      failures.push(`${row.id}: ${e instanceof Error ? e.message : String(e)}`)
    }
  }

  return NextResponse.json({ success: failures.length === 0, checked: stale?.length ?? 0, refunded, received, failures })
}
