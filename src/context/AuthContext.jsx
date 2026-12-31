import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { authenticate } from '../services/auth';
import { clearSession, loadSession, saveSession } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Lazy initialiser: read localStorage once, before the first render,
  // so a logged-in user never sees a flash of the login page.
  const [user, setUser] = useState(loadSession);

  const login = useCallback((phone) => {
    const session = authenticate(phone);
    saveSession(session);
    setUser(session);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return context;
}
