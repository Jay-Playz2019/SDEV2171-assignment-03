# Assignment 3: Shared State and Protected Data

**Weight:** 20%
**Submission:** Via GitHub Classroom

This assignment moves your gigs onto the backend, under your own account. In Assignment 2, each screen fetched its own copy of the public sample records, and the Gig Entry form only kept a new gig in local state. Now, one shared store holds the signed-in user's gigs: it loads them once, every screen reads from it, and a new gig is saved to the backend and shows up on every screen straight away.

Signing in is already done for you, since we're only covering authentication in class this week. Extending it (creating accounts, staying signed in, and handling expired sessions) is optional, for [bonus marks](#bonus).

--

Clone your repo down, work through the [stages](#stages) in order, and simply push your work when you're done.

Make sure you're progressing in incremental commits. The stages/steps in the walkthrough below can help with this if it's not already natural to your working process.

**Don't forget to do the reflection questions at the end! They're worth a big chunk of the grade & don't require a ton of effort.**


---

## What's in This Repository

| Folder | What it is |
| --- | --- |
| `backend/` | The same local API as Assignment 2. Its [README](backend/README.md) documents every route. |
| `starter-app/` | The starter project for this assignment. See [Choose Your Project](#choose-your-project). |

The starter app contains comments in each area of code that pertain specifically to the stage-by-stage guide in this readme.


## What's Done for You

The starter app is a finished Assignment 2, with sign-in added. You don't need to change any of these files for the required stages, but read `context/AuthContext.js` and `api/client.js`: the rest of your work uses them, and the reflection asks about them.

| File | What it does |
| --- | --- |
| `context/AuthContext.js` | Shared sign-in state. `useAuth()` gives any screen the `token`, the `user`, `isSignedIn`, `signIn()` and `signOut()`. |
| `app/login.js` | The Sign In screen |
| `app/_layout.js` | Guards that only let signed-in users reach the Dashboard, Gig Entry, Gig List and Gig Metrics. Signed-out users only get Sign In. |
| `app/index.js` | The Dashboard now shows who's signed in, and has a Sign out button |
| `api/client.js` | `apiRequest()`, which every request goes through. It adds the token as an `Authorization: Bearer <token>` header, and throws the server's error message when a request fails. |
| `api/auth.js` | `login()`, which calls `POST /auth/login` |
| `api/gigs.js` | `fetchEntries(token)`, which fetches the signed-in user's records from the protected `GET /entries` |
| Everything from Assignment 2 | Gig List, Gig Metrics, Gig Entry, the components, `lib/metrics.js` and `lib/validation.js`, all finished |

The token only lives in memory, so reloading the app signs you out. Keeping the user signed in is one of the bonus tasks.


## Choose Your Project

**Option B (use the provided starter app, recommended):** `starter-app/` has everything above, ready to go. You're welcome to change any UI/theming, or bring over the look of your own Assignment 2.

--

**Option A (extending your own Assignment 2 app):** Copy these files from `starter-app/src/` into your project, keeping the same folders, and replace your `api/gigs.js` with the starter's:

| File | Why you need it |
| --- | --- |
| `api/client.js`, `api/auth.js`, `api/gigs.js` | Requests to the protected routes |
| `context/AuthContext.js`, `context/GigsContext.js` | The sign-in state, and the shared gig state you build in Stages 2 to 5 |
| `app/login.js`, `app/_layout.js` | The Sign In screen and the guards. If you changed your own `_layout.js`, copy across the `AuthProvider`, `RootNavigator` and `Stack.Protected` parts. |

Then add the "Signed in as" line and the Sign out button from the starter's `app/index.js` to your Dashboard.



## Setup and Run

Start the backend in one terminal:

```bash
cd backend
npm install
npm run dev
```

Run `npm install` again even if you did it for Assignment 2: the backend has a new dependency.

Two accounts are set up for you:

| Email | Password | Gigs |
| --- | --- | --- |
| `student1@example.com` | `Password123!` | the same 16 records as Assignment 2's sample data |
| `student2@example.com` | `Password123!` | none |

The backend now saves the gigs you create, in `backend/src/data/db.json`. That file is created the first time the server starts, and git ignores it. To put the data back the way it started, stop the server and run:

```bash
npm run reset-data
```

The backend terminal now prints a line for every request it receives, like `GET /entries 200`. Several checks below ask you to look at it.

Start the app in a second terminal (use your own project's folder for Option A):

```bash
cd starter-app
npm install
npx expo start
```

`api/apiBaseUrl.js` already handles the Android emulator, the iOS simulator and the web.

If using a physical phone, put your computer's LAN IP address in `PHYSICAL_DEVICE_BASE_URL` in that file. On the Android emulator, `localhost` means the emulator itself, not your computer, which is why the file uses `10.0.2.2` there.

---

## General Requirements

When you're done:

| Screen | What it should do |
| --- | --- |
| Dashboard | Shows how many gigs the signed-in user has, and their total earnings, from the shared gig state |
| Gig List | Lists the signed-in user's gigs from the shared gig state, with loading, error (with a way to try again) and empty states |
| Gig Metrics | Shows the same metrics as Assignment 2, calculated from the shared gig state |
| Gig Entry | Sends a valid gig to the backend. When it's saved, it appears on the Dashboard, Gig List and Gig Metrics without the list being fetched again. If saving fails, the form shows why and keeps what the user typed. |

The gigs are fetched once, when the user signs in, and every screen reads that one copy.

Here's the finished app saving a gig. The new gig shows up on the Dashboard and at the end of Gig List straight away, without the list being fetched again:

<img src=".images/save-gig.gif" width="300" alt="Saving a gig on Gig Entry, then the Dashboard showing 17 gigs and $662.50, and the new gig at the end of Gig List">

The screenshots in this README are from the web version of the finished starter app, at phone size. Yours will look a little different on a phone, or if you've changed the styling.

**Rules:**
- No `backend/` code should be changed.
- Only use the protected `GET /entries` and `POST /entries` for gig data. Nothing should use `/sample-entries` when you're done.
- Share the gigs with a React context, the way we did in lessons 15 to 17. No third-party state libraries.
- Editing and deleting gigs, and hardware features, aren't part of this assignment's scope.


---

## Stages

Work through the stages in order, and commit after each step. Each stage lists the lessons it builds on, if you need to look back.

### Stage 1: Set Up

1. Start the backend (see [Setup and Run](#setup-and-run)).
2. Choose your project (see [Choose Your Project](#choose-your-project)) and start the app.
3. Sign in as `student1@example.com`.

**Check:**
- The app opens on Sign In. A wrong password shows `Invalid email or password`.
- After signing in, the Dashboard says "Signed in as Student One".
- Gig List and Gig Metrics still work exactly as they did in Assignment 2, from the sample records. They're replaced in Stage 4.
- Sign out returns to Sign In.

<img src=".images/sign-in.gif" width="300" alt="Signing in with a wrong password shows Invalid email or password, then the right password opens the Dashboard">

The Dashboard in this animation already shows the summary you add in Stages 2 and 3.

### Stage 2: Connect the Shared Gig State

Builds on lesson 15 (sharing state with context).

`context/GigsContext.js` already has a `GigsProvider` with a hard-coded contract (an empty list, and functions that do nothing), and a `useGigs()` hook. In this stage you connect it to the app before it does anything real, so you can see it working with the hard-coded values first.

1. In `app/_layout.js`, wrap the `Stack` in `<GigsProvider>`. It goes inside `RootNavigator`, because it needs the token from `useAuth()`, and only components inside `AuthProvider` can call that.
2. On the Dashboard, call `useGigs()` and show a summary in a row of two `StatCard`s (`styles.summaryRow` is ready for it):
   - **Gigs:** `countGigs(records)`
   - **Total earnings:** `totalEarnings(records)`, formatted as dollars like on Gig Metrics
   - While `isLoading` is `true`, show `...` as each card's value

**Check:** the Dashboard shows `Gigs 0` and `Total earnings $0.00`. That's correct for now: the provider's hard-coded contract says there are no records.

### Stage 3: Load Your Gigs

Builds on lessons 13 (loading and error states), 15 (context) and 17 (sending the token).

All of this stage is in `context/GigsContext.js`.

1. Replace the hard-coded `records`, `isLoading` and `errorMessage` with state. `isLoading` starts as `true`.
2. Write `loadRecords`. It works like Assignment 2's `loadRecords`, but calls `fetchEntries(token)`, with the token from `useAuth()`.
3. Call `loadRecords` in a `useEffect` that runs whenever the token changes, so a different user signing in gets their own gigs. When the token is `null` (nobody signed in), don't send a request.

**Check:**
- After signing in as `student1@example.com`, the Dashboard shows `Gigs 16` and `Total earnings $622.50`.

  <img src=".images/dashboard.png" width="260" alt="The Dashboard showing Gigs 16 and Total earnings $622.50">

- The backend terminal shows one `GET /entries 200` for the sign-in.
- Sign out, and sign in as `student2@example.com`: `Gigs 0` and `$0.00`, and another `GET /entries 200`.
- Set `TEST_PARAMS` in `api/gigs.js` to `'delay=2000'`, save, and sign in again: the cards show `...` for 2 seconds. Set it back to `''`.

### Stage 4: Read the Shared Gigs on Gig List and Gig Metrics

Builds on lesson 15 (sharing state with context).

Both screens still fetch their own copy of the sample records. In each one:

1. Delete the `records`, `isLoading` and `errorMessage` state, the `loadRecords` function, the `useEffect`, and the `fetchSampleEntries` import.
2. Get the same four names from `useGigs()` instead: `records`, `isLoading`, `errorMessage` and `loadRecords`.

Nothing in the rendering changes: it already uses those four names, and the error card's **Try again** button now calls the shared `loadRecords`.

**Check:**
- Signed in as `student1@example.com`, the screens show the same 16 records and metrics as Assignment 2:

  | Metric | Screen shows |
  | --- | --- |
  | Gigs | 16 |
  | Total earnings | $622.50 |
  | Average rating | 4.1 / 5 |
  | Most common category | Food Delivery |
  | Highest-value gig | $85.00, Logo concept sketches |

  <img src=".images/gig-list.png" width="260" alt="Gig List showing the first six of the 16 gigs"> <img src=".images/gig-metrics.png" width="260" alt="Gig Metrics showing 16 gigs, $622.50, 4.1 out of 5, Food Delivery, and $85.00">

- Opening Gig List and Gig Metrics sends no requests: the backend terminal only shows the `GET /entries` from signing in.
- Signed in as `student2@example.com`, Gig List shows the empty card.
- Set `TEST_PARAMS` to `'error=1'`, save, and sign in again: Gig List shows the error card with the server's message. Set `TEST_PARAMS` back to `''` and save. If the app reloads and signs you out, sign in again; otherwise press **Try again**. The records load.

  <img src=".images/gig-list-empty.png" width="260" alt="Gig List for student2 showing No gigs yet"> <img src=".images/gig-list-error.png" width="260" alt="Gig List showing Couldn't load gigs, the server's message, and a Try again button">

Don't forget to reset `TEST_PARAMS` back to `''` when you're done!

### Stage 5: Create Gigs on the Backend

Builds on lessons 12 (fetching), 16 (forms and saved state) and 17 (sending the token).

1. In `api/gigs.js`, write `createEntry(token, gig)`. It sends the gig to `POST /entries` with `apiRequest`, and resolves with the `record` from the server's response, which has the new `id` the server gave it. Look at `fetchEntries` and `api/auth.js` for how `apiRequest` takes a method, a body and a token.
2. In `context/GigsContext.js`, write `addGig(gig)`:
   - call `createEntry(token, gig)`
   - add the record it returns to `records`. Use the function form of the setter, `setRecords((current) => ...)`, so you're adding to the latest list.
   - return the record, so the form can show it
   - don't call `loadRecords`: the whole point is that the other screens update without fetching the list again
   - if `createEntry` throws, let the error reach whoever called `addGig`
3. In `app/gig-entry.js`, change `handleSubmit` so that, once `validateGig` finds no errors, it sends the gig with `addGig()` from `useGigs()`, with `value` and `rating` as numbers:
   - while it's waiting, disable the **Save gig** button and change its label to `Saving...` (`styles.buttonDisabled` is ready for this)
   - when it works, show the confirmation using the record `addGig` returned, and reset the form like before
   - when it fails, show the error's message (`styles.errorBox` and `styles.errorText` are ready), and keep what the user typed so they can try again

**Check:**
- Save a gig: `Evening tutoring session`, Tutoring, `40`, rating 5. The confirmation shows it, and the form resets.
- The backend terminal shows one `POST /entries 201`, and no `GET /entries`.
- The Dashboard shows `Gigs 17` and `Total earnings $662.50`. Gig List has the new gig at the end. Gig Metrics shows 17 gigs and $662.50. The animation in [General Requirements](#general-requirements) shows this flow.
- Sign out and sign back in: the gig is still there, because it's saved on the backend.
- Set `TEST_PARAMS` to `'error=1'` and save a gig: the error message shows, and the fields keep their values. Set it back to `''`.

  <img src=".images/save-error.png" width="260" alt="Gig Entry with the fields still filled in, and the message Couldn't save the gig: The server failed on purpose">

- To start again from 16 gigs, stop the backend, run `npm run reset-data`, and start it again.

### Stage 6: Reflection

Answer the questions in [Reflection](#reflection) at the end of this README.

---

## Bonus

Optional, for up to **3 bonus marks**, one per task. Bonus marks can make up for marks lost elsewhere, but your total can't go above 20.

These build on lesson 17 (authentication) and lesson 18 (secure storage). Do them after the required stages, and commit each one on its own.

### Create an Account (1 mark)

Add a **Create an account** button to Sign In that opens a Create Account screen with name, email and password fields.

- Add a `register()` function to `api/auth.js` that calls `POST /auth/register`. It returns the same `{ token, user }` as `login()`.
- Add a `register()` function to `AuthContext`, next to `signIn()`, that stores the session the same way.
- The new screen needs the same guard as Sign In in `_layout.js`.

**Check:** a password under 8 characters, or an email that's already registered, shows the server's message. A valid new account goes straight to the Dashboard with `Gigs 0`.

<img src=".images/bonus-create-account.png" width="260" alt="The Create Account screen showing An account with that email already exists">

### Handle an Expired Session (1 mark)

When a token expires, every request fails with `401`, and the user is stuck on screens that can only show errors.

- When `loadRecords` or `addGig` gets an error with `error.status === 401`, sign the user out, which sends them to Sign In.
- Other errors, like `TEST_PARAMS = 'error=1'`, should still show as before.

**Check:** in `backend/`, copy `.env.example` to `.env`, set `JWT_EXPIRES_IN=30s`, and restart the backend. Sign in, wait 30 seconds, and save a gig: you're back on Sign In. Delete `.env` when you're done.

### Stay Signed In (1 mark)

Reloading the app signs the user out, because the token only lives in memory.

- Install `expo-secure-store` with `npx expo install expo-secure-store`. It doesn't work in the browser, so test this one on an emulator or a phone.
- Save the token when the user signs in, and delete it when they sign out.
- When the app starts, read the saved token. If there is one, check it with `GET /auth/me`, which returns the token's user, or a `401` if the token is no longer valid. Use the user it returns, or forget the token if it fails.
- While that check runs, show a loading screen, so the user doesn't see Sign In flash before the Dashboard.

**Check:** sign in, then reload the app (press `r` in the Expo terminal): the Dashboard opens, still signed in. Sign out and reload: Sign In opens.

---

## Evaluation

> Submissions must build and run in order to be graded. A submission that does not build or run may receive a grade of zero.

Evaluation is based mainly on how the app behaves when it runs. Commit regularly as you go so your history shows your progress, document any external resources you use, and be prepared to explain your code.

| Category | Marks | What's assessed |
| --- | ---: | --- |
| Loading the shared gigs | 5 | The provider wraps the app, and loads the signed-in user's gigs with their token when they sign in, with loading and error state and a working retry |
| Screens using the shared gigs | 4 | The Dashboard summary, Gig List and Gig Metrics all read the shared gigs, with no fetching of their own and no `/sample-entries` |
| Creating gigs | 6 | `POST /entries` with the token; the new gig appears on every screen without a re-fetch; saving and error states on the form |
| Code organization | 1 | Requests, shared state and screens are in their own files |
| Reflection | 4 | Clear answers that refer to your own code |
| Bonus | up to 3 | See [Bonus](#bonus). Can't take the total above 20. |

**Total: 20 marks**

### Detailed Rubric

**Loading the Shared Gigs (5 marks)**

| Level | Description |
| --- | --- |
| Excellent (5) | The signed-in user's gigs load once when they sign in, and again when a different user signs in. No request is sent without a token. Loading and error state work, and Try again reloads the gigs. |
| Good (4) | Works, with one minor issue, such as a missing loading state, or a request sent before sign-in. |
| Satisfactory (3) | The gigs load into shared state, but they don't reload for a different user, or the error state doesn't work. |
| Needs Work (2) | The provider exists, but the gigs are loaded somewhere else, or only some of the time. |
| Poor / Incomplete (0-1) | No shared gig state, or the gigs aren't loaded from `GET /entries`. |

**Screens Using the Shared Gigs (4 marks)**

| Level | Description |
| --- | --- |
| Excellent (4) | The Dashboard summary, Gig List and Gig Metrics all read from `useGigs()`. No screen fetches gigs itself, nothing uses `/sample-entries`, and the metrics are correct. |
| Good (3) | One screen still has a minor issue, such as a wrong summary value or a leftover per-screen fetch. |
| Satisfactory (2) | Two of the three screens read the shared gigs. |
| Needs Work (1) | Only one screen reads the shared gigs. |
| Poor / Incomplete (0) | No screen reads the shared gigs. |

**Creating Gigs (6 marks)**

| Level | Description |
| --- | --- |
| Excellent (6) | A valid gig is sent to `POST /entries` with the token. The returned record is added to the shared gigs without a re-fetch, and appears on the Dashboard, Gig List and Gig Metrics. The button is disabled while saving, a failed save shows its message and keeps the form, and a successful one shows the confirmation and resets the form. |
| Good (5) | Works, with one minor issue in the saving or error states. |
| Satisfactory (3-4) | Gigs are saved to the backend, but the other screens only update after a re-fetch, or a failed save isn't handled. |
| Needs Work (1-2) | `createEntry` is written, but saving doesn't work reliably, or new gigs never appear on the other screens. |
| Poor / Incomplete (0) | Gigs aren't sent to the backend. |

**Code Organization (1 mark)**

| Level | Description |
| --- | --- |
| Excellent (1) | Requests are in `api/`, shared state in `context/`, and screens only call those. |
| Satisfactory (0.5) | Works, but requests or state logic are mixed into screens. |
| Poor / Incomplete (0) | Hard to follow, for example everything in one file. |

**Reflection (4 marks)**

| Level | Description |
| --- | --- |
| Excellent (4) | Answers every question clearly, and refers to specific files, functions or commits. |
| Good (3) | Answers every question, with some specific references. |
| Satisfactory (2) | Answers every question, but stays general. |
| Needs Work (1) | Missing an answer, or shows limited understanding. |
| Poor / Incomplete (0) | Missing. |

---

## Before You Submit

- The app runs without errors.
- Nothing uses `fetchSampleEntries` or `/sample-entries`.
- `TEST_PARAMS` in `api/gigs.js` is back to `''`.
- If you did the expired-session bonus, `backend/.env` is deleted.
- Your commits show your progress through the stages.
- The reflection below is complete.

## Reflection

Answer each question in 2 to 4 sentences, referring to your own code. Honest answers about problems, mistakes or confusion won't lower your mark.

1. Walk through what happens from the moment a user signs in until their gigs appear on Gig List. Name the provider, the function and the state involved, and say where the token comes from and how it gets into the request.
2. When you save a new gig, how does it end up on the Dashboard, Gig List and Gig Metrics without the list being fetched again? Point to the line that makes it happen.
3. In Assignment 2, Gig List and Gig Metrics each fetched their own copy of the gigs. What problem would that cause now that users can create gigs, and how does the shared state avoid it?
4. Describe one problem you ran into (a bug, a request that failed, a screen that didn't update). What did you see, what caused it, and how did you fix it? Include the hash of the commit with the fix.

***ENTER YOUR RESPONSE TO THE REFLECTION PROMPT HERE***

1. When a user signs in, it sends a GET request to the backend to fetch the user's gigs. The `GigsProvider` manages the shared state of gigs, and it uses `loadRecords` to fetch the gigs. The `isLoading` state is set to true while the request is in progrses, and after it's successful, `records` state is updated with the fetched gigs. The token comes from `AuthContext`, accessed via `useAuth()`, and is passed to `fetchEntries()` in the auth request.

2. When a new gig is saved, `addGig()` sends a POST request to the backend to create the gig. Once the backend has created the gig, it is automatically appended to the current list of records. This is done in `GigsContext.js`, line 55.  

3. It would cause inconsistency and potentially outdated and mismatched data, as they don't point to the same singular source of truth. The shared state avoids this by giving both a list to look at. 

4. A problem I ran into was getting errors to display on the gig creation page. Honestly, it was a really simple fix, I forgot to throw the error in `CreateEntry()`, but I spent a slightly embarrassing amount of time looking through the code, trying to get the card to display the server error. Lo and behold, 2 words fixed it, "throw error;". I did this between commits, but the closest relevant commit is hash `0d830a3932e9735e7a65b08683c4979fe186ac9c`. 