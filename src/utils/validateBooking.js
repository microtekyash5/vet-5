export const validateBooking = (values) => {
  let errors = {};

  // 1. Pet Owner Name
  if (!values.ownerName) {
    errors.ownerName = 'Pet owner name is required';
  } else if (values.ownerName.trim() === '') {
    errors.ownerName = 'Pet owner name cannot be empty';
  }

  // 2. Phone Number
  if (!values.phone) {
    errors.phone = 'Phone number is required';
  } else if (!/^\d{10}$/.test(values.phone)) {
    errors.phone = 'Must be a valid 10-digit phone number';
  }

  // 3. Appointment Date
  if (!values.date) {
    errors.date = 'Appointment date is required';
  } else {
    // Check if the date is in the past
    // Compare dates by resetting the time part to avoid timezone mismatches
    const selectedDate = new Date(values.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      errors.date = 'Appointment cannot be a past date';
    }
  }

  return errors;
};
