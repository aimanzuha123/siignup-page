import { useRef, useState } from 'react';
import ScreenHeader from './ScreenHeader.jsx';
import Input from './Input.jsx';
import Button from './Button.jsx';
import { validateEmail } from '../utils/validation.js';
import { verifyEmail } from '../utils/mockApi.js';
import { useToast } from '../context/ToastContext.jsx';
import { MailIcon } from './icons.jsx';
import './AuthScreens.css';

export default function EmailVerification({ onBack, onEmailVerified, initialEmail }) {
  const [email, setEmail] = useState(initialEmail || '');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const submittingRef = useRef(false); // guards against duplicate submits
  const { showToast } = useToast();

  const runValidation = (value) => {
    const err = validateEmail(value);
    setError(err || '');
    return !err;
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (touched) runValidation(value);
  };

  const handleBlur = () => {
    setTouched(true);
    runValidation(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    const valid = runValidation(email);
    if (!valid || submittingRef.current) return;

    submittingRef.current = true;
    setLoading(true);
    try {
      const trimmed = email.trim();
      await verifyEmail(trimmed);
      onEmailVerified(trimmed);
    } catch (err) {
      showToast(err.message || 'Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
      submittingRef.current = false;
    }
  };

  return (
    <div className="screen auth-screen">
      <ScreenHeader onBack={onBack} title="" />

      <form className="auth-screen__body" onSubmit={handleSubmit} noValidate>
        <div className="auth-screen__iconWrap">
          <MailIcon size={28} className="auth-screen__icon" />
        </div>
        <h1 className="auth-screen__heading">Create your account</h1>
        <p className="auth-screen__sub">
          Enter your email and we'll send you a quick verification code to get started.
        </p>

        <Input
          label="Email address"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={error}
          touched={touched}
          required
          autoFocus
        />

        <Button type="submit" loading={loading} loadingText="Sending code…">
          Continue
        </Button>

        <p className="auth-screen__footnote">
          By continuing you agree this device belongs to you and you'll receive a one-time code by email.
        </p>
      </form>
    </div>
  );
}
