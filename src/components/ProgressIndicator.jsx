import './ProgressIndicator.css';

const STEP_LABELS = ['About You', 'Location', 'Your Vibe', 'Final Touches'];

/**
 * Visual progress bar for the 4-step wizard.
 * currentStep is 1-indexed. Steps before it are "complete", the
 * current one is "active", and later ones are "upcoming".
 */
export default function ProgressIndicator({ currentStep, totalSteps = 4, labels = STEP_LABELS }) {
  return (
    <nav className="progress" aria-label={`Step ${currentStep} of ${totalSteps}`}>
      <div className="progress__track">
        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNum = i + 1;
          const state = stepNum < currentStep ? 'done' : stepNum === currentStep ? 'active' : 'upcoming';
          return (
            <div className="progress__item" key={stepNum}>
              <div
                className={`progress__dot progress__dot--${state}`}
                aria-current={state === 'active' ? 'step' : undefined}
              >
                {state === 'done' ? (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  stepNum
                )}
              </div>
              {stepNum < totalSteps && (
                <div className={`progress__line ${stepNum < currentStep ? 'progress__line--done' : ''}`} />
              )}
            </div>
          );
        })}
      </div>
      <div className="progress__labels">
        {labels.slice(0, totalSteps).map((label, i) => (
          <span
            key={label}
            className={`progress__label ${i + 1 === currentStep ? 'progress__label--active' : ''}`}
          >
            {label}
          </span>
        ))}
      </div>
    </nav>
  );
}
