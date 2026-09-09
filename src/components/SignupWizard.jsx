import { useState } from 'react';
import ScreenHeader from './ScreenHeader.jsx';
import ProgressIndicator from './ProgressIndicator.jsx';
import { submitStep, completeProfile } from '../utils/mockApi.js';
import { useToast } from '../context/ToastContext.jsx';
import StepAboutYou from './wizard/StepAboutYou.jsx';
import StepLocation from './wizard/StepLocation.jsx';
import StepVibe from './wizard/StepVibe.jsx';
import StepFinal from './wizard/StepFinal.jsx';
import './SignupWizard.css';

const TOTAL_STEPS = 4;

const INITIAL_FORM_DATA = {
  fullName: '',
  age: '',
  pronouns: '',
  state: '',
  city: '',
  college: '',
  interests: [],
  bio: '',
  instagram: '',
};

/**
 * Owns the entire wizard's form state so data survives back/forward
 * navigation. Each step component only validates & edits its own slice.
 */
export default function SignupWizard({ onExitToStart, onComplete }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const updateFields = (fields) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const goBack = () => {
    if (step === 1) {
      onExitToStart();
      return;
    }
    setStep((s) => s - 1);
  };

  const advance = async (stepFields) => {
    updateFields(stepFields);
    setLoading(true);
    try {
      await submitStep({ step, ...stepFields });
      if (step < TOTAL_STEPS) {
        setStep((s) => s + 1);
      }
    } catch (err) {
      showToast(err.message || 'Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const finish = async (stepFields) => {
    const finalData = { ...formData, ...stepFields };
    updateFields(stepFields);
    setLoading(true);
    try {
      await completeProfile(finalData);
      onComplete(finalData);
    } catch (err) {
      showToast(err.message || 'Unable to complete your profile. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const stepTitles = ['About You', 'Where You Are', 'Your Vibe', 'Final Touches'];

  return (
    <div className="screen wizard">
      <ScreenHeader onBack={goBack} title={stepTitles[step - 1]} />

      <div className="wizard__body">
        <ProgressIndicator currentStep={step} totalSteps={TOTAL_STEPS} />

        {step === 1 && (
          <StepAboutYou
            data={formData}
            loading={loading}
            onNext={advance}
          />
        )}
        {step === 2 && (
          <StepLocation
            data={formData}
            loading={loading}
            onNext={advance}
          />
        )}
        {step === 3 && (
          <StepVibe
            data={formData}
            loading={loading}
            onNext={advance}
          />
        )}
        {step === 4 && (
          <StepFinal
            data={formData}
            loading={loading}
            onSubmit={finish}
          />
        )}
      </div>
    </div>
  );
}
