// Email validation regex
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation - at least 6 characters
export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

// Phone validation
export const isValidPhone = (phone) => {
  const phoneRegex = /^[0-9]{10,}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
};

// Validation error responses
export const validateEmail = (email) => {
  if (!email || !isValidEmail(email)) {
    throw new Error('Invalid email address');
  }
};

export const validatePassword = (password) => {
  if (!password || !isValidPassword(password)) {
    throw new Error('Password must be at least 6 characters long');
  }
};

export const validateProductInput = (name, price, category, stock) => {
  if (!name || name.trim() === '') {
    throw new Error('Product name is required');
  }
  if (!price || price <= 0) {
    throw new Error('Price must be greater than 0');
  }
  if (!category || category.trim() === '') {
    throw new Error('Category is required');
  }
  if (stock < 0) {
    throw new Error('Stock cannot be negative');
  }
};
