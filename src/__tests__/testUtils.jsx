import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { AuthProvider } from '../context/AuthContext';

export const USERS = [
  { id: 1, name: 'Amina Otieno', username: 'amina', email: 'amina@example.com', phone: '1', website: 'example.com', company: { name: 'Acme' }, address: { city: 'Nairobi' } },
  { id: 2, name: 'Brian Kamau', username: 'brian', email: 'brian@example.com', phone: '2', website: 'example.org', company: { name: 'Globex' }, address: { city: 'Mombasa' } },
];

export const jsonResponse = (body, status = 200) =>
  Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(body) });

export const signIn = () =>
  window.localStorage.setItem('demo.session', JSON.stringify({ phone: '+254712345678' }));

export const renderApp = (route = '/') =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  );
