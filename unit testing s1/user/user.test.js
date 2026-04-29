const { formatUser } = require('./user');

// setup data
const rawUser = {
  user_id: 42,
  first_name: 'Sara',
  last_name: 'Ahmed',
  email_address: 'Sara.Ahmed@Example.COM',
  role: 'admin',
  country: 'Egypt',
  otp: '1234567890',
  password: '1234567890',
};

describe('formatUser', () => {

  test('returns a correctly shaped object', () => {
    const expected = { id: 42, fullName: 'Sara Ahmed', email: 'sara.ahmed@example.com', isAdmin: true };
    const result = formatUser(rawUser);
    expect(result).toEqual(expected);
  });

  test('has the expected properties', () => {
    const result = formatUser(rawUser);
    expect(result).toHaveProperty('id');
    expect(result).toHaveProperty('fullName', 'Sara Ahmed');
    expect(result).toHaveProperty('isAdmin', true);
  });

  test('lowercases the email', () => {
    const result = formatUser(rawUser);
    expect(result.email).toBe(result.email.toLowerCase());
  });

  test('isAdmin is false for non-admin role', () => {
    const result = formatUser({ ...rawUser, role: 'viewer' });
    expect(result.isAdmin).toBe(false);
  });

  test('does not expose raw field names', () => {
    const result = formatUser(rawUser);
    expect(result).not.toHaveProperty('country');
    expect(result).not.toHaveProperty('token');
    expect(result).not.toHaveProperty('password');
  });

});