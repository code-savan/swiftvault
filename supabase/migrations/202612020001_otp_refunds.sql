-- Refund the wallet when a virtual number never receives a code.
--
-- refund_otp_request locks the order row, so it can only ever pay out once:
-- a second call (another poll, the cron job, a double click) sees the order
-- is no longer 'pending' and does nothing.

ALTER TABLE public.otp_requests
  ADD COLUMN IF NOT EXISTS refunded_at TIMESTAMP WITH TIME ZONE;

CREATE OR REPLACE FUNCTION public.refund_otp_request(
  p_request_id UUID,
  p_reason TEXT DEFAULT 'failed'
) RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
  r public.otp_requests%ROWTYPE;
  v_balance DECIMAL;
  v_new_balance DECIMAL;
  v_amount DECIMAL;
BEGIN
  SELECT * INTO r
  FROM public.otp_requests
  WHERE id = p_request_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'Request not found');
  END IF;

  IF r.status <> 'pending' OR r.refunded_at IS NOT NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Already settled', 'status', r.status);
  END IF;

  v_amount := COALESCE(r.amount_paid, 0);

  UPDATE public.otp_requests
  SET status = CASE WHEN p_reason = 'timeout' THEN 'timeout' ELSE 'failed' END,
      refunded_at = NOW(),
      updated_at = NOW()
  WHERE id = p_request_id;

  IF v_amount > 0 THEN
    SELECT wallet_balance INTO v_balance
    FROM public.users
    WHERE id = r.user_id
    FOR UPDATE;

    IF v_balance IS NULL THEN
      RAISE EXCEPTION 'User % not found for refund', r.user_id;
    END IF;

    v_new_balance := v_balance + v_amount;
    UPDATE public.users SET wallet_balance = v_new_balance WHERE id = r.user_id;

    INSERT INTO public.transactions (user_id, amount, type, description, status, referral_code_id)
    VALUES (
      r.user_id,
      v_amount,
      'refund',
      'Refund: no code received for ' || r.service || COALESCE(' (' || r.phone_number || ')', ''),
      'completed',
      r.referral_code_id
    );
  END IF;

  RETURN jsonb_build_object('success', true, 'refunded', v_amount, 'new_balance', v_new_balance);
END;
$$;

-- Generic refund for orders that failed before an otp_requests row existed.
CREATE OR REPLACE FUNCTION public.refund_wallet(
  p_user_id TEXT,
  p_amount DECIMAL,
  p_description TEXT DEFAULT 'Refund'
) RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
  v_balance DECIMAL;
  v_new_balance DECIMAL;
BEGIN
  SELECT wallet_balance INTO v_balance
  FROM public.users
  WHERE id = p_user_id
  FOR UPDATE;

  IF v_balance IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'User not found');
  END IF;

  v_new_balance := v_balance + p_amount;
  UPDATE public.users SET wallet_balance = v_new_balance WHERE id = p_user_id;

  INSERT INTO public.transactions (user_id, amount, type, description, status)
  VALUES (p_user_id, p_amount, 'refund', p_description, 'completed');

  RETURN jsonb_build_object('success', true, 'new_balance', v_new_balance);
END;
$$;

CREATE INDEX IF NOT EXISTS otp_requests_pending_created_idx
  ON public.otp_requests (created_at)
  WHERE status = 'pending';
