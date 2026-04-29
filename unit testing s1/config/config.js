const DEFAULTS = {
    theme: 'light',
    language: 'en',
    notifications: { email: true, sms: false },
};

function buildConfig(userPrefs = {}) {
    // strict keys
    const strictKeys = Object.keys(DEFAULTS);
    const userKeys = Object.keys(userPrefs);
    const validKeys = userKeys.filter(key => strictKeys.includes(key));
    const filteredPrefs = validKeys.reduce((acc, key) => {
        acc[key] = userPrefs[key];
        return acc;
    }, {...DEFAULTS});
    return {
        ...DEFAULTS,
        ...filteredPrefs,
        notifications: {
            ...DEFAULTS.notifications,
            ...(userPrefs.notifications || {}),
        },
    };
}

module.exports = { buildConfig, DEFAULTS };