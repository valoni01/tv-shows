# abn


## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Node version

```
v20.19.4
```

### Implementation

1. Dashboard with Shows by Genre
Fetches all shows from the TVMaze API (/shows?page=0)
Groups shows by genre (a show with multiple genres appears in each)
Sorts shows within each genre by rating (highest first)
Genres displayed alphabetically in horizontal scrollable rows

2. Show Detail Page
Navigates to /shows/:id when clicking a show card
Fetches show details with embedded cast (/shows/:id?embed=cast)
Displays: poster, name, year, status, runtime, network, rating, genres, summary, schedule, language, official site link
Displays cast section with photos, actor names, and character names

3. Search
Search bar with debounced input (300ms) to avoid excessive API calls
Searches via /search/shows?q=:query
Caching — repeated searches for the same query return cached results without hitting the API again
AbortController — cancels in-flight search requests when the user types something new, preventing race conditions
Clear button + "Back to all shows" to return to the dashboard

4. Unit Tests (Vitest)
fetchShows populates allShows with API data
showsByGenre sorts shows by rating descending within each genre
searchShows caches results — second call doesn't fetch again
fetchShowDetail throws a clear error on non-OK response