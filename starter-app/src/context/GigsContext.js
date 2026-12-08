import { createContext, useContext, useEffect, useState } from 'react';
import { createEntry, fetchEntries } from '../api/gigs';
import { useAuth } from './AuthContext';

// Shared gig records for every signed-in screen. See README.md, Stages 2 to 5.
//
// The contract below is what every screen will use. It's hard-coded for now: the screens can
// already call useGigs(), and get an empty list back.
//   records       the signed-in user's gig records
//   isLoading     true while the records are being fetched
//   errorMessage  the error from the last fetch, or ''
//   loadRecords   loadRecords(): fetches the records again (the error card's Try again button)
//   addGig        addGig(gig): sends a new gig to the backend, then adds it to `records` (Stage 5)

const GigsContext = createContext(null);

export function GigsProvider({ children }) {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const { token } = useAuth()

  // Stage 3, step 2: write loadRecords. It works like Assignment 2's loadRecords, but it calls
  // fetchEntries(token), with the token from useAuth().
  async function loadRecords() {
    // Initialize
    setIsLoading(true)
    setErrorMessage('')

    try {
      const records = await fetchEntries(token)
      setRecords(records)
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  // Stage 3, step 3: load the records when the provider has a token, and again whenever the
  // token changes (another user signs in). Don't send a request when the token is null.
  useEffect(() => {
    setRecords([]);
    if (token) {
      loadRecords();
    }
  }, [token]);

  // Stage 5, step 2: write addGig. It sends the gig with createEntry(token, gig), then adds the
  // record the server returns to `records`, without fetching the whole list again.
  async function addGig(gig) {
    try {
      const newEntry = await createEntry(token, gig)
      setRecords((current) => [...current, newEntry])
      return newEntry
    } catch (error) {
      setErrorMessage(error.message)
      throw error
    }
  }

  const value = { records, isLoading, errorMessage, loadRecords, addGig };

  return <GigsContext value={value}>{children}</GigsContext>;
}

// Done for you. Call this in any screen to read the shared gig records.
export function useGigs() {
  const context = useContext(GigsContext);

  if (!context) {
    throw new Error('useGigs must be used inside GigsProvider');
  }

  return context;
}
