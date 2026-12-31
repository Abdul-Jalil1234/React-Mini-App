import { normalizePhone } from '../utils/validation';

export const DEMO_PHONE = '+23057123456';

// The second number is the example from the task brief.
const REGISTERED_PHONES = [DEMO_PHONE, '+254712345678'];

/**
 * Mock authentication. A real app would send the number to a server
 * and verify it with a one-time code.
 */
export function authenticate(phone) {
  const normalized = normalizePhone(phone);
  if (!REGISTERED_PHONES.includes(normalized)) {
    throw new Error('This number is not registered. Try the demo number below.');
  }
  return { phone: normalized };
}
