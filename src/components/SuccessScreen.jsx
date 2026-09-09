import Button from './Button.jsx';
import { Sparkle, Star, UsersIcon } from './icons.jsx';
import './SuccessScreen.css';

export default function SuccessScreen({ name, onContinue }) {
  const firstName = (name || '').split(' ')[0];

  return (
    <div className="screen success">
      <div className="success__hero">
        <div className="success__confetti" aria-hidden="true">
          <Sparkle size={22} className="s-confetti s-confetti--0" />
          <Star size={16} className="s-confetti s-confetti--1" />
          <Sparkle size={14} className="s-confetti s-confetti--2" />
          <Star size={20} className="s-confetti s-confetti--3" />
          <Sparkle size={18} className="s-confetti s-confetti--4" />
          <Star size={12} className="s-confetti s-confetti--5" />
        </div>
        <div className="success__check">
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="success__body">
        <h1>Profile completed{firstName ? `, ${firstName}!` : '!'}</h1>
        <p>Your Extroverts profile has been created successfully. Real people, real parties — start exploring events near you.</p>

        <div className="success__cardPreview">
          <div className="success__avatar">
            {firstName ? firstName[0].toUpperCase() : <UsersIcon size={20} />}
          </div>
          <div>
            <strong>{name || 'New Extrovert'}</strong>
            <span>Ready to hang out</span>
          </div>
        </div>

        <Button size="lg" onClick={onContinue}>
          Continue
        </Button>
      </div>
    </div>
  );
}
