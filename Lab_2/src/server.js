const express = require('express');
const session = require('express-session');
const multer = require('multer');
const path = require('path');

const { login } = require('./auth');
const { createStore } = require('./data');
const { registerStudent } = require('./registration');
const { processPaymentVerification } = require('./payment');
const { getStudentResults } = require('./results');

const app = express();
const db = createStore();
const upload = multer({ storage: multer.memoryStorage() });

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(session({ secret: 'cst-sms-lab2-secret', resave: false, saveUninitialized: false }));

function requireLogin(req, res, next) {
  if (!req.session.studentId) return res.redirect('/');
  next();
}

app.get('/', (req, res) => {
  res.render('login', { errors: [] });
});

app.post('/login', (req, res) => {
  const { studentId, password } = req.body;
  const result = login(db, studentId, password);

  if (!result.success) {
    return res.render('login', { errors: result.errors });
  }

  req.session.studentId = result.studentId;
  res.redirect('/dashboard');
});

app.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

app.get('/dashboard', requireLogin, (req, res) => {
  const student = db.students[req.session.studentId];
  res.render('dashboard', {
    student,
    registrationPeriodOpen: db.registrationPeriodOpen,
    registerMessage: null,
    paymentMessage: null,
  });
});

app.post('/register', requireLogin, (req, res) => {
  const student = db.students[req.session.studentId];
  const { moduleCode } = req.body;

  const result = registerStudent({
    paymentVerified: student.paymentVerified,
    drugTestVerified: student.drugTestVerified,
    registrationPeriodOpen: db.registrationPeriodOpen,
    existingRegistrations: student.registeredModules,
    moduleCode,
  });

  if (result.success) {
    student.registeredModules.push(moduleCode);
  }

  res.render('dashboard', {
    student,
    registrationPeriodOpen: db.registrationPeriodOpen,
    registerMessage: result.message,
    paymentMessage: null,
  });
});

app.post('/payment/upload', requireLogin, upload.single('screenshot'), (req, res) => {
  const student = db.students[req.session.studentId];
  const { transactionNumber, simulateCollegeVerification } = req.body;
  const screenshotFilename = req.file ? req.file.originalname : '';

  const result = processPaymentVerification({
    screenshotFilename,
    transactionNumber,
    verifiedByCollege: simulateCollegeVerification === 'on',
  });

  student.paymentSubmission = { screenshotFilename, transactionNumber };
  student.paymentVerified = result.status === 'verified';

  res.render('dashboard', {
    student,
    registrationPeriodOpen: db.registrationPeriodOpen,
    registerMessage: null,
    paymentMessage: result,
  });
});

app.get('/results', requireLogin, (req, res) => {
  const student = db.students[req.session.studentId];
  const isRegistered = student.registeredModules.length > 0;
  const result = getStudentResults(isRegistered, student.results);
  res.render('results', { result });
});

// Only start listening when run directly (not when required by tests)
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`CST Student Management System running on http://localhost:${PORT}`));
}

module.exports = app;
