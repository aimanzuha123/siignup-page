import { useState } from 'react';
import Select from '../Select.jsx';
import Button from '../Button.jsx';
import { validateSelect } from '../../utils/validation.js';
import { STATES, getCitiesForState } from '../../data/locations.js';

export default function StepLocation({ data, loading, onNext }) {
  const [state, setState] = useState(data.state);
  const [city, setCity] = useState(data.city);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const cityOptions = getCitiesForState(state);

  const handleStateChange = (e) => {
    const value = e.target.value;
    setState(value);
    // Cross-field dependency: changing State resets City (never keep a stale selection)
    setCity('');
    setErrors((prev) => ({
      ...prev,
      state: touched.state ? validateSelect(value, 'State') : prev.state,
      city: undefined,
    }));
  };

  const handleCityChange = (e) => {
    const value = e.target.value;
    setCity(value);
    if (touched.city) {
      setErrors((prev) => ({ ...prev, city: validateSelect(value, 'City') }));
    }
  };

  const handleBlur = (field, value, label) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateSelect(value, label) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ state: true, city: true });
    const stateErr = validateSelect(state, 'State');
    const cityErr = validateSelect(city, 'City');
    setErrors({ state: stateErr, city: cityErr });
    if (!stateErr && !cityErr) {
      onNext({ state, city });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="wizard-step__heading">Where are you based?</h2>
      <p className="wizard-step__sub">We'll use this to surface events happening near you.</p>

      <Select
        label="State"
        options={STATES}
        value={state}
        onChange={handleStateChange}
        onBlur={() => handleBlur('state', state, 'State')}
        error={errors.state}
        touched={touched.state}
        placeholder="Select your state"
        required
      />

      <Select
        label="City"
        options={cityOptions}
        value={city}
        onChange={handleCityChange}
        onBlur={() => handleBlur('city', city, 'City')}
        error={errors.city}
        touched={touched.city}
        placeholder="Select your city"
        helperText={!state ? 'Choose a state to see available cities.' : undefined}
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
