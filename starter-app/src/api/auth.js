import { apiRequest } from './client';

// Done for you. Signs in with POST /auth/login.
// Resolves with { token, user }. Throws with the server's message, such as
// 'Invalid email or password', when it fails.
export async function login({ email, password }) {
  const { token, user } = await apiRequest('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
  return { token, user };
}
