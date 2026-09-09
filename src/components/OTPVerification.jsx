import { useEffect, useRef, useState } from 'react';
import ScreenHeader from './ScreenHeader.jsx';
import Button from './Button.jsx';
import { DEMO_OTP, verifyOtp, resendOtp } from '../utils/mockApi.js';
import { useToast } from '../context/ToastContext.jsx';
import { LockIcon } from './icons.jsx';
import './OTPVerification.css';

const OTP_LENGTH = DEMO_OTP.length;
const RESEND_SECONDS = 30;

function maskEmail(email) {
  const [name, domain] = email.split('@');
  if (!name || !domain) return email;
  const visible = name.slice(0, Math.min(2, name.length));
  return `${visible}${'•'.repeat(Math.max(name.length - 2, 2))}@${domain}`;
}

export default function OTPVerification({ email, onBack, onVerified }) {
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(''));
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const inputsRef = useRef([]);
  const submittingRef = useRef(false);
  const { showToast } = useToast();

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (countdown <= 0) return undefined;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const code = digits.join('');

  const focusInput = (index) => {
    inputsRef.current[index]?.focus();
    inputsRef.current[index]?.select();
  };

  const handleDigitChange = (index, rawValue) => {
    const value = rawValue.replace(/\D/g, '');
    if (!value) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }
    // Support pasting the whole code into one box
    if (value.length > 1) {
      const chars = value.slice(0, OTP_LENGTH - index).split('');
      const next = [...digits];
      chars.forEach((c, i) => { next[index + i] = c; });
      setDigits(next);
      const lastFilled = Math.min(index + chars.length, OTP_LENGTH - 1);
      focusInput(lastFilled);
      return;
    }
    const next = [...digits];
    next[index] = value;
    setDigits(next);
    if (index < OTP_LENGTH - 1) focusInput(index + 1);
    if (error) setError('');
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        const next = [...digits];
        next[index] = '';
        setDigits(next);
      } else if (index > 0) {
        focusInput(index - 1);
        const next = [...digits];
        next[index - 1] = '';
        setDigits(next);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      focusInput(index - 1);
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      focusInput(index + 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill('');
    pasted.split('').forEach((c, i) => { next[i] = c; });
    setDigits(next);
    focusInput(Math.min(pasted.length, OTP_LENGTH - 1));
  };

  const handleVerify = async () => {
    if (submittingRef.current) return;
    if (code.length === 0) {
      setError('Please enter the verification code.');
      return;
    }
    if (code.length < OTP_LENGTH) {
      setError(`Please enter all ${OTP_LENGTH} digits.`);
      return;
    }

    submittingRef.current = true;
    setLoading(true);
    setError('');
    try {
      await verifyOtp(code);
      onVerified();
    } catch (err) {
      setError(err.message || 'Invalid verification code. Please try again.');
      setDigits(Array(OTP_LENGTH).fill(''));
      focusInput(0);
    } finally {
      setLoading(false);
      submittingRef.current = false;
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || resending) return;
    setResending(true);
    try {
      await resendOtp(email);
      setDigits(Array(OTP_LENGTH).fill(''));
      setError('');
      setCountdown(RESEND_SECONDS);
      focusInput(0);
      showToast('A new code has been sent to your email.', 'success');
    } catch {
      showToast('Could not resend the code. Please try again.', 'error');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="screen auth-screen">
      <ScreenHeader onBack={onBack} title="" />

      <div className="auth-screen__body">
        <div className="auth-screen__iconWrap">
          <LockIcon size={28} className="auth-screen__icon" />
        </div>
        <h1 className="auth-screen__heading">Verify your email</h1>
        <p className="auth-screen__sub">
          We sent a 6-digit code to <strong>{maskEmail(email)}</strong>. Enter it below to continue.
        </p>

        <div
          className={`otp-row ${error ? 'otp-row--error' : ''}`}
          onPaste={handlePaste}
          role="group"
          aria-label="One-time verification code"
        >
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { inputsRef.current[i] = el; }}
              className="otp-box"
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => handleDigitChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              aria-label={`Digit ${i + 1} of ${OTP_LENGTH}`}
              aria-invalid={!!error}
              autoComplete="one-time-code"
            />
          ))}
        </div>

        {error ? (
          <p className="otp-error" role="alert">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.15" />
              <path d="M12 7v6M12 16.5v.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {error}
          </p>
        ) : (
          <p className="otp-hint">Demo code: <strong>{DEMO_OTP}</strong></p>
        )}

        <Button loading={loading} loadingText="Verifying…" onClick={handleVerify}>
          Verify &amp; Continue
        </Button>

        <div className="otp-resend">
          {countdown > 0 ? (
            <span>Resend code in <strong>0:{String(countdown).padStart(2, '0')}</strong></span>
          ) : (
            <button type="button" className="otp-resend__btn" onClick={handleResend} disabled={resending}>
              {resending ? 'Resending…' : 'Resend code'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
