// Centralized, reusable validation helpers.
// Every validator returns either `null` (valid) or a user-friendly error string.
// Keeping these pure & framework-agnostic makes them easy to unit test.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isBlank(value) {
  return value === undefined || value === null || String(value).trim().length === 0;
}

export function validateRequired(value, label = 'This field') {
  if (isBlank(value)) return `${label} is required.`;
  return null;
}

export function validateEmail(value) {
  const trimmed = (value || '').trim();
  if (trimmed.length === 0) return 'Please enter your email address.';
  if (/\s/.test(value) && value.trim() !== value) {
    // whitespace-only or padded — still validate the trimmed version below
  }
  if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.';
  if (trimmed.length > 254) return 'That email address is too long.';
  return null;
}

export function validateOtp(value, length = 6) {
  const trimmed = (value || '').trim();
  if (trimmed.length === 0) return 'Please enter the verification code.';
  if (trimmed.length < length) return `Please enter all ${length} digits.`;
  if (!/^\d+$/.test(trimmed)) return 'The code should contain numbers only.';
  return null;
}

export function validateName(value, { min = 2, max = 40, label = 'Name' } = {}) {
  const trimmed = (value || '').trim();
  if (trimmed.length === 0) return `${label} is required.`;
  if (trimmed.length < min) return `${label} must be at least ${min} characters.`;
  if (trimmed.length > max) return `${label} must be under ${max} characters.`;
  if (!/^[a-zA-Z\u00C0-\u017F' -]+$/.test(trimmed)) {
    return `${label} can only contain letters, spaces, apostrophes and hyphens.`;
  }
  return null;
}

export function validateAge(value, { min = 18, max = 100 } = {}) {
  const trimmed = (value || '').trim();
  if (trimmed.length === 0) return 'Please enter your age.';
  if (!/^\d+$/.test(trimmed)) return 'Age must be a whole number (no decimals or symbols).';
  const num = Number(trimmed);
  if (Number.isNaN(num)) return 'Please enter a valid age.';
  if (num < min) return `You must be at least ${min} years old to use Extroverts.`;
  if (num > max) return `Please enter a realistic age (under ${max}).`;
  return null;
}

export function validateSelect(value, label = 'This field') {
  if (isBlank(value)) return `Please select a ${label.toLowerCase()}.`;
  return null;
}

export function validateBio(value, { max = 220 } = {}) {
  const trimmed = (value || '').trim();
  if (trimmed.length === 0) return 'Tell people a little about yourself.';
  if (trimmed.length > max) return `Bio must be under ${max} characters.`;
  return null;
}

export function validateInstagramHandle(value) {
  const trimmed = (value || '').trim();
  if (trimmed.length === 0) return null; // optional field
  if (trimmed.length > 30) return 'Handle must be under 30 characters.';
  if (!/^@?[a-zA-Z0-9._]+$/.test(trimmed)) {
    return 'Handle can only contain letters, numbers, periods and underscores.';
  }
  return null;
}

export function validateInterests(list, { min = 1, max = 5 } = {}) {
  if (!list || list.length < min) return `Pick at least ${min} interest${min > 1 ? 's' : ''}.`;
  if (list.length > max) return `You can pick up to ${max} interests.`;
  return null;
}
