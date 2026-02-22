<script setup>
defineProps({
  show: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <router-link
    :to="`/shows/${show.id}`"
    class="group relative flex-shrink-0 w-44 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
  >
    <img
      v-if="show.image?.medium"
      :src="show.image.medium"
      :alt="show.name"
      class="w-full h-64 object-cover"
    />
    <div
      v-else
      class="w-full h-64 bg-gray-700 flex items-center justify-center text-gray-400 text-sm text-center px-2"
    >
      {{ show.name }}
    </div>

    <!-- Rating badge -->
    <span
      v-if="show.rating?.average"
      class="absolute top-2 right-2 px-2 py-0.5 rounded-md text-xs font-bold text-white"
      :class="{
        'bg-green-600': show.rating.average >= 8,
        'bg-yellow-500': show.rating.average >= 6 && show.rating.average < 8,
        'bg-red-500': show.rating.average < 6,
      }"
    >
      ★ {{ show.rating.average }}
    </span>

    <!-- Title overlay -->
    <div
      class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent px-3 py-3"
    >
      <p class="text-white text-sm font-semibold leading-tight truncate">
        {{ show.name }}
      </p>
    </div>
  </router-link>
</template>
