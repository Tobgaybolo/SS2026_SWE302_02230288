const {
  checkRegistrationEligibility,
  isDuplicateModuleRegistration,
  registerStudent,
} = require('../src/registration');

// Decision table: all 8 combinations of (payment, drugTest, period)
describe('Registration decision table (Activity 3)', () => {
  test('Y Y Y -> Registration Allowed', () => {
    expect(checkRegistrationEligibility(true, true, true)).toEqual({
      allowed: true,
      message: 'Registration Allowed',
    });
  });

  test('Y Y N -> Registration period is closed.', () => {
    expect(checkRegistrationEligibility(true, true, false)).toEqual({
      allowed: false,
      message: 'Registration period is closed.',
    });
  });

  test('Y N Y -> Drug testing report not verified.', () => {
    expect(checkRegistrationEligibility(true, false, true)).toEqual({
      allowed: false,
      message: 'Drug testing report not verified.',
    });
  });

  test('Y N N -> Drug testing report not verified. (drug test takes priority over period)', () => {
    expect(checkRegistrationEligibility(true, false, false)).toEqual({
      allowed: false,
      message: 'Drug testing report not verified.',
    });
  });

  test('N Y Y -> Tuition payment not verified.', () => {
    expect(checkRegistrationEligibility(false, true, true)).toEqual({
      allowed: false,
      message: 'Tuition payment not verified.',
    });
  });

  test('N Y N -> Tuition payment not verified. (payment takes priority over period)', () => {
    expect(checkRegistrationEligibility(false, true, false)).toEqual({
      allowed: false,
      message: 'Tuition payment not verified.',
    });
  });

  test('N N Y -> Tuition payment not verified. (payment takes priority over drug test)', () => {
    expect(checkRegistrationEligibility(false, false, true)).toEqual({
      allowed: false,
      message: 'Tuition payment not verified.',
    });
  });

  test('N N N -> Tuition payment not verified.', () => {
    expect(checkRegistrationEligibility(false, false, false)).toEqual({
      allowed: false,
      message: 'Tuition payment not verified.',
    });
  });
});

describe('Duplicate module registration', () => {
  test('a student cannot register the same module twice', () => {
    expect(isDuplicateModuleRegistration(['SWE302'], 'SWE302')).toBe(true);
  });

  test('a new module is not a duplicate', () => {
    expect(isDuplicateModuleRegistration(['SWE302'], 'SWE301')).toBe(false);
  });
});

describe('registerStudent (end-to-end registration logic)', () => {
  test('succeeds when eligible and module is new', () => {
    const result = registerStudent({
      paymentVerified: true,
      drugTestVerified: true,
      registrationPeriodOpen: true,
      existingRegistrations: [],
      moduleCode: 'SWE302',
    });
    expect(result).toEqual({ success: true, message: 'Registration Allowed' });
  });

  test('fails when payment is not verified, even if module is new', () => {
    const result = registerStudent({
      paymentVerified: false,
      drugTestVerified: true,
      registrationPeriodOpen: true,
      existingRegistrations: [],
      moduleCode: 'SWE302',
    });
    expect(result.success).toBe(false);
    expect(result.message).toBe('Tuition payment not verified.');
  });

  test('fails when eligible but module is already registered', () => {
    const result = registerStudent({
      paymentVerified: true,
      drugTestVerified: true,
      registrationPeriodOpen: true,
      existingRegistrations: ['SWE302'],
      moduleCode: 'SWE302',
    });
    expect(result.success).toBe(false);
    expect(result.message).toMatch(/Already registered/);
  });
});
