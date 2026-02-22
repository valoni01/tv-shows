<script setup>
import { onMounted } from 'vue'
import { useShows } from '@/composables/useShows'
import GenreRow from '@/components/GenreRow.vue'

const { showsByGenre, loading, error, fetchAllShows } = useShows()

onMounted(() => {
  fetchAllShows()
})
</script>

<template>
  <div class="min-h-screen bg-gray-950 px-6 py-8">
    <h1 class="text-3xl font-bold text-white mb-8">TV Shows</h1>

    <!-- Loading state -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-32 gap-4">
      <div class="w-10 h-10 border-4 border-gray-600 border-t-white rounded-full animate-spin" />
      <p class="text-gray-400 text-sm">Loading shows…</p>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="flex flex-col items-center justify-center py-32 gap-4">
      <p class="text-red-400 text-lg">{{ error }}</p>
      <button
        @click="fetchAllShows"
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
</template>
