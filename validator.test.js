const isValidPassword = require('./validator');

describe('isValidPassword', () => {
  describe('Valid passwords', () => {
    test('should return valid true with empty reason for a valid password', () => {
      const result = isValidPassword('ValidPass1');
      expect(result).toEqual({ valid: true, reason: '' });
    });

    test('should accept a password with exactly 8 characters if it meets all criteria', () => {
      const result = isValidPassword('Abcdefg1');
      expect(result).toEqual({ valid: true, reason: '' });
    });

    test('should accept a very long valid password', () => {
      const result = isValidPassword('MyPassword123WithManyCharacters');
      expect(result).toEqual({ valid: true, reason: '' });
    });

    test('should accept a password with multiple uppercase letters', () => {
      const result = isValidPassword('ValidPASSWORD123');
      expect(result).toEqual({ valid: true, reason: '' });
    });

    test('should accept a password with multiple numbers', () => {
      const result = isValidPassword('Password12345');
      expect(result).toEqual({ valid: true, reason: '' });
    });

    test('should accept a password with special characters', () => {
      const result = isValidPassword('P@ssw0rd!');
      expect(result).toEqual({ valid: true, reason: '' });
    });
  });

  describe('Password too short', () => {
    test('should return error for password with fewer than 8 characters', () => {
      const result = isValidPassword('Pass1');
      expect(result).toEqual({
        valid: false,
        reason: 'Too short (min 8 characters)',
      });
    });

    test('should return error for empty string', () => {
      const result = isValidPassword('');
      expect(result).toEqual({
        valid: false,
        reason: 'Too short (min 8 characters)',
      });
    });

    test('should return error for password with 7 characters even if it has uppercase and number', () => {
      const result = isValidPassword('Pass123');
      expect(result).toEqual({
        valid: false,
        reason: 'Too short (min 8 characters)',
      });
    });
  });

  describe('Missing uppercase letter', () => {
    test('should return error when password has no uppercase letters', () => {
      const result = isValidPassword('password123');
      expect(result).toEqual({
        valid: false,
        reason: 'Must contain an uppercase letter',
      });
    });

    test('should return error for all lowercase letters even with numbers', () => {
      const result = isValidPassword('verylongpassword123');
      expect(result).toEqual({
        valid: false,
        reason: 'Must contain an uppercase letter',
      });
    });
  });

  describe('Missing number', () => {
    test('should return error when password has no numbers', () => {
      const result = isValidPassword('ValidPassword');
      expect(result).toEqual({ valid: false, reason: 'Must contain a number' });
    });

    test('should return error for password with uppercase but no numbers', () => {
      const result = isValidPassword('ValidPasswordTest');
      expect(result).toEqual({ valid: false, reason: 'Must contain a number' });
    });
  });

  describe('Invalid input types', () => {
    test('should return error for number input', () => {
      const result = isValidPassword(12345678);
      expect(result).toEqual({
        valid: false,
        reason: 'Password must be a string',
      });
    });

    test('should return error for null input', () => {
      const result = isValidPassword(null);
      expect(result).toEqual({
        valid: false,
        reason: 'Password must be a string',
      });
    });

    test('should return error for undefined input', () => {
      const result = isValidPassword(undefined);
      expect(result).toEqual({
        valid: false,
        reason: 'Password must be a string',
      });
    });

    test('should return error for object input', () => {
      const result = isValidPassword({});
      expect(result).toEqual({
        valid: false,
        reason: 'Password must be a string',
      });
    });

    test('should return error for array input', () => {
      const result = isValidPassword(['P', 'a', 's', 's', '1']);
      expect(result).toEqual({
        valid: false,
        reason: 'Password must be a string',
      });
    });

    test('should return error for boolean input', () => {
      const result = isValidPassword(true);
      expect(result).toEqual({
        valid: false,
        reason: 'Password must be a string',
      });
    });
  });

  describe('Edge cases', () => {
    test('should check exact boundary at 8 characters with all requirements met', () => {
      const result = isValidPassword('Passwo1d');
      expect(result.valid).toBe(true);
      expect(result.reason).toBe('');
    });

    test('should handle password with spaces', () => {
      const result = isValidPassword('Pass word1');
      expect(result).toEqual({ valid: true, reason: '' });
    });

    test('should handle password with only uppercase letters and numbers', () => {
      const result = isValidPassword('PASSWORD1');
      expect(result).toEqual({ valid: true, reason: '' });
    });

    test('should handle extremely long password', () => {
      const longPassword = 'A' + 'a'.repeat(1000) + '1';
      const result = isValidPassword(longPassword);
      expect(result).toEqual({ valid: true, reason: '' });
    });

    test('should fail when uppercase letter is missing even in very long password', () => {
      const longPassword = 'a'.repeat(1000) + '1';
      const result = isValidPassword(longPassword);
      expect(result).toEqual({
        valid: false,
        reason: 'Must contain an uppercase letter',
      });
    });

    test('should fail when number is missing even in very long password', () => {
      const longPassword = 'P' + 'a'.repeat(1000);
      const result = isValidPassword(longPassword);
      expect(result).toEqual({ valid: false, reason: 'Must contain a number' });
    });
  });

  describe('Validation order', () => {
    test('should check type first before checking length', () => {
      const result = isValidPassword(null);
      expect(result.reason).toBe('Password must be a string');
    });

    test('should check length before uppercase requirement', () => {
      const result = isValidPassword('pass');
      expect(result.reason).toBe('Too short (min 8 characters)');
    });

    test('should check uppercase before number requirement', () => {
      const result = isValidPassword('password12345');
      expect(result.reason).toBe('Must contain an uppercase letter');
    });

    test('should check number after uppercase if uppercase is present', () => {
      const result = isValidPassword('Passwordabcdef');
      expect(result.reason).toBe('Must contain a number');
    });
  });
});
