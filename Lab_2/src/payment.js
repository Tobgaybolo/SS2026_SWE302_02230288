const { validatePaymentScreenshot, validateTransactionNumber } = require('./validators');

// R5: Payment shall be made using Mobile Banking only.
const PAYMENT_METHOD = 'Mobile Banking';

/**
 * Submits payment proof (screenshot + transaction number).
 * R6, R7: both fields must be present and valid for the upload to be "complete".
 */
function submitPaymentProof({ screenshotFilename, transactionNumber }) {
  const screenshotResult = validatePaymentScreenshot(screenshotFilename);
  const transactionResult = validateTransactionNumber(transactionNumber);

  const errors = [...screenshotResult.errors, ...transactionResult.errors];

  return {
    complete: errors.length === 0,
    errors,
  };
}

/**
 * R8: If uploaded payment details are successfully verified by the college,
 *     the system shall generate an electronic payment receipt.
 * R9: If the payment cannot be verified or the upload is incomplete,
 *     the student's registration shall remain incomplete.
 */
function processPaymentVerification({ screenshotFilename, transactionNumber, verifiedByCollege }) {
  const submission = submitPaymentProof({ screenshotFilename, transactionNumber });

  if (!submission.complete) {
    return {
      status: 'incomplete',
      receiptGenerated: false,
      message: 'Registration remains incomplete: payment upload is incomplete.',
      errors: submission.errors,
    };
  }

  if (!verifiedByCollege) {
    return {
      status: 'incomplete',
      receiptGenerated: false,
      message: 'Registration remains incomplete: payment could not be verified.',
      errors: [],
    };
  }

  return {
    status: 'verified',
    receiptGenerated: true,
    message: 'Payment verified. Electronic receipt generated.',
    errors: [],
  };
}

module.exports = {
  PAYMENT_METHOD,
  submitPaymentProof,
  processPaymentVerification,
};
