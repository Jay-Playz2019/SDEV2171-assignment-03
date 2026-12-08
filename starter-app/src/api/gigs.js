import { getApiBaseUrl } from './apiBaseUrl';
import { apiRequest } from './client';

// Test controls for GET /entries and POST /entries. Set this, save, then reopen a screen:
//   ''                    normal response
//   'delay=2000'          the response takes 2 seconds, so you can see your loading state
//   'error=1'             the server responds with an error, so you can see your error state
//   'delay=2000&error=1'  both
// Set it back to '' before you submit.
const TEST_PARAMS = '';
const query = TEST_PARAMS ? `?${TEST_PARAMS}` : '';

// Done for you. Fetches the signed-in user's gig records from the protected GET /entries.
// Resolves with the array of records.
export async function fetchEntries(token) {
  const { records } = await apiRequest(`/entries${query}`, { token });
  return records ?? [];
}

// Stage 5, step 1: send a new gig to the protected POST /entries, and resolve with the record
// the server created. The server's response looks like { message, record }, and `record` has
// the new `id` the server gave it.
//   - use apiRequest, like fetchEntries does, with method 'POST' and the gig as the body
//   - add `query` to the path, like fetchEntries does, so TEST_PARAMS works here too
export async function createEntry(token, gig) {
  try {
    const response = await apiRequest(`/entries${query}`, {
      method: 'POST',
      body: gig,
      token: token
    });
    return response.record;
  } catch (error) {
    console.error('Error creating entry:', error);
    throw error;
  }
}

// Assignment 2's request, for the public sample records. Gig List and Gig Metrics still use it
// until Stage 4. Nothing should use it once you're done.
export async function fetchSampleEntries() {
  const response = await fetch(`${getApiBaseUrl()}/sample-entries`);
  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(body.error ?? `Server returned ${response.status}`);
  }

  return body.records ?? [];
}
