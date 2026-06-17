import React, { useMemo } from 'react';
import useFormValidation from './hooks/useFormValidation';
import { validateBooking } from './utils/validateBooking';
import './App.css';

const INITIAL_STATE = {
  ownerName: '',
  phone: '',
  date: '',
};

function App() {
  const validate = useMemo(() => validateBooking, []);

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
  } = useFormValidation(INITIAL_STATE, validate);

  const isFormValid = 
    Object.keys(errors).length === 0 && 
    values.ownerName !== '' && 
    values.phone !== '' && 
    values.date !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      console.log('Form submitted successfully:', values);
      alert('Appointment booked successfully!');
    }
  };

  return (
    <div className="app-container">
      <div className="form-wrapper">
        <header className="form-header">
          <div className="icon-container">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="url(#paw-grad)" stroke="none">
              <defs>
                <linearGradient id="paw-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <path d="M7 6c0-1.657-1.343-3-3-3S1 4.343 1 6s1.343 3 3 3 3-1.343 3-3zm16 0c0-1.657-1.343-3-3-3s-3 1.343-3 3 1.343 3 3 3 3-1.343 3-3zm-5.068 3.557c-.773-.557-1.896-.557-2.932 0-1.036.557-2.159.557-2.932 0C10.032 9 8.909 9 8.136 9.557 6.444 10.776 5 13 5 15.5 5 19.09 8.134 22 12 22s7-2.91 7-6.5c0-2.5-1.444-4.724-3.136-5.943zM10.5 5c0-1.657-1.343-3-3-3S4.5 3.343 4.5 5s1.343 3 3 3 3-1.343 3-3zm6-3c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z"/>
            </svg>
          </div>
          <h2>Vet Connect</h2>
          <p>Schedule your furry friend's next visit</p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label htmlFor="ownerName">Pet Owner Name</label>
            <input
              type="text"
              id="ownerName"
              name="ownerName"
              value={values.ownerName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.ownerName && touched.ownerName ? 'error-input' : ''}
              placeholder="e.g., John Doe"
            />
            {errors.ownerName && touched.ownerName && (
              <small className="error-text">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                {errors.ownerName}
              </small>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.phone && touched.phone ? 'error-input' : ''}
              placeholder="1234567890"
            />
            {errors.phone && touched.phone && (
              <small className="error-text">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                {errors.phone}
              </small>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="date">Appointment Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={values.date}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.date && touched.date ? 'error-input' : ''}
            />
            {errors.date && touched.date && (
              <small className="error-text">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '4px'}}>
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                {errors.date}
              </small>
            )}
          </div>

          <button 
            type="submit" 
            disabled={!isFormValid}
            className="submit-btn"
          >
            Book Appointment
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
