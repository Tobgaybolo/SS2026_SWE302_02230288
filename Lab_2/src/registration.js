/**
 * Registration eligibility logic — implements the decision table from Lab 1, Activity 4.
 *
 * Conditions: paymentVerified, drugTestVerified, registrationPeriodOpen
 * Priority when more than one condition fails: Payment -> Drug Test -> Registration Period.
 */
function checkRegistrationEligibility(paymentVerified, drugTestVerified, registrationPeriodOpen) {
  if (!paymentVerified) {
    return { allowed: false, message: 'Tuition payment not verified.' };
  }
  if (!drugTestVerified) {
    return { allowed: false, message: 'Drug testing report not verified.' };
  }
  if (!registrationPeriodOpen) {
    return { allowed: false, message: 'Registration period is closed.' };
  }
  return { allowed: true, message: 'Registration Allowed' };
}

/**
 * A student cannot register the same module more than once.
 * existingRegistrations: array of module codes the student is already registered for.
 */
function isDuplicateModuleRegistration(existingRegistrations, moduleCode) {
  return existingRegistrations.includes(moduleCode);
}

/**
 * Full registration attempt combining eligibility + duplicate-module check.
 */
function registerStudent({ paymentVerified, drugTestVerified, registrationPeriodOpen, existingRegistrations, moduleCode }) {
  const eligibility = checkRegistrationEligibility(paymentVerified, drugTestVerified, registrationPeriodOpen);

  if (!eligibility.allowed) {
    return { success: false, message: eligibility.message };
  }

  if (isDuplicateModuleRegistration(existingRegistrations, moduleCode)) {
    return { success: false, message: `Already registered for module ${moduleCode}.` };
  }

  return { success: true, message: 'Registration Allowed' };
}

module.exports = {
  checkRegistrationEligibility,
  isDuplicateModuleRegistration,
  registerStudent,
};
