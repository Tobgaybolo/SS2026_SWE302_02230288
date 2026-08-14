const { canViewResults, getStudentResults } = require('../src/results');

describe('Result viewing (Section 4)', () => {
  test('registered students may view results', () => {
    expect(canViewResults(true)).toBe(true);
  });

  test('unregistered students may not view results', () => {
    expect(canViewResults(false)).toBe(false);
  });

  test('registered student receives Module Code, Module Title, and Grade', () => {
    const result = getStudentResults(true, [
      { moduleCode: 'SWE302', moduleTitle: 'Software Testing & QA', grade: 'A' },
    ]);
    expect(result.allowed).toBe(true);
    expect(result.results[0]).toEqual({
      moduleCode: 'SWE302',
      moduleTitle: 'Software Testing & QA',
      grade: 'A',
    });
  });

  test('unregistered student is denied with a message and no results', () => {
    const result = getStudentResults(false, [{ moduleCode: 'SWE302', moduleTitle: 'x', grade: 'A' }]);
    expect(result.allowed).toBe(false);
    expect(result.results).toEqual([]);
    expect(result.message).toMatch(/registered/i);
  });
});
