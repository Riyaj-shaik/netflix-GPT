// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import moviesReducer from "./utils/moviesSlice";
import useMovieRows from "./hooks/useMovieRows";
import MainContainer from "./Components/MainContainer";
import SecondaryContainer from "./Components/SecondaryContainer";
import { pickTrailer } from "./utils/tmdb";
import { checkValidData, checkValidUser } from "./utils/validate";

const ids = { now_playing: 1, popular: 2, top_rated: 3, upcoming: 4 };
let requests, broken, videos;

beforeEach(() => {
  requests = [];
  broken = null;
  videos = [{ site: "YouTube", type: "Trailer", key: "abc" }];
  window.scrollTo = vi.fn();
  vi.stubGlobal("fetch", async (url) => {
    const path = url.split("/movie/")[1];
    requests.push(path);
    const id = ids[path];
    const results = id
      ? [{ id, title: `Movie ${id}`, overview: `About ${id}`, poster_path: "/p.jpg", backdrop_path: "/b.jpg" }]
      : videos;
    return { ok: path !== broken, status: 500, json: async () => ({ results }) };
  });
});
afterEach(cleanup);

const Page = () => {
  useMovieRows();
  return (
    <>
      <MainContainer />
      <SecondaryContainer />
    </>
  );
};

const open = (store = configureStore({ reducer: { movies: moviesReducer } })) => {
  const page = render(<Provider store={store}><Page /></Provider>);
  return { store, ...page };
};

test("shows four rows and the first movie with its trailer", async () => {
  open();
  for (const id of [1, 2, 3, 4]) await screen.findByAltText(`Movie ${id}`);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Movie 1");
  expect((await screen.findByTitle("Movie 1 trailer")).src).toContain("/abc?");
});

test("clicking a poster features that movie", async () => {
  open();
  fireEvent.click(await screen.findByAltText("Movie 3"));
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Movie 3");
  await screen.findByTitle("Movie 3 trailer");
});

test("opening the page again downloads nothing", async () => {
  const { store, unmount } = open();
  await screen.findByAltText("Movie 4");
  await screen.findByTitle("Movie 1 trailer");
  const first = requests.length;
  unmount();
  open(store);
  await screen.findByAltText("Movie 4");
  expect([first, requests.length]).toEqual([5, 5]);
});

test("one failed row does not stop the others", async () => {
  broken = "now_playing";
  open();
  await screen.findByText("Could not load these movies.");
  await waitFor(() => expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Movie 2"));
});

test("a movie without videos shows no player", async () => {
  videos = [];
  const { store } = open();
  await waitFor(() => expect(store.getState().movies.trailers).toEqual({ 1: null }));
  expect(document.querySelector("iframe")).toBeNull();
});

test("prefers a YouTube trailer over other videos", () => {
  const clip = { site: "YouTube", type: "Clip" };
  const trailer = { site: "YouTube", type: "Trailer" };
  expect(pickTrailer([{ site: "Vimeo", type: "Trailer" }, clip, trailer])).toBe(trailer);
  expect(pickTrailer([clip])).toBe(clip);
});

test("validates names, emails and passwords", () => {
  for (const name of ["Riyaj Shaik", "O'Neil", "José"]) expect(checkValidUser(name)).toBe("");
  for (const name of ["", "  ", "R2D2"]) expect(checkValidUser(name)).toBe("Invalid name");
  expect(checkValidData("a@b.com", "Secret@123")).toBe("");
  expect(checkValidData("a@b", "Secret@123")).toBe("Invalid email");
  expect(checkValidData("a@b.com", "secret")).toBe("Invalid password");
});
