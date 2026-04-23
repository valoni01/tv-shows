import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useShows } from '../useShows'

const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

describe('useShows', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Reset shared module-level state
    const { allShows } = useShows()
    allShows.value = []
  })

  it('fetchShows populates allShows with API response data', async () => {
    const mockShows = [
      { id: 1, name: 'Show A', genres: ['Drama'], rating: { average: 8 } },
      { id: 2, name: 'Show B', genres: ['Comedy'], rating: { average: 7 } },
    ]
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockShows),
    })

    const { allShows, fetchShows } = useShows()
    await fetchShows()

    expect(allShows.value).toEqual(mockShows)
    expect(mockFetch).toHaveBeenCalledWith('https://api.tvmaze.com/shows?page=0')
  })

  it('sorts shows within each genre by rating descending', () => {
    const { allShows, showsByGenre } = useShows()
    allShows.value = [
      { id: 1, name: 'Low Rated', genres: ['Drama'], rating: { average: 5 } },
      { id: 2, name: 'High Rated', genres: ['Drama'], rating: { average: 9 } },
      { id: 3, name: 'Mid Rated', genres: ['Drama'], rating: { average: 7 } },
    ]

    const drama = showsByGenre.value.find((g) => g.genre === 'Drama')
    expect(drama.shows.map((s) => s.name)).toEqual(['High Rated', 'Mid Rated', 'Low Rated'])
  })

  it('searchShows caches results — second call does not fetch again', async () => {
    const mockResults = [
      { score: 1, show: { id: 1, name: 'Breaking Bad' } },
    ]
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResults),
    })

    const { searchShows } = useShows()

    const first = await searchShows('breaking bad')
    const second = await searchShows('breaking bad')

    expect(first).toEqual([{ id: 1, name: 'Breaking Bad' }])
    expect(second).toEqual(first)

    // Only one fetch call should have been made for the search endpoint
    const searchCalls = mockFetch.mock.calls.filter((c) =>
      c[0].includes('search/shows')
    )
    expect(searchCalls).toHaveLength(1)
  })

  it('fetchShowDetail throws on non-OK response', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
    })

    const { fetchShowDetail } = useShows()

    await expect(fetchShowDetail(999)).rejects.toThrow('Show not found (404)')
  })

  // Edge Case Tests
  it('handles empty data set gracefully', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve([]),
    })

    const { allShows, fetchShows } = useShows()
    await fetchShows()

    expect(allShows.value).toEqual([])
  })

  it('handles malformed data gracefully', async () => {
    const malformedData = [
      { id: 1, name: null, genres: null, rating: null },
    ]
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(malformedData),
    })

    const { allShows, fetchShows } = useShows()
    await fetchShows()

    expect(allShows.value).toEqual(malformedData)
  })
})
