import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateLanguageProgress,
  didCodeRunPass,
  evaluateCodeChallenge,
  filterProgrammingLanguages,
  normalizeProgramOutput,
  tokenizeCodeLine,
} from './codeCheck';
import { PROGRAMMING_LANGUAGES } from '../data/programming';

test('evaluateCodeChallenge detects passing and missing tokens safely', () => {
  const failEmpty = evaluateCodeChallenge('', ['print', 'hello']);
  assert.equal(failEmpty.passed, false);
  assert.equal(failEmpty.matchedCount, 0);

  const partial = evaluateCodeChallenge('print("bye")', ['print', 'hello']);
  assert.equal(partial.passed, false);
  assert.equal(partial.matchedCount, 1);
  assert.deepEqual(partial.missingPatterns, ['hello']);

  const pass = evaluateCodeChallenge('PRINT("Hello, Armenia!")', ['print', 'hello']);
  assert.equal(pass.passed, true);
  assert.equal(pass.matchedCount, 2);
});

test('didCodeRunPass compares normalized stdout and respects failures', () => {
  assert.equal(normalizeProgramOutput('Hello C\r\n\r\n'), 'Hello C');
  assert.equal(normalizeProgramOutput('1  \n2\n3\n'), '1\n2\n3');

  assert.equal(
    didCodeRunPass({ stdout: 'Mitq C++\n', exitCode: '0', result: 'success' }, 'Mitq C++'),
    true
  );
  assert.equal(
    didCodeRunPass({ stdout: '100 \n', exitCode: '0', result: 'success' }, '100'),
    true
  );
  assert.equal(
    didCodeRunPass({ stdout: 'Hello\n', exitCode: '0', result: 'success' }, 'Hello, Aram!'),
    false
  );
  assert.equal(
    didCodeRunPass({ stdout: 'Hello, Aram!\n', exitCode: '1', result: 'failure' }, 'Hello, Aram!'),
    false
  );
  assert.equal(
    didCodeRunPass(
      { stdout: '', exitCode: undefined, result: undefined, buildResult: 'failure' },
      'Bank Ready'
    ),
    false
  );
});

test('tokenizeCodeLine identifies comments, keywords, strings, and numbers', () => {
  const commentTokens = tokenizeCodeLine('// hello comment');
  assert.equal(commentTokens[0].kind, 'comment');

  const codeTokens = tokenizeCodeLine('let x = 42; // answer');
  assert.equal(codeTokens.some((t) => t.kind === 'keyword' && t.value === 'let'), true);
  assert.equal(codeTokens.some((t) => t.kind === 'number' && t.value === '42'), true);
  assert.equal(codeTokens.some((t) => t.kind === 'comment'), true);

  const strTokens = tokenizeCodeLine('print("Mitq AI")');
  assert.equal(strTokens.some((t) => t.kind === 'string' && t.value === '"Mitq AI"'), true);
});

test('filterProgrammingLanguages filters by era, paradigm, and search query', () => {
  const sample = [
    {
      id: 'fortran',
      name: 'Fortran',
      year: 1957,
      era: 'pioneers',
      creator: 'John Backus',
      paradigms: ['imperative'],
      tagline: { hy: 'Գիտական հաշվարկներ', ru: 'Научные вычисления', en: 'Scientific computing' },
    },
    {
      id: 'rust',
      name: 'Rust',
      year: 2010,
      era: 'modern',
      creator: 'Graydon Hoare',
      paradigms: ['systems', 'functional'],
      tagline: { hy: 'Անվտանգ հիշողություն', ru: 'Безопасная память', en: 'Memory safety' },
    },
  ];

  assert.equal(
    filterProgrammingLanguages(sample, { query: '', era: 'pioneers', paradigm: 'all', locale: 'en' }).length,
    1
  );
  assert.equal(
    filterProgrammingLanguages(sample, { query: '1957', era: 'all', paradigm: 'all', locale: 'ru' })[0].id,
    'fortran'
  );
  assert.equal(
    filterProgrammingLanguages(sample, { query: 'հիշողություն', era: 'all', paradigm: 'systems', locale: 'hy' })[0].id,
    'rust'
  );
});

test('calculateLanguageProgress tracks theory and practice halves', () => {
  assert.deepEqual(calculateLanguageProgress('c', [], [], 'ch-c'), {
    percent: 0,
    theoryDone: false,
    practiceDone: false,
  });
  assert.deepEqual(calculateLanguageProgress('c', ['c'], [], 'ch-c'), {
    percent: 50,
    theoryDone: true,
    practiceDone: false,
  });
  assert.deepEqual(calculateLanguageProgress('c', ['c'], ['ch-c'], 'ch-c'), {
    percent: 100,
    theoryDone: true,
    practiceDone: true,
  });
});

test('evaluateCodeChallenge ignores comments and validates all 30 languages starter vs solution', () => {
  const commentOnly = evaluateCodeChallenge(
    'program greeting\n  implicit none\n  ! Print Mitq AI below\nend program greeting',
    ['program', 'print', 'Mitq AI', 'end program']
  );
  assert.equal(commentOnly.passed, false);
  assert.deepEqual(commentOnly.missingPatterns, ['print', 'Mitq AI']);

  assert.equal(PROGRAMMING_LANGUAGES.length, 30);

  for (const lang of PROGRAMMING_LANGUAGES) {
    const starter = evaluateCodeChallenge(
      lang.challenge.starterCode,
      lang.challenge.requiredPatterns,
      lang.challenge.caseInsensitive ?? true
    );
    assert.equal(
      starter.passed,
      false,
      `Starter code for ${lang.id} should not falsely pass`
    );

    const solution = evaluateCodeChallenge(
      lang.challenge.solutionCode,
      lang.challenge.requiredPatterns,
      lang.challenge.caseInsensitive ?? true
    );
    assert.equal(
      solution.passed,
      true,
      `Solution code for ${lang.id} failed missing: ${solution.missingPatterns.join(', ')}`
    );
  }
});
