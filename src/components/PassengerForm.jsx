import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { todayISO } from '../utils/helpers';

const EMPTY = { firstName: '', lastName: '', email: '', phone: '', dob: '', gender: '' };

export function validatePassenger(data) {
  const errors = {};
  if (!data.firstName.trim()) errors.firstName = 'First name is required.';
  if (!data.lastName.trim()) errors.lastName = 'Last name is required.';

  if (!data.email.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address.';

  if (!data.phone.trim()) errors.phone = 'Phone number is required.';
  else if (!/^[6-9]\d{9}$/.test(data.phone.replace(/\D/g, ''))) errors.phone = 'Enter a valid 10-digit Indian phone number.';

  if (!data.dob) errors.dob = 'Date of birth is required.';
  else if (data.dob >= todayISO()) errors.dob = 'Date of birth must be in the past.';

  if (!data.gender) errors.gender = 'Please select a gender.';

  return errors;
}

export default function PassengerForm({ onSubmit, initialData }) {
  const [data, setData] = useState(initialData || EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const update = (field, value) => setData((d) => ({ ...d, [field]: value }));
  const markTouched = (field) => setTouched((t) => ({ ...t, [field]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validatePassenger(data);
    setErrors(validationErrors);
    setTouched({ firstName: true, lastName: true, email: true, phone: true, dob: true, gender: true });
    if (Object.keys(validationErrors).length === 0) {
      onSubmit(data);
    }
  };

  const fieldError = (field) => (touched[field] && errors[field] ? errors[field] : null);

  return (
    <form className="passenger-form card" onSubmit={handleSubmit} noValidate>
      <h3>Passenger details</h3>

      <div className="pf-grid">
        <div className="pf-field">
          <label htmlFor="firstName">First name</label>
          <input
            id="firstName"
            value={data.firstName}
            onChange={(e) => update('firstName', e.target.value)}
            onBlur={() => markTouched('firstName')}
            aria-invalid={!!fieldError('firstName')}
          />
          {fieldError('firstName') && <span className="pf-error"><AlertCircle size={13} /> {fieldError('firstName')}</span>}
        </div>

        <div className="pf-field">
          <label htmlFor="lastName">Last name</label>
          <input
            id="lastName"
            value={data.lastName}
            onChange={(e) => update('lastName', e.target.value)}
            onBlur={() => markTouched('lastName')}
            aria-invalid={!!fieldError('lastName')}
          />
          {fieldError('lastName') && <span className="pf-error"><AlertCircle size={13} /> {fieldError('lastName')}</span>}
        </div>

        <div className="pf-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={data.email}
            onChange={(e) => update('email', e.target.value)}
            onBlur={() => markTouched('email')}
            aria-invalid={!!fieldError('email')}
          />
          {fieldError('email') && <span className="pf-error"><AlertCircle size={13} /> {fieldError('email')}</span>}
        </div>

        <div className="pf-field">
          <label htmlFor="phone">Phone number</label>
          <input
            id="phone"
            type="tel"
            placeholder="98765 43210"
            value={data.phone}
            onChange={(e) => update('phone', e.target.value)}
            onBlur={() => markTouched('phone')}
            aria-invalid={!!fieldError('phone')}
          />
          {fieldError('phone') && <span className="pf-error"><AlertCircle size={13} /> {fieldError('phone')}</span>}
        </div>

        <div className="pf-field">
          <label htmlFor="dob">Date of birth</label>
          <input
            id="dob"
            type="date"
            max={todayISO()}
            value={data.dob}
            onChange={(e) => update('dob', e.target.value)}
            onBlur={() => markTouched('dob')}
            aria-invalid={!!fieldError('dob')}
          />
          {fieldError('dob') && <span className="pf-error"><AlertCircle size={13} /> {fieldError('dob')}</span>}
        </div>

        <div className="pf-field">
          <label htmlFor="gender">Gender</label>
          <select
            id="gender"
            value={data.gender}
            onChange={(e) => update('gender', e.target.value)}
            onBlur={() => markTouched('gender')}
            aria-invalid={!!fieldError('gender')}
          >
            <option value="">Select</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
            <option value="prefer-not">Prefer not to say</option>
          </select>
          {fieldError('gender') && <span className="pf-error"><AlertCircle size={13} /> {fieldError('gender')}</span>}
        </div>
      </div>

      <button type="submit" className="btn-primary pf-submit">Continue to summary</button>

      <style>{`
        .passenger-form { padding: 26px; display: flex; flex-direction: column; gap: 18px; }
        .pf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .pf-field { display: flex; flex-direction: column; gap: 6px; }
        .pf-field label { font-size: 12.5px; font-weight: 700; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.03em; }
        .pf-field input, .pf-field select {
          border: 1.5px solid var(--line); border-radius: var(--radius-sm);
          padding: 11px 12px; font-size: 14.5px; color: var(--ink); background: var(--paper);
        }
        .pf-field input:focus, .pf-field select:focus { border-color: var(--teal-deep); outline: none; }
        .pf-field input[aria-invalid="true"], .pf-field select[aria-invalid="true"] { border-color: var(--coral); }
        .pf-error { display: flex; align-items: center; gap: 5px; font-size: 12.5px; color: var(--coral); font-weight: 600; }
        .pf-submit { align-self: flex-start; margin-top: 4px; }

        @media (max-width: 620px) {
          .pf-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </form>
  );
}
