# Movie Browsing App (Netflix-style UI)

A React single-page app where users sign up, sign in, and land on a browse page featuring a now-playing movie with its trailer autoplaying in the background. Movie data comes from the TMDB API.

**Live app:** https://netflixgpt-6a4f8.web.app

> Learning project. Not affiliated with Netflix. This product uses the TMDB API but is not endorsed or certified by TMDB.

## Features

- Sign-up, sign-in and sign-out with Firebase Authentication (email and password)
- Form validation for name, email and password, with inline error messages
- Automatic redirects: signed-out users go to the login page, signed-in users go to `/browse`
- Featured now-playing movie with title, overview and a muted, autoplaying YouTube trailer
- User and movie state shared across components through Redux Toolkit

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, Tailwind CSS 4 |
| State | Redux Toolkit, React Redux |
| Routing | React Router 7 |
| Authentication and hosting | Firebase |
| Movie data | TMDB REST API |
| Build tool | Vite |

## How it works

1. `Header.jsx` listens to Firebase's `onAuthStateChanged`, saves the user in the Redux store and handles the redirects.
2. `useNowPlayingMovies` fetches the now-playing list from TMDB and stores it in `moviesSlice`.
3. `MainContainer.jsx` picks the first movie from the list and shows its title and overview.
4. `useMovieTrailer` fetches that movie's videos, picks a trailer and stores it for `VideoBackground.jsx` to play.

```
src/
├── Components/   Login, Header, Browse, MainContainer, VideoTitle, VideoBackground, ...
├── hooks/        useNowPlayingMovies, useMovieTrailer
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

## Known limitations

- `VITE_` variables are included in the built JavaScript, so the TMDB token is kept out of the repository but is still visible in the browser. A small backend proxy would hide it fully.
- The browse page shows one featured movie. Movie rows are not built yet.

## Next steps

- Movie rows (popular, top rated, upcoming)
- Movie search
- Backend proxy for TMDB requests
