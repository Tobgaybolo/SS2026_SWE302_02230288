const { validateStudentId, validatePassword } = require('./validators');

/**
 * R1-R4 login flow: validate input shape first, then check credentials.
 * db: the in-memory student store (see data.js)
 */
function login(db, studentId, password) {
  const idResult = validateStudentId(studentId);
  const pwResult = validatePassword(password);

  const errors = [...idResult.errors, ...pwResult.errors];
  if (errors.length > 0) {
    return { success: false, errors };
  }

  const student = db.students[String(studentId)];
  if (!student || student.password !== password) {
    return { success: false, errors: ['Invalid Student ID or Password.'] };
  }

  return { success: true, errors: [], studentId: String(studentId) };
}

module.exports = { login };
