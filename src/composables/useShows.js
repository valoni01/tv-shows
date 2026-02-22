import { shallowRef, computed } from 'vue'

const API_BASE = 'https://api.tvmaze.com'

const allShows = shallowRef([])
const loading = shallowRef(false)
const error = shallowRef(null)

export function useShows() {
  /**
   * Fetch all shows from the API.
   * GET /shows?page=0
   */
  async function fetchShows() {
    if (allShows.value.length > 0) return

    loading.value = true
    error.value = null

    try {
      const res = await fetch(`${API_BASE}/shows?page=0`)
      if (!res.ok) throw new Error(`API error: ${res.status}`)

      allShows.value = await res.json()
    } catch (e) {
      error.value = e.message || 'Failed to fetch shows'
    } finally {
      loading.value = false
    }
  }

  /**
   * Shows grouped by genre, each group sorted by rating (highest first).
   * A show with multiple genres appears in each genre's group.
   * Genres are sorted alphabetically.
   */
  const showsByGenre = computed(() => {
    const grouped = {}

    for (const show of allShows.value) {
      for (const genre of show.genres) {
        if (!grouped[genre]) grouped[genre] = []
        grouped[genre].push(show)
      }
    }

    for (const genre in grouped) {
      grouped[genre].sort(
        (a, b) => (b.rating?.average ?? 0) - (a.rating?.average ?? 0)
      )
    }

    return Object.keys(grouped)
      .sort()
      .map((genre) => ({ genre, shows: grouped[genre] }))
  })

  /**
   * Fetch full details for a single show, with cast embedded.
   * GET /shows/:id?embed=cast
   */
  async function fetchShowDetail(id) {
    const res = await fetch(`${API_BASE}/shows/${id}?embed=cast`)
    if (!res.ok) throw new Error(`Show not found (${res.status})`)
    return res.json()
  }

  /**
   * Search shows by name with caching and request abort.
   * GET /search/shows?q=:query
   * Returns array of show objects.
   */
  const searchCache = new Map()
  let searchController = null

  async function searchShows(query) {
    if (!query || !query.trim()) return []

    const trimmed = query.trim().toLowerCase()

    if (searchCache.has(trimmed)) {
      return searchCache.get(trimmed)
    }

    // Abort any in-flight search request
    if (searchController) {
      searchController.abort()
    }
    searchController = new AbortController()

    const res = await fetch(
      `${API_BASE}/search/shows?q=${encodeURIComponent(trimmed)}`,
      { signal: searchController.signal }
    )
    if (!res.ok) throw new Error(`Search failed (${res.status})`)

    const results = await res.json()
    const shows = results.map((result) => result.show)

    searchCache.set(trimmed, shows)
    return shows
  }

  return {
    allShows,
    showsByGenre,
    loading,
    error,
    fetchShows,
    fetchShowDetail,
    searchShows,
  }
}
