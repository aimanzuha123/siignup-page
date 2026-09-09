import { useState } from 'react';
import Select from '../Select.jsx';
import Button from '../Button.jsx';
import { validateSelect, validateInterests } from '../../utils/validation.js';
import { getCollegesForCity, OTHER_OPTION } from '../../data/locations.js';
import { INTERESTS, MAX_INTERESTS } from '../../data/interests.js';
import './StepVibe.css';

export default function StepVibe({ data, loading, onNext }) {
  const [college, setCollege] = useState(data.college);
  const [interests, setInterests] = useState(data.interests || []);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const collegeOptions = [...getCollegesForCity(data.state, data.city), OTHER_OPTION];

  const handleCollegeChange = (e) => {
    const value = e.target.value;
    setCollege(value);
    if (touched.college) {
      setErrors((prev) => ({ ...prev, college: validateSelect(value, 'College') }));
    }
  };

  const handleCollegeBlur = () => {
    setTouched((prev) => ({ ...prev, college: true }));
    setErrors((prev) => ({ ...prev, college: validateSelect(college, 'College') }));
  };

  const toggleInterest = (tag) => {
    setInterests((prev) => {
      const exists = prev.includes(tag);
      let next;
      if (exists) {
        next = prev.filter((t) => t !== tag);
      } else {
        if (prev.length >= MAX_INTERESTS) return prev;
        next = [...prev, tag];
      }
      if (touched.interests) {
        setErrors((prevErr) => ({ ...prevErr, interests: validateInterests(next, { max: MAX_INTERESTS }) }));
      }
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ college: true, interests: true });
    const collegeErr = validateSelect(college, 'College');
    const interestsErr = validateInterests(interests, { max: MAX_INTERESTS });
    setErrors({ college: collegeErr, interests: interestsErr });
    if (!collegeErr && !interestsErr) {
      onNext({ college, interests });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="wizard-step__heading">What's your vibe?</h2>
      <p className="wizard-step__sub">Tell us where you study and what you're into.</p>

      <Select
        label="College / University"
        options={collegeOptions}
        value={college}
        onChange={handleCollegeChange}
        onBlur={handleCollegeBlur}
        error={errors.college}
        touched={touched.college}
        placeholder="Select your college"
        required
      />

      <div className="field">
        <label className="field__label">
          Interests
          <span className="field__required" aria-hidden="true"> *</span>
          <span className="vibe__counter"> ({interests.length}/{MAX_INTERESTS})</span>
        </label>
        <div className="vibe__chips" role="group" aria-label="Select up to 5 interests">
          {INTERESTS.map((tag) => {
            const selected = interests.includes(tag);
            const disabledByLimit = !selected && interests.length >= MAX_INTERESTS;
            return (
              <button
                type="button"
                key={tag}
                className={`chip ${selected ? 'chip--selected' : ''}`}
                onClick={() => toggleInterest(tag)}
                aria-pressed={selected}
                disabled={disabledByLimit}
              >
                {tag}
              </button>
            );
          })}
        </div>
        <div className="field__meta">
          {touched.interests && errors.interests ? (
            <p className="field__error" role="alert">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.15" />
                <path d="M12 7v6M12 16.5v.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {errors.interests}
            </p>
          ) : (
            <p className="field__helper">Pick 1–{MAX_INTERESTS} things you'd love to do.</p>
          )}
        </div>
      </div>

      <div className="wizard-step__actions">
        <Button type="submit" loading={loading} loadingText="Saving…">
          Next
        </Button>
      </div>
    </form>
  );
}
