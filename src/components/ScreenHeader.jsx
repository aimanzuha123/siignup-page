import './ScreenHeader.css';

/**
 * Consistent top bar used across all non-landing screens:
 * back button (optional), title, optional step counter on the right.
 */
export default function ScreenHeader({ onBack, title, right }) {
  return (
    <header className="screen-header">
      {onBack ? (
        <button className="screen-header__back" onClick={onBack} aria-label="Go back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : (
        <span className="screen-header__spacer" />
      )}
      {title && <h1 className="screen-header__title">{title}</h1>}
      <span className="screen-header__right">{right}</span>
    </header>
  );
}
