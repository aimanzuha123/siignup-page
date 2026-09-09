import { useState } from 'react';
import { ToastProvider } from './context/ToastContext.jsx';
import LandingPage from './components/LandingPage.jsx';
import TermsPage from './components/TermsPage.jsx';
import EmailVerification from './components/EmailVerification.jsx';
import OTPVerification from './components/OTPVerification.jsx';
import SignupWizard from './components/SignupWizard.jsx';
import SuccessScreen from './components/SuccessScreen.jsx';

// Simple, explicit screen state machine — intentionally avoids a routing
// library since the flow is strictly linear and small enough to reason
// about with one piece of state.
const SCREENS = {
  LANDING: 'landing',
  TERMS: 'terms',
  EMAIL: 'email',
  OTP: 'otp',
  WIZARD: 'wizard',
  SUCCESS: 'success',
};

function AppContent() {
  const [screen, setScreen] = useState(SCREENS.LANDING);
  const [mode, setMode] = useState('signup'); // 'signup' | 'login'
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState(null);

  const goTo = (next) => setScreen(next);

  return (
    <div className="app-shell">
      {screen === SCREENS.LANDING && (
        <LandingPage
          onGetStarted={() => { setMode('signup'); goTo(SCREENS.TERMS); }}
          onLogin={() => { setMode('login'); goTo(SCREENS.EMAIL); }}
        />
      )}

      {screen === SCREENS.TERMS && (
        <TermsPage
          onBack={() => goTo(SCREENS.LANDING)}
          onAccept={() => goTo(SCREENS.EMAIL)}
        />
      )}

      {screen === SCREENS.EMAIL && (
        <EmailVerification
          initialEmail={email}
          onBack={() => goTo(mode === 'login' ? SCREENS.LANDING : SCREENS.TERMS)}
          onEmailVerified={(verifiedEmail) => {
            setEmail(verifiedEmail);
            goTo(SCREENS.OTP);
          }}
        />
      )}

      {screen === SCREENS.OTP && (
        <OTPVerification
          email={email}
          onBack={() => goTo(SCREENS.EMAIL)}
          onVerified={() => {
            if (mode === 'login') {
              // No backend/session store exists — login is simulated as a
              // successful sign-in and lands on a lightweight welcome-back state.
              setProfile({ fullName: '' });
              goTo(SCREENS.SUCCESS);
            } else {
              goTo(SCREENS.WIZARD);
            }
          }}
        />
      )}

      {screen === SCREENS.WIZARD && (
        <SignupWizard
          onExitToStart={() => goTo(SCREENS.OTP)}
          onComplete={(finalData) => {
            setProfile(finalData);
            goTo(SCREENS.SUCCESS);
          }}
        />
      )}

      {screen === SCREENS.SUCCESS && (
        <SuccessScreen
          name={mode === 'login' ? '' : profile?.fullName}
          onContinue={() => {
            // Frontend-only demo: "Continue" returns to the start so the
            // full flow can be re-demoed without a refresh.
            setScreen(SCREENS.LANDING);
            setMode('signup');
            setEmail('');
            setProfile(null);
          }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}
