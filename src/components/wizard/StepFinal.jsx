import { useState } from 'react';
import Input from '../Input.jsx';
import Button from '../Button.jsx';
import { validateBio, validateInstagramHandle } from '../../utils/validation.js';
import './StepFinal.css';

export default function StepFinal({ data, loading, onSubmit }) {
  const [bio, setBio] = useState(data.bio);
  const [instagram, setInstagram] = useState(data.instagram);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleBioChange = (e) => {
    const value = e.target.value.slice(0, 220);
    setBio(value);
    if (touched.bio) {
      setErrors((prev) => ({ ...prev, bio: validateBio(value) }));
    }
  };

  const handleInstagramChange = (e) => {
    const value = e.target.value.slice(0, 30);
    setInstagram(value);
    if (touched.instagram) {
      setErrors((prev) => ({ ...prev, instagram: validateInstagramHandle(value) }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === 'bio') setErrors((prev) => ({ ...prev, bio: validateBio(bio) }));
    if (field === 'instagram') setErrors((prev) => ({ ...prev, instagram: validateInstagramHandle(instagram) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ bio: true, instagram: true });
    const bioErr = validateBio(bio);
    const igErr = validateInstagramHandle(instagram);
    setErrors({ bio: bioErr, instagram: igErr });
    if (!bioErr && !igErr) {
      onSubmit({ bio: bio.trim(), instagram: instagram.trim() });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="wizard-step__heading">Almost there!</h2>
      <p className="wizard-step__sub">A short bio helps people know what you're about.</p>

      <div className="field">
        <label htmlFor="bio" className="field__label">
          Bio <span className="field__required" aria-hidden="true">*</span>
        </label>
        <div className={`field__control ${touched.bio && errors.bio ? 'field__control--error' : ''}`}>
          <textarea
            id="bio"
            value={bio}
            onChange={handleBioChange}
            onBlur={() => handleBlur('bio')}
            placeholder="Coffee enthusiast, weekend hiker, always down for live music 🎶"
            maxLength={220}
            aria-required="true"
          />
        </div>
        <div className="field__meta">
          {touched.bio && errors.bio ? (
            <p className="field__error" role="alert">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.15" />
                <path d="M12 7v6M12 16.5v.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {errors.bio}
            </p>
          ) : <span />}
          <span className="field__count">{bio.length}/220</span>
        </div>
      </div>

      <Input
        label="Instagram handle (optional)"
        placeholder="@yourhandle"
        prefix="@"
        value={instagram.replace(/^@/, '')}
        onChange={(e) => handleInstagramChange({ target: { value: e.target.value } })}
        onBlur={() => handleBlur('instagram')}
        error={errors.instagram}
        touched={touched.instagram}
        maxLength={30}
      />

      <div className="review-card">
        <h3>Review your profile</h3>
        <dl>
          <div><dt>Name</dt><dd>{data.fullName}</dd></div>
          <div><dt>Age</dt><dd>{data.age}</dd></div>
          <div><dt>Pronouns</dt><dd>{data.pronouns}</dd></div>
          <div><dt>Location</dt><dd>{data.city}, {data.state}</dd></div>
          <div><dt>College</dt><dd>{data.college}</dd></div>
          <div><dt>Interests</dt><dd>{(data.interests || []).join(', ')}</dd></div>
        </dl>
      </div>

      <div className="wizard-step__actions">
        <Button type="submit" loading={loading} loadingText="Creating your profile…">
          Complete Profile
        </Button>
      </div>
    </form>
  );
}
