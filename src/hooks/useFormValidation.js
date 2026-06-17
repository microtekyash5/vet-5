import { useState, useEffect } from 'react';

/**
 * Custom hook for managing form state, validation, and touched fields.
 * @param {Object} initialState - The initial values for the form fields.
 * @param {Function} validate - A function that takes form values and returns validation errors.
 * @returns {Object} Form state and event handlers.
 */
const useFormValidation = (initialState, validate) => {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Trigger validation whenever values change
  useEffect(() => {
    if (validate) {
      const validationErrors = validate(values);
      setErrors(validationErrors);
    }
  }, [values, validate]);

  /**
   * Handles input value changes.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Handles input blur events to mark fields as touched.
   */
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
  };
};

export default useFormValidation;
