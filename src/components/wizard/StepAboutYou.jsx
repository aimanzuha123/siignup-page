import { useState } from 'react';
import Input from '../Input.jsx';
import Select from '../Select.jsx';
import Button from '../Button.jsx';
import { validateName, validateAge, validateSelect } from '../../utils/validation.js';

const PRONOUN_OPTIONS = ['She/Her', 'He/Him', 'They/Them', 'Prefer not to say'];

export default function StepAboutYou({ data, loading, onNext }) {
  const [fullName, setFullName] = useState(data.fullName);
  const [age, setAge] = useState(data.age);
  const [pronouns, setPronouns] = useState(data.pronouns);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const fieldValidators = {
    fullName: () => validateName(fullName, { label: 'Full name' }),
    age: () => validateAge(age),
    pronouns: () => validateSelect(pronouns, 'Pronouns'),
  };

  const validateField = (field) => {
    const err = fieldValidators[field]();
    setErrors((prev) => ({ ...prev, [field]: err }));
    return !err;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { fullName: true, age: true, pronouns: true };
    setTouched(allTouched);
    const results = Object.keys(fieldValidators).map(validateField);
    if (results.every(Boolean)) {
      onNext({ fullName: fullName.trim(), age: age.trim(), pronouns });
    }
  };

  // Age: only allow digit characters as the user types (input constraint)
  const handleAgeChange = (e) => {
    const value = e.target.value.replace(/[^\d]/g, '').slice(0, 3);
    setAge(value);
    if (touched.age) {
      const err = validateAge(value);
      setErrors((prev) => ({ ...prev, age: err }));
    }
  };

  const handleNameChange = (e) => {
    const value = e.target.value.slice(0, 40);
    setFullName(value);
    if (touched.fullName) {
      const err = validateName(value, { label: 'Full name' });
      setErrors((prev) => ({ ...prev, fullName: err }));
    }
  };

  const handlePronounChange = (e) => {
    const value = e.target.value;
    setPronouns(value);
    if (touched.pronouns) {
      const err = validateSelect(value, 'Pronouns');
      setErrors((prev) => ({ ...prev, pronouns: err }));
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="wizard-step__heading">Let's start with the basics</h2>
      <p className="wizard-step__sub">This is how you'll show up to other Extroverts members.</p>

      <Input
        label="Full name"
        placeholder="e.g. Ananya Sharma"
        value={fullName}
        onChange={handleNameChange}
        onBlur={() => handleBlur('fullName')}
        error={errors.fullName}
        touched={touched.fullName}
        maxLength={40}
        required
        autoFocus
      />

      <Input
        label="Age"
        placeholder="e.g. 21"
        value={age}
        onChange={handleAgeChange}
        onBlur={() => handleBlur('age')}
        error={errors.age}
        touched={touched.age}
        inputMode="numeric"
        helperText={!errors.age ? 'You must be 18+ to join Extroverts.' : undefined}
        required
      />

      <Select
        label="Pronouns"
        options={PRONOUN_OPTIONS}
        value={pronouns}
        onChange={handlePronounChange}
        onBlur={() => handleBlur('pronouns')}
        error={errors.pronouns}
        touched={touched.pronouns}
        placeholder="Select your pronouns"
        required
      />

      <div className="wizard-step__actions">
        <Button type="submit" loading={loading} loadingText="Saving…">
          Next
        </Button>
      </div>
    </form>
  );
}
