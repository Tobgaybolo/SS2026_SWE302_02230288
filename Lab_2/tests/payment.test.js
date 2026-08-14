const { PAYMENT_METHOD, submitPaymentProof, processPaymentVerification } = require('../src/payment');

describe('Payment method (R5)', () => {
  test('payment method is Mobile Banking', () => {
    expect(PAYMENT_METHOD).toBe('Mobile Banking');
  });
});

describe('submitPaymentProof (R6, R7)', () => {
  test('complete when screenshot and transaction number are both valid', () => {
    const result = submitPaymentProof({
      screenshotFilename: 'proof.png',
      transactionNumber: '123-123456789',
    });
    expect(result.complete).toBe(true);
  });

  test('incomplete when screenshot is missing', () => {
    const result = submitPaymentProof({
      screenshotFilename: '',
      transactionNumber: '123-123456789',
    });
    expect(result.complete).toBe(false);
  });

  test('incomplete when transaction number is invalid', () => {
    const result = submitPaymentProof({
      screenshotFilename: 'proof.png',
      transactionNumber: '123456789',
    });
    expect(result.complete).toBe(false);
  });

  test('incomplete when screenshot has wrong file type', () => {
    const result = submitPaymentProof({
      screenshotFilename: 'proof.pdf',
      transactionNumber: '123-123456789',
    });
    expect(result.complete).toBe(false);
  });
});

describe('processPaymentVerification (R8, R9)', () => {
  test('R8: verified upload generates an electronic receipt', () => {
    const result = processPaymentVerification({
      screenshotFilename: 'proof.jpg',
      transactionNumber: '123-123456789',
      verifiedByCollege: true,
    });
    expect(result.status).toBe('verified');
    expect(result.receiptGenerated).toBe(true);
  });

  test('R9: valid upload but not yet verified by college -> registration incomplete', () => {
    const result = processPaymentVerification({
      screenshotFilename: 'proof.jpg',
      transactionNumber: '123-123456789',
      verifiedByCollege: false,
    });
    expect(result.status).toBe('incomplete');
    expect(result.receiptGenerated).toBe(false);
  });

  test('R9: incomplete upload -> registration incomplete regardless of verification flag', () => {
    const result = processPaymentVerification({
      screenshotFilename: '',
      transactionNumber: '',
      verifiedByCollege: true,
    });
    expect(result.status).toBe('incomplete');
    expect(result.receiptGenerated).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});
