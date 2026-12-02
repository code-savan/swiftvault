import { getStatus, setStatus } from '@/app/lib/sms-activate'

/** A number that hasn't received a code in this window is cancelled and refunded. */
export const OTP_WINDOW_MS = 20 * 60 * 1000

type DataClient = ReturnType<typeof import('@/app/lib/supabase/data').createDataClient>

export type OtpRow = {
  id: string
  status: string
  otp: string | null
  phone_number: string | null
  provider_number_id: string | null
  amount_paid: number | null
  created_at: string
  refunded_at?: string | null
}

export type Settlement =
  | { status: 'received'; otp: string }
  | { status: 'pending'; expiresAt: string }
  | { status: 'failed' | 'timeout'; refunded: boolean; amountRefunded: number }

/**
 * Cancels the number with the provider, then refunds the wallet.
 * The refund runs in one locked database function, so calling this twice
 * (a poll and the cron job at the same moment) can't pay out twice.
 */
export async function refundOtpRequest(supabase: DataClient, row: OtpRow, reason: 'failed' | 'timeout') {
  if (row.provider_number_id) {
    await setStatus(row.provider_number_id, 'CANCELLED')
  }
  const { data, error } = await supabase.rpc('refund_otp_request', {
    p_request_id: row.id,
    p_reason: reason,
  })
  if (error) throw new Error(`Refund failed for ${row.id}: ${error.message}`)
  const result = data as { success: boolean; refunded?: number; status?: string }
  return { refunded: result.success, amount: Number(result.refunded ?? 0) }
}

/** Checks the provider once and moves a pending order to received, refunded or still pending. */
export async function settleOtpRequest(supabase: DataClient, row: OtpRow): Promise<Settlement> {
  if (row.otp) return { status: 'received', otp: row.otp }

  if (row.status === 'failed' || row.status === 'timeout') {
    return { status: row.status, refunded: !!row.refunded_at, amountRefunded: row.refunded_at ? Number(row.amount_paid ?? 0) : 0 }
  }

  const provider = row.provider_number_id ? await getStatus(row.provider_number_id) : { status: 'CANCELLED' as const }

  if (provider.status === 'RECEIVED' && provider.code) {
    // Only a still-pending order can become received; a refunded one stays refunded.
    const { data: updated } = await supabase
      .from('otp_requests')
      .update({ status: 'received', otp: provider.code, updated_at: new Date().toISOString() })
      .eq('id', row.id)
      .eq('status', 'pending')
      .select('id')
    if (updated && updated.length > 0) {
      if (row.provider_number_id) await setStatus(row.provider_number_id, 'COMPLETED')
      return { status: 'received', otp: provider.code }
    }
  }

  const expired = Date.now() - new Date(row.created_at).getTime() > OTP_WINDOW_MS

  if (provider.status === 'CANCELLED' || provider.status === 'TIMEOUT' || expired) {
    const reason = expired || provider.status === 'TIMEOUT' ? 'timeout' : 'failed'
    const { refunded, amount } = await refundOtpRequest(supabase, row, reason)
    return { status: reason, refunded, amountRefunded: amount }
  }

  return { status: 'pending', expiresAt: new Date(new Date(row.created_at).getTime() + OTP_WINDOW_MS).toISOString() }
}
