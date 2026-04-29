const { buildConfig } = require('./config');
const { DEFAULTS } = require('./config');
// setup data
const userPrefs = {
    theme: 'dark',
    language: 'es',
    notifications: { email: false, sms: true },
};

describe('buildConfig', () => {
    test('returns the default config when no user prefs are provided', () => {
        const result = buildConfig();
        expect(result).toEqual(DEFAULTS);
    });
    test('returns the user prefs when they are provided', () => {
        const result = buildConfig(userPrefs);
        expect(result).toEqual({ ...DEFAULTS, ...userPrefs });
    });
    test('returns the default config when the user prefs are invalid', () => {
        const result = buildConfig({ ...userPrefs, invalid: 'invalid' });
        console.log(result);
        console.log(DEFAULTS);
        expect(result).toEqual({ ...DEFAULTS, ...userPrefs });
        expect(result).not.toHaveProperty('invalid');
    });

});