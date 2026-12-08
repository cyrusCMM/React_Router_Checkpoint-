# GOMYCODE Movie App — React Router Checkpoint

This project **extends the previous Movie App**. It retains the movie cards, title/rating filters and Add Movie form, and adds navigation to an individual description and embedded trailer page.

## Run in VS Code

```powershell
npm install
npm run dev
```

Visit the URL printed by Vite (usually http://localhost:5173).

## Requirements

- Each movie object in `src/movies.js` includes `id`, `title`, `description`, `posterURL`, `rating`, and **`trailerURL`**.
- Click any movie card to open `/movie/:id`.
- The details page displays the movie's description and an embedded YouTube trailer (when available).
- Click **Back to Home** to return to `/`.
- Existing Add Movie form and title/rating filters still work.
- Newly added movies can be opened too; enter any YouTube trailer link in the form or leave it blank.

## How routing works

1. `src/main.jsx` wraps `<App />` in `<BrowserRouter>`.
2. `src/App.jsx` defines `<Routes>` for `/` and `/movie/:id`.
3. `src/components/MovieCard.jsx` uses `<Link to={`/movie/${id}`}>` so each card opens its movie.
4. `src/components/MovieDetails.jsx` calls `useParams()` to read the `id`, finds the movie in the list and renders the description and iframe trailer.
5. `<Link to="/">` returns to the home page.

## Notes

- A third-party YouTube trailer may not play if embedding is disabled or access is restricted; this is controlled by YouTube or the rights holder.
- Posters and trailers need internet access.
- Newly added movies are stored in React state only and disappear on refresh.
- For deployment to static hosting, configure a fallback to `index.html` for client-side routes such as `/movie/1`.
- No `node_modules` folder is included in the ZIP. Install locally with `npm install`.

### Core React Router concept

```jsx
<Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
```

`:id` is a *dynamic route parameter*. For `/movie/3`, `useParams()` returns `id` as the string `"3"`.
