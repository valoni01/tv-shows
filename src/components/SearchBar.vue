<script setup>
import { ref, watch } from 'vue'

const emit = defineEmits(['search', 'clear'])

const query = ref('')
let debounceTimer = null

watch(query, (value) => {
  clearTimeout(debounceTimer)

  if (!value.trim()) {
    emit('clear')
    return
  }

  debounceTimer = setTimeout(() => {
    emit('search', value.trim())
  }, 300)
})

function clear() {
  query.value = ''
}
</script>

<template>
  <div class="relative w-full max-w-md">
    <input
      v-model="query"
      type="text"
      placeholder="Search TV shows…"
      class="w-full px-4 py-2.5 pl-10 bg-gray-800 text-white placeholder-gray-500 rounded-lg border border-gray-700 focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-colors"
    />
    <!-- Search icon -->
    <svg
      class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
    <!-- Clear button -->
    <button
      v-if="query"
      @click="clear"
      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors cursor-pointer"
      aria-label="Clear search"
    >
      ✕
    </button>
  </div>
</template>
