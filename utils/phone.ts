// Visitors type spaces, dashes or the country code again; strip those before validating and sending.
export const cleanPhone = (raw: string, countryCode: string) => {
    const s = raw.replace(/[\s\-().]/g, '');
    return s.startsWith(countryCode) ? s.slice(countryCode.length) : s;
};
