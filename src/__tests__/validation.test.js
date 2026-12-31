import { validatePhone } from '../utils/validation';

describe('validatePhone', () => {
  it.each(['+254712345678', '+254 712-345-678', '+23057123456'])('accepts %s', (phone) => {
    expect(validatePhone(phone)).toBe('');
  });

  it.each([
    ['', /required/i],
    ['   ', /required/i],
    ['0712345678', /country code/i],
    ['+2547abc45678', /digits only/i],
    ['+2305712345', /exactly 8/i],
    ['+25471234567', /exactly 9/i],
    ['+2547123456789', /exactly 9/i],
    ['+123', /valid phone number/i],
  ])('rejects "%s"', (phone, message) => {
    expect(validatePhone(phone)).toMatch(message);
  });
});
