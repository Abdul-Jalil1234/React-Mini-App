import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { jsonResponse, renderApp, signIn, USERS } from './testUtils';

const respond = (url) => {
  if (url.endsWith('/users')) return jsonResponse(USERS);
  if (url.endsWith('/posts')) return jsonResponse([]);
  if (url.endsWith('/users/2')) return jsonResponse(USERS[1]);
  return jsonResponse({}, 404);
};

beforeEach(() => {
  signIn();
  global.fetch = jest.fn(respond);
});

describe('MainPage and detail page', () => {
  it('shows a loading state, then filters as the user types', async () => {
    const user = userEvent.setup();
    renderApp();
    expect(screen.getByRole('status')).toHaveTextContent(/loading/i);

    await screen.findByText('Amina Otieno');
    await user.type(screen.getByRole('searchbox'), 'globex');

    expect(screen.getByText('Brian Kamau')).toBeInTheDocument();
    expect(screen.queryByText('Amina Otieno')).not.toBeInTheDocument();
  });

  it('opens a profile and returns with the search intact', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Amina Otieno');
    await user.type(screen.getByRole('searchbox'), 'brian');
    await user.click(screen.getByRole('link', { name: /brian kamau/i }));

    expect(await screen.findByRole('heading', { name: 'Brian Kamau' })).toBeInTheDocument();
    expect(await screen.findByText(/no posts yet/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to list/i }));
    expect(screen.getByRole('searchbox')).toHaveValue('brian');
  });

  it('shows an error and recovers on retry', async () => {
    global.fetch.mockImplementationOnce(() => jsonResponse({}, 500));
    const user = userEvent.setup();
    renderApp();

    expect(await screen.findByRole('alert')).toHaveTextContent('500');
    await user.click(screen.getByRole('button', { name: /try again/i }));

    expect(await screen.findByText('Amina Otieno')).toBeInTheDocument();
  });

  it('explains when a person does not exist', async () => {
    renderApp('/users/999');
    expect(await screen.findByRole('alert')).toHaveTextContent(/could not find/i);
  });
});
