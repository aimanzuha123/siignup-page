// ============================================================
// Frontend-only mock "API".
// There is no backend — every function below just simulates
// network latency with setTimeout and resolves/rejects a Promise.
// Swap DEMO_OTP or the *_FAILURE_RATE constants to rehearse
// different states during a live demo.
// ============================================================

export const DEMO_OTP = '123456';

const NETWORK_DELAY_MS = 1100;

// Set any of these > 0 (0..1) to rehearse failure/error-toast states.
// Kept at 0 for a smooth default demo; easy to flip for testing.
const EMAIL_FAILURE_RATE = 0;
const SUBMIT_FAILURE_RATE = 0;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomFails(rate) {
  return Math.random() < rate;
}

/**
 * Simulates sending a verification code to the given email.
 * Resolves after a short delay; rejects to demonstrate the toast/error flow.
 */
export async function verifyEmail(email) {
  await wait(NETWORK_DELAY_MS);
  if (randomFails(EMAIL_FAILURE_RATE)) {
    throw new Error('We could not send a code right now. Please try again.');
  }
  return { success: true, email };
}

/**
 * Simulates verifying a one-time code against a fixed demo OTP.
 */
export async function verifyOtp(code) {
  await wait(900);
  if (code.trim() !== DEMO_OTP) {
    throw new Error('Invalid verification code. Please try again.');
  }
  return { success: true };
}

/**
 * Simulates persisting one wizard step's data server-side.
 * Kept generic so every step can reuse it.
 */
export async function submitStep(stepData) {
  await wait(700);
  if (randomFails(SUBMIT_FAILURE_RATE)) {
    throw new Error('Something went wrong saving that step. Please try again.');
  }
  return { success: true, data: stepData };
}

/**
 * Simulates the final "create profile" submission once all 4 steps are done.
 */
export async function completeProfile(formData) {
  await wait(1400);
  if (randomFails(SUBMIT_FAILURE_RATE)) {
    throw new Error('Unable to complete your profile. Please try again.');
  }
  return { success: true, profile: formData };
}

/**
 * Simulates resending an OTP code (e.g. after the countdown expires).
 */
export async function resendOtp(email) {
  await wait(800);
  return { success: true, email };
}
