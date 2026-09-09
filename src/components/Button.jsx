import './Button.css';

/**
 * Generic button. Use `variant` for style, `loading` + `loadingText`
 * to show an inline spinner and auto-disable during async work.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  loadingText,
  disabled = false,
  type = 'button',
  fullWidth = true,
  icon,
  onClick,
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size} ${fullWidth ? 'btn--full' : ''}`}
      disabled={isDisabled}
      aria-busy={loading}
      onClick={onClick}
      {...rest}
    >
      {loading ? (
        <span className="btn__loading">
          <span className="spinner" aria-hidden="true" />
          <span>{loadingText || 'Loading…'}</span>
        </span>
      ) : (
        <span className="btn__content">
          {icon && <span className="btn__icon">{icon}</span>}
          {children}
        </span>
      )}
    </button>
  );
}
