import { useId } from 'react';
import './FormControls.css';

/**
 * Controlled text input with label, inline error, and optional helper/char-count text.
 * Errors are associated via aria-describedby for screen readers and never rely on color alone.
 */
export default function Input({
  label,
  error,
  touched,
  helperText,
  maxLength,
  value,
  required,
  id,
  prefix,
  suffix,
  ...rest
}) {
  const autoId = useId();
  const inputId = id || autoId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;
  const showError = touched && !!error;

  return (
    <div className="field">
      {label && (
        <label htmlFor={inputId} className="field__label">
          {label}
          {required && <span className="field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <div className={`field__control ${showError ? 'field__control--error' : ''} ${prefix ? 'field__control--prefixed' : ''}`}>
        {prefix && <span className="field__prefix">{prefix}</span>}
        <input
          id={inputId}
          value={value}
          maxLength={maxLength}
          aria-invalid={showError}
          aria-describedby={showError ? errorId : helperText ? helperId : undefined}
          aria-required={required}
          {...rest}
        />
        {suffix && <span className="field__suffix">{suffix}</span>}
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
        {maxLength && typeof value === 'string' && (
          <span className="field__count">{value.length}/{maxLength}</span>
        )}
      </div>
    </div>
  );
}
