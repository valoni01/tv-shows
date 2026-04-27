<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShows } from '@/composables/useShows'
import Footer from '@/components/Footer.vue'

const route = useRoute()
const router = useRouter()
const { fetchShowDetail } = useShows()

const show = ref(null)
const loading = ref(true)
const error = ref(null)

watchEffect(async () => {
  loading.value = true
  error.value = null
  try {
    show.value = await fetchShowDetail(route.params.id)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-950 text-white">
    <!-- Loading -->
    <div v-if="loading" class="flex items-center justify-center py-32">
      <div class="w-10 h-10 border-4 border-gray-600 border-t-white rounded-full animate-spin" />
    </div>

    <!-- Error -->
    <div v-else-if="error" class="flex flex-col items-center justify-center py-32 gap-4">
      <p class="text-red-400 text-lg">{{ error }}</p>
      <button
        @click="router.push('/')"
        class="px-4 py-2 bg-white text-gray-950 rounded-lg font-medium hover:bg-gray-200 transition-colors"
      >
        Back to Dashboard
      </button>
    </div>

    <!-- Show detail -->
    <div v-else-if="show">
      <!-- Hero section with backdrop -->
      <div class="relative">
        <div class="absolute inset-0 bg-gradient-to-b from-gray-950/60 via-gray-950/80 to-gray-950" />
        <div
          v-if="show.image?.original"
          class="w-full h-80 bg-cover bg-center blur-sm opacity-40"
          :style="{ backgroundImage: `url(${show.image.original})` }"
        />
        <div v-else class="w-full h-80 bg-gray-900" />
      </div>

      <div class="relative -mt-60 px-6 pb-12 max-w-5xl mx-auto">
        <!-- Back button -->
        <button
          @click="router.back()"
          class="mb-6 inline-flex items-center gap-1 text-gray-400 hover:text-white transition-colors text-sm cursor-pointer"
        >
          ← Back
        </button>

        <div class="flex flex-col md:flex-row gap-8">
          <!-- Poster -->
          <div class="flex-shrink-0">
            <img
              v-if="show.image?.original"
              :src="show.image.original"
              :alt="show.name"
              class="w-64 rounded-xl shadow-2xl"
            />
            <div
              v-else
              class="w-64 h-96 bg-gray-800 rounded-xl flex items-center justify-center text-gray-500"
            >
              No Image
            </div>
          </div>

          <!-- Info -->
          <div class="flex-1 min-w-0">
            <h1 class="text-4xl font-bold mb-2">{{ show.name }}</h1>

            <!-- Meta row -->
            <div class="flex flex-wrap items-center gap-3 text-sm text-gray-400 mb-4">
              <span v-if="show.premiered">{{ show.premiered.slice(0, 4) }}</span>
              <span v-if="show.status" class="px-2 py-0.5 rounded-full text-xs font-medium"
                :class="{
                  'bg-green-900 text-green-300': show.status === 'Running',
                  'bg-gray-700 text-gray-300': show.status === 'Ended',
                  'bg-yellow-900 text-yellow-300': show.status !== 'Running' && show.status !== 'Ended',
                }"
              >
                {{ show.status }}
              </span>
              <span v-if="show.runtime">{{ show.runtime }} min</span>
              <span v-if="show.network?.name">{{ show.network.name }}</span>
              <span v-else-if="show.webChannel?.name">{{ show.webChannel.name }}</span>
            </div>

            <!-- Rating -->
            <div v-if="show.rating?.average" class="flex items-center gap-2 mb-4">
              <span
                class="px-3 py-1 rounded-lg text-sm font-bold"
                :class="{
                  'bg-green-600 text-white': show.rating.average >= 8,
                  'bg-yellow-500 text-black': show.rating.average >= 6 && show.rating.average < 8,
                  'bg-red-500 text-white': show.rating.average < 6,
                }"
              >
                ★ {{ show.rating.average }}
              </span>
            </div>

            <!-- Genres -->
            <div v-if="show.genres?.length" class="flex flex-wrap gap-2 mb-6">
              <span
                v-for="genre in show.genres"
                :key="genre"
                class="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300 font-medium"
              >
                {{ genre }}
              </span>
            </div>

            <!-- Summary -->
            <div
              v-if="show.summary"
              class="text-gray-300 leading-relaxed mb-6 prose prose-invert max-w-none"
              v-html="show.summary"
            />

            <!-- Schedule -->
            <div v-if="show.schedule?.days?.length" class="mb-4">
              <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Schedule</h3>
              <p class="text-gray-300">
                {{ show.schedule.days.join(', ') }}
                <span v-if="show.schedule.time"> at {{ show.schedule.time }}</span>
              </p>
            </div>

            <!-- Language -->
            <div v-if="show.language" class="mb-4">
              <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Language</h3>
              <p class="text-gray-300">{{ show.language }}</p>
            </div>

            <!-- Official site -->
            <a
              v-if="show.officialSite"
              :href="show.officialSite"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-block mt-2 px-5 py-2 bg-white text-gray-950 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm"
            >
              Visit Official Site ↗
            </a>
          </div>
        </div>

        <!-- Cast section -->
        <div v-if="show._embedded?.cast?.length" class="mt-12">
          <h2 class="text-2xl font-bold mb-6">Cast</h2>
          <div class="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            <div
              v-for="member in show._embedded.cast"
              :key="member.person.id"
              class="flex-shrink-0 w-32 text-center"
            >
              <img
                v-if="member.person.image?.medium"
                :src="member.person.image.medium"
                :alt="member.person.name"
                class="w-28 h-28 rounded-full object-cover mx-auto mb-2"
              />
              <div
                v-else
                class="w-28 h-28 rounded-full bg-gray-800 mx-auto mb-2 flex items-center justify-center text-gray-500 text-xs"
              >
                No Photo
              </div>
              <p class="text-sm font-medium text-white truncate">{{ member.person.name }}</p>
              <p class="text-xs text-gray-500 truncate">{{ member.character?.name }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <Footer />
  </div>
</template>
