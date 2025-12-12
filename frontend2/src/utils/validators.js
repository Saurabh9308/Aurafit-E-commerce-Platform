/**
 * Validation utility functions
 */

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {Object} Validation result
 */
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = re.test(email);
  
  return {
    isValid,
    message: isValid ? '' : 'Please enter a valid email address',
  };
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result with score and feedback
 */
export const validatePassword = (password) => {
  let score = 0;
  const feedback = [];
  
  // Check length
  if (password.length >= 8) {
    score++;
  } else {
    feedback.push('Password should be at least 8 characters long');
  }
  
  // Check uppercase
  if (/[A-Z]/.test(password)) {
    score++;
  } else {
    feedback.push('Include at least one uppercase letter');
  }
  
  // Check lowercase
  if (/[a-z]/.test(password)) {
    score++;
  } else {
    feedback.push('Include at least one lowercase letter');
  }
  
  // Check number
  if (/[0-9]/.test(password)) {
    score++;
  } else {
    feedback.push('Include at least one number');
  }
  
  // Check special character
  if (/[^A-Za-z0-9]/.test(password)) {
    score++;
  } else {
    feedback.push('Include at least one special character');
  }
  
  const strength = score <= 2 ? 'weak' : score <= 4 ? 'medium' : 'strong';
  const isValid = score >= 3;
  
  if (isValid && feedback.length === 0) {
    feedback.push('Strong password!');
  }
  
  return {
    score,
    strength,
    feedback,
    isValid,
  };
};

/**
 * Validate phone number
 * @param {string} phone - Phone number to validate
 * @returns {Object} Validation result
 */
export const validatePhone = (phone) => {
  // Basic phone validation (allows various formats)
  const re = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;
  const isValid = re.test(phone) && phone.replace(/\D/g, '').length >= 10;
  
  return {
    isValid,
    message: isValid ? '' : 'Please enter a valid phone number',
  };
};

/**
 * Validate required field
 * @param {string} value - Field value
 * @param {string} fieldName - Name of the field
 * @returns {Object} Validation result
 */
export const validateRequired = (value, fieldName) => {
  const isValid = value !== null && value !== undefined && value.toString().trim() !== '';
  
  return {
    isValid,
    message: isValid ? '' : `${fieldName} is required`,
  };
};

/**
 * Validate minimum length
 * @param {string} value - Field value
 * @param {number} minLength - Minimum required length
 * @param {string} fieldName - Name of the field
 * @returns {Object} Validation result
 */
export const validateMinLength = (value, minLength, fieldName) => {
  const isValid = value && value.length >= minLength;
  
  return {
    isValid,
    message: isValid ? '' : `${fieldName} must be at least ${minLength} characters`,
  };
};

/**
 * Validate maximum length
 * @param {string} value - Field value
 * @param {number} maxLength - Maximum allowed length
 * @param {string} fieldName - Name of the field
 * @returns {Object} Validation result
 */
export const validateMaxLength = (value, maxLength, fieldName) => {
  const isValid = value && value.length <= maxLength;
  
  return {
    isValid,
    message: isValid ? '' : `${fieldName} cannot exceed ${maxLength} characters`,
  };
};

/**
 * Validate numeric range
 * @param {number} value - Number to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @param {string} fieldName - Name of the field
 * @returns {Object} Validation result
 */
export const validateRange = (value, min, max, fieldName) => {
  const num = Number(value);
  const isValid = !isNaN(num) && num >= min && num <= max;
  
  return {
    isValid,
    message: isValid ? '' : `${fieldName} must be between ${min} and ${max}`,
  };
};

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {Object} Validation result
 */
export const validateUrl = (url) => {
  try {
    new URL(url);
    return {
      isValid: true,
      message: '',
    };
  } catch {
    return {
      isValid: false,
      message: 'Please enter a valid URL',
    };
  }
};

/**
 * Validate credit card number
 * @param {string} cardNumber - Credit card number
 * @returns {Object} Validation result
 */
export const validateCreditCard = (cardNumber) => {
  // Remove spaces and non-numeric characters
  const cleaned = cardNumber.replace(/\D/g, '');
  
  // Luhn algorithm
  let sum = 0;
  let isEven = false;
  
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i), 10);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  const isValid = cleaned.length >= 13 && cleaned.length <= 19 && sum % 10 === 0;
  
  return {
    isValid,
    message: isValid ? '' : 'Please enter a valid credit card number',
  };
};

/**
 * Validate expiration date (MM/YY format)
 * @param {string} expDate - Expiration date
 * @returns {Object} Validation result
 */
export const validateExpirationDate = (expDate) => {
  const re = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
  const match = expDate.match(re);
  
  if (!match) {
    return {
      isValid: false,
      message: 'Please enter a valid expiration date (MM/YY)',
    };
  }
  
  const month = parseInt(match[1], 10);
  const year = parseInt('20' + match[2], 10);
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;
  
  const isExpired = year < currentYear || (year === currentYear && month < currentMonth);
  
  return {
    isValid: !isExpired,
    message: isExpired ? 'Card has expired' : '',
  };
};

/**
 * Validate CVV code
 * @param {string} cvv - CVV code
 * @returns {Object} Validation result
 */
export const validateCvv = (cvv) => {
  const re = /^[0-9]{3,4}$/;
  const isValid = re.test(cvv);
  
  return {
    isValid,
    message: isValid ? '' : 'Please enter a valid CVV',
  };
};

/**
 * Validate form fields
 * @param {Object} fields - Form fields object
 * @param {Object} rules - Validation rules object
 * @returns {Object} Validation results
 */
export const validateForm = (fields, rules) => {
  const errors = {};
  let isValid = true;
  
  Object.keys(rules).forEach((fieldName) => {
    const value = fields[fieldName];
    const fieldRules = rules[fieldName];
    
    if (fieldRules.required) {
      const result = validateRequired(value, fieldName);
      if (!result.isValid) {
        errors[fieldName] = result.message;
        isValid = false;
        return;
      }
    }
    
    if (fieldRules.email && value) {
      const result = validateEmail(value);
      if (!result.isValid) {
        errors[fieldName] = result.message;
        isValid = false;
        return;
      }
    }
    
    if (fieldRules.minLength && value) {
      const result = validateMinLength(value, fieldRules.minLength, fieldName);
      if (!result.isValid) {
        errors[fieldName] = result.message;
        isValid = false;
        return;
      }
    }
    
    if (fieldRules.maxLength && value) {
      const result = validateMaxLength(value, fieldRules.maxLength, fieldName);
      if (!result.isValid) {
        errors[fieldName] = result.message;
        isValid = false;
        return;
      }
    }
    
    if (fieldRules.pattern && value) {
      const re = new RegExp(fieldRules.pattern.value);
      if (!re.test(value)) {
        errors[fieldName] = fieldRules.pattern.message;
        isValid = false;
        return;
      }
    }
    
    if (fieldRules.validate && value) {
      const customResult = fieldRules.validate(value);
      if (customResult && !customResult.isValid) {
        errors[fieldName] = customResult.message;
        isValid = false;
      }
    }
  });
  
  return {
    errors,
    isValid,
  };
};

/**
 * Sanitize input string
 * @param {string} input - Input string to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

export default {
  validateEmail,
  validatePassword,
  validatePhone,
  validateRequired,
  validateMinLength,
  validateMaxLength,
  validateRange,
  validateUrl,
  validateCreditCard,
  validateExpirationDate,
  validateCvv,
  validateForm,
  sanitizeInput,
};