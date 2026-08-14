/**
 * Section 4: Only registered students may view their semester results.
 * The result page displays Module Code, Module Title, Grade.
 */
function canViewResults(isRegistered) {
  return Boolean(isRegistered);
}

function getStudentResults(isRegistered, results) {
  if (!canViewResults(isRegistered)) {
    return { allowed: false, message: 'Only registered students may view results.', results: [] };
  }

  const formatted = (results || []).map((r) => ({
    moduleCode: r.moduleCode,
    moduleTitle: r.moduleTitle,
    grade: r.grade,
  }));

  return { allowed: true, message: 'Results retrieved.', results: formatted };
}

module.exports = {
  canViewResults,
  getStudentResults,
};
