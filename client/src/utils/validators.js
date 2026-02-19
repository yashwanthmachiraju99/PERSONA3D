export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateMobile(mobile) {
  return /^[6-9]\d{9}$/.test(mobile);
}

export function validatePincode(pincode) {
  return /^\d{6}$/.test(pincode);
}

export function validateCheckoutForm(form) {
  const errors = {};

  if (!form.name?.trim()) errors.name = 'Name is required';
  if (!form.mobile?.trim()) errors.mobile = 'Mobile number is required';
  else if (!validateMobile(form.mobile)) errors.mobile = 'Enter a valid 10-digit mobile number';
  if (!form.email?.trim()) errors.email = 'Email is required';
  else if (!validateEmail(form.email)) errors.email = 'Enter a valid email address';
  if (!form.address?.trim()) errors.address = 'Full address is required';
  if (!form.pincode?.trim()) errors.pincode = 'Pincode is required';
  else if (!validatePincode(form.pincode)) errors.pincode = 'Enter a valid 6-digit pincode';
  if (!form.brand) errors.brand = 'Please select your mobile company';
  if (!form.model) errors.model = 'Please select your mobile model';
  if (!form.personalization?.trim()) errors.personalization = 'Please enter the name for your case';

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
