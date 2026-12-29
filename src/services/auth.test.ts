import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getPasswordStrength,
  isValidEmail,
  normalizeEmail,
  validateLoginInput,
  validateRegistrationInput,
} from './auth';

test('email validation and normalization', () => {
  assert.equal(normalizeEmail('  Aram@Example.AM  '), 'aram@example.am');
  assert.equal(isValidEmail('aram@mitq.am'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('a@b'), false);
});

test('password strength grades weak, medium, and strong passwords', () => {
  assert.equal(getPasswordStrength('123'), 0);
  assert.equal(getPasswordStrength('abcdef'), 1);
  assert.equal(getPasswordStrength('Abcd1234'), 2);
  assert.equal(getPasswordStrength('Abcd1234!@#'), 3);
});

test('validateRegistrationInput catches missing name, invalid email, short password, mismatch', () => {
  assert.equal(
    validateRegistrationInput({
      name: '',
      email: 'aram@mitq.am',
      password: 'password123',
      confirmPassword: 'password123',
    }),
    'missing_name'
  );
  assert.equal(
    validateRegistrationInput({
      name: 'Արամ',
      email: 'wrong',
      password: 'password123',
      confirmPassword: 'password123',
    }),
    'invalid_email'
  );
  assert.equal(
    validateRegistrationInput({
      name: 'Արամ',
      email: 'aram@mitq.am',
      password: '123',
      confirmPassword: '123',
    }),
    'weak_password'
  );
  assert.equal(
    validateRegistrationInput({
      name: 'Արամ',
      email: 'aram@mitq.am',
      password: 'password123',
      confirmPassword: 'password456',
    }),
    'password_mismatch'
  );
  assert.equal(
    validateRegistrationInput({
      name: 'Արամ',
      email: 'aram@mitq.am',
      password: 'password123',
      confirmPassword: 'password123',
    }),
    null
  );
});

test('validateLoginInput validates email and minimum password length', () => {
  assert.equal(validateLoginInput({ email: 'bad', password: 'password123' }), 'invalid_email');
  assert.equal(validateLoginInput({ email: 'aram@mitq.am', password: '12' }), 'weak_password');
  assert.equal(validateLoginInput({ email: 'aram@mitq.am', password: 'password123' }), null);
});
