# Movie Browsing App (Netflix-style UI)

A React single-page app where users sign up, sign in, and browse four rows of movies. Clicking a poster features that movie at the top with its trailer autoplaying. Movie data comes from the TMDB API.

**Live app:** https://netflixgpt-6a4f8.web.app

> Learning project. Not affiliated with Netflix. This product uses the TMDB API but is not endorsed or certified by TMDB.

## Features

- Sign-up, sign-in and sign-out with Firebase Authentication (email and password)
- Form validation for name, email and password, with inline error messages
- Automatic redirects: signed-out users go to the login page, signed-in users go to `/browse`
- Four movie rows: now playing, popular, top rated and upcoming
- Featured movie with title, overview and a muted, autoplaying YouTube trailer; its backdrop image is shown when there is no trailer
- Lists and trailers are kept in the store, so opening the page again downloads nothing
- If one row fails to load, the others still work
- User and movie state shared across components through Redux Toolkit

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, Tailwind CSS 4 |
| State | Redux Toolkit, React Redux |
| Routing | React Router 7 |
| Authentication and hosting | Firebase |
| Movie data | TMDB REST API |
| Build and tests | Vite, Vitest, React Testing Library |

## How it works

1. `Header.jsx` listens to Firebase's `onAuthStateChanged`, saves the user in the Redux store and handles the redirects.
2. `useMovieRows` loads the four lists at once and stores them in `moviesSlice`.
3. `MainContainer.jsx` shows the clicked movie, or the first one when nothing is clicked.
4. `useMovieTrailer` fetches that movie's videos, picks a trailer and stores it by movie id for `VideoBackground.jsx`.
5. `tmdb.js` makes the requests. Two components asking for the same thing at once share one request.

```
src/
├── Components/   Login, Header, Browse, MainContainer, VideoTitle, VideoBackground, ...
├── hooks/        useMovieRows, useMovieTrailer
└── utils/        Redux store and slices, Firebase setup, validation, constants
```

## Run it locally

You need a recent Node.js LTS version and a free [TMDB](https://www.themoviedb.org/settings/api) account.

```bash
git clone https://github.com/Riyaj-shaik/netflix-GPT.git
cd netflix-GPT
npm install
cp .env.example .env.local
```

Put your TMDB **API Read Access Token** in `.env.local`:

```
VITE_TMDB_TOKEN=your_token_here
```

Then start the app:

```bash
npm run dev
```

To use your own Firebase project, replace the config in `src/utils/firebase.js` and enable email/password sign-in in the Firebase console.

## Tests

```bash
npm test
npm run lint
```

## Known limitations

- `VITE_` variables are included in the built JavaScript, so the TMDB token is kept out of the repository but is still visible in the browser. A small backend proxy would hide it fully.

## Next steps

- Movie search
- Backend proxy for TMDB requests
