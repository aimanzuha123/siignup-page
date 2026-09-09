import { useRef, useState } from 'react';
import ScreenHeader from './ScreenHeader.jsx';
import Button from './Button.jsx';
import './TermsPage.css';

// Assumption: exact legal copy from the reference app isn't available through
// this environment, so representative Terms & Conditions content is used —
// structured the way the reference app's T&C screen is (title, scroll body,
// checkbox gate, continue button).
const SECTIONS = [
  {
    title: '1. Welcome to Extroverts',
    body: 'Extroverts helps you discover real-world events and connect with new people nearby. By creating an account you agree to use the app respectfully and in accordance with these terms.',
  },
  {
    title: '2. Eligibility',
    body: 'You must be at least 18 years old to create an Extroverts account. By signing up, you confirm that the information you provide is accurate and that you meet this age requirement.',
  },
  {
    title: '3. Community Guidelines',
    body: 'Be kind. Harassment, hate speech, impersonation, and unsafe behavior at events are not tolerated and may result in account suspension.',
  },
  {
    title: '4. Your Content',
    body: 'You retain ownership of the content you post, but grant Extroverts a license to display it within the app so other members can discover your profile and events.',
  },
  {
    title: '5. Privacy',
    body: 'We collect only the information required to run the service — your profile details, general location, and event activity. We never sell your personal data to third parties.',
  },
  {
    title: '6. Safety at Events',
    body: 'Extroverts facilitates introductions but is not responsible for what happens at third-party events. Always meet in public places and trust your judgment.',
  },
  {
    title: '7. Changes to These Terms',
    body: 'We may update these terms occasionally. Continued use of the app after changes take effect means you accept the revised terms.',
  },
];

export default function TermsPage({ onBack, onAccept }) {
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState('');
  const scrollRef = useRef(null);

  const handleContinue = () => {
    if (!checked) {
      setError('Please accept the Terms & Conditions to continue.');
      return;
    }
    setError('');
    onAccept();
  };

  const handleCheck = (e) => {
    setChecked(e.target.checked);
    if (e.target.checked) setError('');
  };

  return (
    <div className="screen terms">
      <ScreenHeader onBack={onBack} title="Terms & Conditions" />

      <div className="terms__body" ref={scrollRef}>
        <div className="terms__intro">
          <p>Last updated August 2026. Please read the following before creating your Extroverts account.</p>
        </div>
        {SECTIONS.map((s) => (
          <section className="terms__section" key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </section>
        ))}
        <div className="terms__endSpacer" />
      </div>

      <div className="terms__footer">
        <label className={`terms__checkboxRow ${error ? 'terms__checkboxRow--error' : ''}`}>
          <input
            type="checkbox"
            checked={checked}
            onChange={handleCheck}
            aria-describedby={error ? 'terms-error' : undefined}
          />
          <span className="terms__checkboxBox" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="terms__checkboxLabel">
            I have read and agree to the Terms &amp; Conditions and Privacy Policy.
          </span>
        </label>
        {error && (
          <p className="terms__error" id="terms-error" role="alert">{error}</p>
        )}
        <Button onClick={handleContinue}>Continue</Button>
      </div>
    </div>
  );
}
