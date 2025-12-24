import { roomTypeLabels } from './labels';

export const validateForm = (formData) => {
  const errors = {};

  const firstName = (formData.firstName || '').trim();
  const lastName = (formData.lastName || '').trim();
  const email = (formData.email || '').trim().toLowerCase();
  const phone = (formData.phone || '').trim();
  const checkIn = formData.checkIn;
  const checkOut = formData.checkOut;
  const roomType = formData.roomType;
  const numberOfGuests = formData.numberOfGuests;
  const specialRequests = (formData.specialRequests || '').trim();

  // First & last name
  if (!firstName) {
    errors.firstName = 'First name is required';
  } else if (firstName.length < 2) {
    errors.firstName = 'First name must be at least 2 characters';
  } else if (firstName.length > 50) {
    errors.firstName = 'First name is too long';
  }

  if (!lastName) {
    errors.lastName = 'Last name is required';
  } else if (lastName.length < 2) {
    errors.lastName = 'Last name must be at least 2 characters';
  } else if (lastName.length > 50) {
    errors.lastName = 'Last name is too long';
  }

  // Email (simple but effective check)
  if (!email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Email is invalid';
  }

  if (!phone) {
    errors.phone = 'Phone number is required';
  } else if (!/^[+\d\s().-]+$/.test(phone)) {
    errors.phone = 'Phone number contains invalid characters';
  } else {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      errors.phone = 'Phone number is too short';
    } else if (digits.length > 15) {
      errors.phone = 'Phone number is too long';
    }
  }

  // Dates
  if (!checkIn) {
    errors.checkIn = 'Check-in date is required';
  }
  if (!checkOut) {
    errors.checkOut = 'Check-out date is required';
  }

  if (checkIn && checkOut) {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(checkInDate.getTime())) {
      errors.checkIn = 'Check-in date is invalid';
    }
    if (isNaN(checkOutDate.getTime())) {
      errors.checkOut = 'Check-out date is invalid';
    }

    if (!errors.checkIn && !errors.checkOut) {
      if (checkInDate < today) {
        errors.checkIn = 'Check-in date cannot be in the past';
      }
      if (checkOutDate <= checkInDate) {
        errors.checkOut = 'Check-out must be after check-in';
      }
    }
  }

  // Room type
  const validRoomTypes = Object.keys(roomTypeLabels || {});
  if (!roomType || !validRoomTypes.includes(roomType)) {
    errors.roomType = 'Please select a valid room type';
  }

  // numberOfGuests: must be integer between 1 and 10
  const guests = Number(numberOfGuests);
  if (numberOfGuests === '' || numberOfGuests === null || numberOfGuests === undefined) {
    errors.numberOfGuests = 'At least one guest is required';
  } else if (!Number.isInteger(guests) || isNaN(guests)) {
    errors.numberOfGuests = 'Number of guests must be an integer';
  } else if (guests < 1) {
    errors.numberOfGuests = 'At least one guest is required';
  } else if (guests > 10) {
    errors.numberOfGuests = 'Maximum of 10 guests allowed';
  }

  // specialRequests length
  if (specialRequests.length > 500) {
    errors.specialRequests = 'Special requests must be under 500 characters';
  }

  return errors;
};