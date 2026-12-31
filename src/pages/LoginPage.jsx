import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DEMO_PHONE } from '../services/auth';
import { validatePhone } from '../utils/validation';

export default function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  // Covers both a successful login and visiting /login while signed in.
  if (user) {
    return <Navigate to={location.state?.from ?? '/'} replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationError = validatePhone(phone);
    if (validationError) {
      setError(validationError);
      return;
    }
    try {
      login(phone);
    } catch (loginError) {
      setError(loginError.message);
    }
  };

  const handleChange = (event) => {
    setPhone(event.target.value);
    setError('');
  };

  return (
    <main className="login">
      <form className="login__card" onSubmit={handleSubmit} noValidate>
        <span className="login__logo" aria-hidden="true">👋</span>
        <img src="/youbloom-logo.jpg" alt="Youbloom" style={{ display: 'block', height: 48, margin: '0 auto 1rem' }} />
        <h1>Sign in</h1>
        <p className="muted">Enter your phone number to continue.</p>

        <label htmlFor="phone">Phone number</label>
        <input
          id="phone"
          type="tel"
          className="input"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+230 5712 3456"
          value={phone}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'phone-error' : 'phone-hint'}
        />
        {error && (
          <p id="phone-error" className="field-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="button button--block">Log in</button>
        <p id="phone-hint" className="hint">
          Demo number: <code>{DEMO_PHONE}</code>
        </p>
      </form>
    </main>
  );
}
