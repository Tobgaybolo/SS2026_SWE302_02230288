// In-memory "database" for demo purposes. Resets whenever the server restarts.
function createStore() {
  return {
    registrationPeriodOpen: true,
    students: {
      '02230123': {
        studentId: '02230123',
        password: 'Passw0rd1',
        paymentVerified: false,
        drugTestVerified: true,
        registeredModules: [],
        paymentSubmission: null, // { screenshotFilename, transactionNumber }
        results: [
          { moduleCode: 'SWE302', moduleTitle: 'Software Testing & Quality Assurance', grade: 'A' },
          { moduleCode: 'SWE301', moduleTitle: 'Software Requirements Engineering', grade: 'B+' },
        ],
      },
    },
  };
}

module.exports = { createStore };
