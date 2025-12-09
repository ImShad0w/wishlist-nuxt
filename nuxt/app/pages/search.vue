<template>
  <NavBar />
  <div class="flex flex-col items-center gap-10 mt-10">
    <!-- Search bar -->
    <div class="flex justify-center w-full">
      <div class="flex justify-between bg-gray-200 w-10/12 p-2 pl-8 rounded-2xl">
        <input v-model="query" placeholder="Gachiakuta"
          class="bg-gray-200 w-full border-none focus:outline-none text-lg" />
        <button class="bg-white p-3.5 rounded-2xl ml-2" @click="searchAnime(query)">
          Search
        </button>
      </div>
    </div>
    <!-- Loading / No results / Results grid -->
    <div class="w-10/12">
      <h1 v-if="loading" class="text-gray-900 text-center mb-5 text-xl">
        Loading animes...
      </h1>
      <div v-else-if="results.length === 0" class="flex justify-center text-gray-500 mt-10">
        <p>No results found on your Anime!</p>
      </div>
      <div v-else class="grid grid-cols-5 gap-5">
        <AnimeCard v-for="anime in results" :key="anime.mal_id" :anime="anime">
          <template #wishlistButton>
            <button v-if="animeStore.isInWishlist(anime.mal_id)" @click="animeStore.removeFromWishlist(anime)"
              class="bg-red-500 p-2 rounded-lg w-full">
              Remove
            </button>
            <button v-else @click="animeStore.addToWishlist(anime)" class="bg-purple-300 p-2 rounded-lg w-full">
              Add to wishlist
            </button>
          </template>
        </AnimeCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAnime } from '@/composables/useAnime'
import { useAnimeStore } from "@/stores/animeStore";
const animeStore = useAnimeStore()
const query = ref<string>('')

// Use your composable
const { results, loading, searchAnime } = useAnime()
</script>
