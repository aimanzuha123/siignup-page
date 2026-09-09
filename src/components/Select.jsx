import { useId } from 'react';
import './FormControls.css';

/**
 * Controlled select. `options` is an array of strings.
 * Disable + show a hint when there's nothing to choose yet (e.g. pick a state first).
 */
export default function Select({
  label,
  error,
  touched,
  helperText,
  options = [],
  placeholder = 'Select an option',
  required,
  id,
  value,
  ...rest
}) {
  const autoId = useId();
  const selectId = id || autoId;
  const errorId = `${selectId}-error`;
  const helperId = `${selectId}-helper`;
  const showError = touched && !!error;
  const isEmpty = options.length === 0;

  return (
    <div className="field">
      {label && (
        <label htmlFor={selectId} className="field__label">
          {label}
          {required && <span className="field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <div className={`field__control field__control--select ${showError ? 'field__control--error' : ''} ${isEmpty ? 'field__control--disabled' : ''}`}>
        <select
          id={selectId}
          value={value}
          disabled={isEmpty || rest.disabled}
          aria-invalid={showError}
          aria-describedby={showError ? errorId : helperText ? helperId : undefined}
          aria-required={required}
          {...rest}
        >
          <option value="">{isEmpty ? 'Select the previous field first' : placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <svg className="field__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="field__meta">
        {showError ? (
          <p className="field__error" id={errorId} role="alert">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.15" />
              <path d="M12 7v6M12 16.5v.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {error}
          </p>
        ) : helperText ? (
          <p className="field__helper" id={helperId}>{helperText}</p>
        ) : null}
      </div>
    </div>
  );
}
