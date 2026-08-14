/**
 * Validation functions derived from the SRS (Lab 1) requirements.
 * Each function returns { valid: boolean, errors: string[] }
 */

// R1: Student ID is mandatory. R2: exactly 8 digits, numeric only.
function validateStudentId(studentId) {
  const errors = [];

  if (studentId === undefined || studentId === null || String(studentId).trim() === '') {
    errors.push('Student ID is required.'); // R1
    return { valid: false, errors };
  }

  const value = String(studentId);
  if (!/^\d+$/.test(value)) {
    errors.push('Student ID must contain digits only.'); // R2
  } else if (value.length !== 8) {
    errors.push('Student ID must be exactly 8 digits.'); // R2
  }

  return { valid: errors.length === 0, errors };
}

// R3: Password is mandatory.
// R4: 8-12 characters, at least one uppercase, one lowercase, one number.
function validatePassword(password) {
  const errors = [];

  if (password === undefined || password === null || password === '') {
    errors.push('Password is required.'); // R3
    return { valid: false, errors };
  }

  if (password.length < 8 || password.length > 12) {
    errors.push('Password must be between 8 and 12 characters.'); // R4
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must include at least one uppercase letter.'); // R4
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must include at least one lowercase letter.'); // R4
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must include at least one number.'); // R4
  }

  return { valid: errors.length === 0, errors };
}

// R6: Payment screenshot is mandatory and must be JPG, JPEG, or PNG.
function validatePaymentScreenshot(filename) {
  const errors = [];
  const allowedExtensions = ['jpg', 'jpeg', 'png'];

  if (!filename || String(filename).trim() === '') {
    errors.push('Payment screenshot is required.'); // R6
    return { valid: false, errors };
  }

  const parts = String(filename).split('.');
  const ext = parts.length > 1 ? parts.pop().toLowerCase() : '';

  if (!allowedExtensions.includes(ext)) {
    errors.push('Payment screenshot must be a JPG, JPEG, or PNG file.'); // R6
  }

  return { valid: errors.length === 0, errors };
}

// R7: Transaction number is mandatory, format: 3 digits - 9 digits (13 chars total).
function validateTransactionNumber(transactionNumber) {
  const errors = [];

  if (!transactionNumber || String(transactionNumber).trim() === '') {
    errors.push('Transaction number is required.'); // R7
    return { valid: false, errors };
  }

  const value = String(transactionNumber);
  const pattern = /^\d{3}-\d{9}$/;

  if (!pattern.test(value)) {
    errors.push('Transaction number must follow the format 123-123456789 (3 digits, hyphen, 9 digits).'); // R7
  }

  return { valid: errors.length === 0, errors };
}

module.exports = {
  validateStudentId,
  validatePassword,
  validatePaymentScreenshot,
  validateTransactionNumber,
};
