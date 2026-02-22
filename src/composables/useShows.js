import { shallowRef, computed } from 'vue'

const API_BASE = 'https://api.tvmaze.com'

const allShows = shallowRef([])
const loading = shallowRef(false)
const error = shallowRef(null)

export function useShows() {
  /**
   * Fetch shows from multiple pages of GET /shows?page=:num
   * Each page returns 250 shows. We fetch pages 0–2 (~750 shows)
   * for a good spread of genres and ratings.
   */
  async function fetchAllShows() {
    if (allShows.value.length > 0) return

    loading.value = true
    error.value = null

    try {
      const pages = [0, 1, 2]
      const responses = await Promise.all(
        pages.map((page) => fetch(`${API_BASE}/shows?page=${page}`))
      )

      for (const res of responses) {
        if (!res.ok) throw new Error(`API error: ${res.status}`)
      }

      const data = await Promise.all(responses.map((res) => res.json()))
      allShows.value = data.flat()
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

  return {
    allShows,
    showsByGenre,
    loading,
    error,
    fetchAllShows,
    fetchShowDetail,
  }
}
