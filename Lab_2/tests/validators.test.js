const {
  validateStudentId,
  validatePassword,
  validatePaymentScreenshot,
  validateTransactionNumber,
} = require('../src/validators');

describe('Student ID validation (R1, R2)', () => {
  test('valid 8-digit numeric ID is accepted', () => {
    expect(validateStudentId('02230123').valid).toBe(true);
  });

  test('empty student ID is rejected (R1)', () => {
    const result = validateStudentId('');
    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toMatch(/required/i);
  });

  test('missing/undefined student ID is rejected (R1)', () => {
    expect(validateStudentId(undefined).valid).toBe(false);
  });

  test('ID with letters is rejected (R2)', () => {
    expect(validateStudentId('0223ABCD').valid).toBe(false);
  });

  test('ID that is too short (7 digits) is rejected (R2)', () => {
    expect(validateStudentId('2230123').valid).toBe(false);
  });

  test('ID that is too long (9 digits) is rejected (R2)', () => {
    expect(validateStudentId('022301234').valid).toBe(false);
  });

  // Boundary Value Analysis: 7 / 8 / 9 digits
  describe('boundary values around 8-digit length', () => {
    test('7 digits -> invalid', () => {
      expect(validateStudentId('1234567').valid).toBe(false);
    });
    test('8 digits -> valid', () => {
      expect(validateStudentId('12345678').valid).toBe(true);
    });
    test('9 digits -> invalid', () => {
      expect(validateStudentId('123456789').valid).toBe(false);
    });
  });
});

describe('Password validation (R3, R4)', () => {
  test('valid password is accepted', () => {
    expect(validatePassword('Passw0rd1').valid).toBe(true);
  });

  test('empty password is rejected (R3)', () => {
    const result = validatePassword('');
    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toMatch(/required/i);
  });

  test('password missing uppercase is rejected (R4)', () => {
    expect(validatePassword('passw0rd1').valid).toBe(false);
  });

  test('password missing lowercase is rejected (R4)', () => {
    expect(validatePassword('PASSW0RD1').valid).toBe(false);
  });

  test('password missing number is rejected (R4)', () => {
    expect(validatePassword('PasswordX').valid).toBe(false);
  });

  test('password shorter than 8 characters is rejected (R4)', () => {
    expect(validatePassword('Pas0rd1').valid).toBe(false);
  });

  test('password longer than 12 characters is rejected (R4)', () => {
    expect(validatePassword('Passw0rd12345').valid).toBe(false);
  });

  // Boundary Value Analysis: lower bound 7/8/9, upper bound 11/12/13
  describe('boundary values around length 8-12', () => {
    test('7 characters -> invalid', () => {
      expect(validatePassword('Pssw0rd').valid).toBe(false); // 7 chars
    });
    test('8 characters -> valid', () => {
      expect(validatePassword('Passw0rd').valid).toBe(true); // 8 chars
    });
    test('9 characters -> valid', () => {
      expect(validatePassword('Passw0rd9').valid).toBe(true); // 9 chars
    });
    test('11 characters -> valid', () => {
      expect(validatePassword('Passw0rd123').valid).toBe(true); // 11 chars
    });
    test('12 characters -> valid', () => {
      expect(validatePassword('Passw0rd1234').valid).toBe(true); // 12 chars
    });
    test('13 characters -> invalid', () => {
      expect(validatePassword('Passw0rd12345').valid).toBe(false); // 13 chars
    });
  });
});

describe('Payment screenshot validation (R6)', () => {
  test('jpg file is accepted', () => {
    expect(validatePaymentScreenshot('receipt.jpg').valid).toBe(true);
  });
  test('jpeg file is accepted', () => {
    expect(validatePaymentScreenshot('receipt.jpeg').valid).toBe(true);
  });
  test('png file is accepted', () => {
    expect(validatePaymentScreenshot('receipt.png').valid).toBe(true);
  });
  test('pdf file is rejected', () => {
    expect(validatePaymentScreenshot('receipt.pdf').valid).toBe(false);
  });
  test('missing file is rejected', () => {
    expect(validatePaymentScreenshot('').valid).toBe(false);
  });
  test('missing file (undefined) is rejected', () => {
    expect(validatePaymentScreenshot(undefined).valid).toBe(false);
  });
});

describe('Transaction number validation (R7)', () => {
  test('correctly formatted transaction number is accepted', () => {
    expect(validateTransactionNumber('123-123456789').valid).toBe(true);
  });
  test('missing transaction number is rejected', () => {
    expect(validateTransactionNumber('').valid).toBe(false);
  });
  test('transaction number with letters is rejected', () => {
    expect(validateTransactionNumber('12A-123456789').valid).toBe(false);
  });
  test('transaction number missing the hyphen is rejected', () => {
    expect(validateTransactionNumber('123123456789').valid).toBe(false);
  });

  // Boundary Value Analysis: 12 / 13 / 14 characters
  describe('boundary values around the 13-character format', () => {
    test('12 characters (one digit short) -> invalid', () => {
      expect(validateTransactionNumber('123-12345678').valid).toBe(false);
    });
    test('13 characters, correct pattern -> valid', () => {
      expect(validateTransactionNumber('123-123456789').valid).toBe(true);
    });
    test('14 characters (one digit too many) -> invalid', () => {
      expect(validateTransactionNumber('123-1234567890').valid).toBe(false);
    });
  });
});
