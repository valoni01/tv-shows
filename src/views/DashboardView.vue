<script setup>
import { ref, onMounted } from 'vue'
import { useShows } from '@/composables/useShows'
import GenreRow from '@/components/GenreRow.vue'
import SearchBar from '@/components/SearchBar.vue'
import ShowCard from '@/components/ShowCard.vue'
import Footer from '@/components/Footer.vue'

const {
  showsByGenre,
  loading,
  error,
  fetchShows,
  searchShows,
} = useShows()

const searchResults = ref(null)
const searchLoading = ref(false)
const searchError = ref(null)

async function onSearch(query) {
  searchLoading.value = true
  searchError.value = null
  try {
    searchResults.value = await searchShows(query)
  } catch (e) {
    if (e.name === 'AbortError') return
    searchError.value = e.message
  } finally {
    searchLoading.value = false
  }
}

function onClearSearch() {
  searchResults.value = null
  searchError.value = null
}

onMounted(() => {
  fetchShows()
})
</script>

<template>
  <div class="min-h-screen bg-gray-950 px-6 py-8">
    <!-- Header with search -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <h1 class="text-3xl font-bold text-white">TV Shows</h1>
      <SearchBar @search="onSearch" @clear="onClearSearch" />
    </div>

    <!-- Search results -->
    <div v-if="searchResults !== null">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-white">Search Results</h2>
        <button
          @click="onClearSearch"
          class="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          ← Back to all shows
        </button>
      </div>

      <div v-if="searchLoading" class="flex justify-center py-16">
        <div class="w-8 h-8 border-4 border-gray-600 border-t-white rounded-full animate-spin" />
      </div>

      <div v-else-if="searchError" class="text-center py-16">
        <p class="text-red-400">{{ searchError }}</p>
      </div>

      <div v-else-if="searchResults.length === 0" class="text-center py-16">
        <p class="text-gray-500 text-lg">No shows found</p>
      </div>

      <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <ShowCard v-for="show in searchResults" :key="show.id" :show="show" />
      </div>
    </div>

    <!-- Dashboard content -->
    <div v-else>
      <!-- Loading state -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-32 gap-4">
        <div class="w-10 h-10 border-4 border-gray-600 border-t-white rounded-full animate-spin" />
        <p class="text-gray-400 text-sm">Loading shows…</p>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="flex flex-col items-center justify-center py-32 gap-4">
        <p class="text-red-400 text-lg">{{ error }}</p>
        <button
          @click="fetchShows"
          class="px-4 py-2 bg-white text-gray-950 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Retry
        </button>
      </div>

      <!-- Genre rows -->
      <div v-else>
        <GenreRow
          v-for="{ genre, shows } in showsByGenre"
          :key="genre"
          :genre="genre"
          :shows="shows"
        />
      </div>
    </div>

    <!-- Footer -->
    <Footer />
  </div>
</template>
