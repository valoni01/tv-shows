<script setup>
import { ref } from 'vue'
import ShowCard from './ShowCard.vue'

defineProps({
  genre: {
    type: String,
    required: true,
  },
  shows: {
    type: Array,
    required: true,
  },
})

const scrollContainer = ref(null)

function scroll(direction) {
  if (!scrollContainer.value) return
  const amount = scrollContainer.value.clientWidth * 0.75
  scrollContainer.value.scrollBy({
    left: direction === 'left' ? -amount : amount,
    behavior: 'smooth',
  })
}
</script>

<template>
  <section class="mb-10">
    <h2 class="text-xl font-bold text-white mb-4 px-1">{{ genre }}</h2>

    <div class="relative group/row">
      <!-- Left arrow -->
      <button
        @click="scroll('left')"
        class="absolute left-0 top-0 bottom-0 z-10 w-10 bg-black/50 text-white opacity-0 group-hover/row:opacity-100 transition-opacity flex items-center justify-center rounded-r-lg hover:bg-black/70 cursor-pointer"
        aria-label="Scroll left"
      >
        ‹
      </button>

      <!-- Scrollable row -->
      <div
        ref="scrollContainer"
        class="flex gap-4 overflow-x-auto scroll-smooth pb-2 scrollbar-hide"
      >
        <ShowCard v-for="show in shows" :key="show.id" :show="show" />
      </div>

      <!-- Right arrow -->
      <button
        @click="scroll('right')"
        class="absolute right-0 top-0 bottom-0 z-10 w-10 bg-black/50 text-white opacity-0 group-hover/row:opacity-100 transition-opacity flex items-center justify-center rounded-l-lg hover:bg-black/70 cursor-pointer"
        aria-label="Scroll right"
      >
        ›
      </button>
    </div>
  </section>
</template>
