export function validateName(name) {
  return name.trim().length > 0;
}

export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email);
}

export function validatePhone(phone) {
  const digits = phone.replace(/\D/g, "");

  return digits.length === 10;
}

export function validatePersonalInfo({ name, email, phone }) {
  const errors = {};

  if (!validateName(name)) {
    errors.name = "This field is required";
  }

  if (!email.trim()) {
    errors.email = "This field is required";
  } else if (!validateEmail(email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!phone.trim()) {
    errors.phone = "This field is required";
  } else if (!validatePhone(phone)) {
    errors.phone = "Please enter a valid 10-digit phone number";
  }

  return errors;
}