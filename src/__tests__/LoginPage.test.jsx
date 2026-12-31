import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { jsonResponse, renderApp, USERS } from './testUtils';

beforeEach(() => {
  global.fetch = jest.fn(() => jsonResponse(USERS));
});

async function submit(phone) {
  const user = userEvent.setup();
  if (phone) await user.type(screen.getByLabelText(/phone number/i), phone);
  await user.click(screen.getByRole('button', { name: /log in/i }));
}

describe('LoginPage', () => {
  it('shows an error when the field is empty', async () => {
    renderApp('/login');
    await submit('');
    expect(screen.getByRole('alert')).toHaveTextContent(/required/i);
  });

  it('rejects a well-formed but unknown number', async () => {
    renderApp('/login');
    await submit('+254700000000');
    expect(screen.getByRole('alert')).toHaveTextContent(/not registered/i);
  });

  it('accepts the Mauritius demo number', async () => {
    renderApp('/login');
    await submit('+230 5712 3456');
    expect(await screen.findByText('Amina Otieno')).toBeInTheDocument();
  });

  it('logs in, stores the session and shows the main page', async () => {
    renderApp('/login');
    await submit('+254 712 345 678');

    expect(await screen.findByText('Amina Otieno')).toBeInTheDocument();
    expect(window.localStorage.getItem('demo.session')).toContain('+254712345678');
  });

  it('redirects signed-out visitors away from protected pages', () => {
    renderApp('/users/1');
    expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
  });
});
