/** Removes the spaces, dashes and brackets people commonly type. */
export const normalizePhone = (value) => value.replace(/[\s\-()]/g, '');

/** Returns an error message, or an empty string when the format is valid. */
export function validatePhone(value) {
  const phone = normalizePhone(value);

  if (!phone) return 'Phone number is required.';
  if (!phone.startsWith('+')) return 'Start with your country code, for example +230.';
  if (!/^\+\d+$/.test(phone)) return 'Use digits only after the + sign.';
  if (phone.startsWith('+230') && !/^\+230\d{8}$/.test(phone)) {
    return 'Numbers starting +230 need exactly 8 more digits.';
  }
  if (phone.startsWith('+254') && !/^\+254\d{9}$/.test(phone)) {
    return 'Numbers starting +254 need exactly 9 more digits.';
  }
  // E.164: a country code never starts with 0 and the maximum is 15 digits.
  if (!/^\+[1-9]\d{7,14}$/.test(phone)) return 'Enter a valid phone number.';

  return '';
}
