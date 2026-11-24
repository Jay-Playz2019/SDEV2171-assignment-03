import { createContext, useContext, useState } from 'react';
import { login } from '../api/auth';

// Done for you. Shared sign-in state for the whole app, the same pattern as lesson 17.
//
// Any component inside AuthProvider can call useAuth() and get:
//   token       the signed-in user's token, or null
//   user        { id, name, email }, or null
//   isSignedIn  true when there's a session
//   signIn      signIn({ email, password }): signs in, or throws with the server's message
//   signOut     signOut(): forgets the session
//
// The token only lives in memory, so reloading the app signs the user out.

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // The token and the user always change together, so they're one piece of state.
  const [session, setSession] = useState(null);

  async function signIn({ email, password }) {
    setSession(await login({ email, password }));
  }

  function signOut() {
    setSession(null);
  }

  const value = {
    token: session?.token ?? null,
    user: session?.user ?? null,
    isSignedIn: session !== null,
    signIn,
    signOut,
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
