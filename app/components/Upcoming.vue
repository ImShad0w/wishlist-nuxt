<template>
  <div class="flex flex-col items-center m-auto mt-20">
    <h1 class="text-5xl font-semibold">Upcoming Anime</h1>
    <div class="grid grid-cols-4 grid-rows-2 gap-5 mt-10">
      <div v-if="loading">
        <h1 class="text-5xl text-gray-900 col-span-4">Loading Anime...</h1>
      </div>
      <!-- 2 Rows of trending-->
      <AnimeCard v-for="anime in upcoming" :key="anime.mal_id" :anime="anime">
        <template #wishlistButton>
          <button v-if="animeStore.isInWishlist(anime.mal_id)" @click="animeStore.removeFromWishlist(anime)"
            class="bg-red-500 p-2 rounded-lg">
            Remove
          </button>

          <button v-else @click="animeStore.addToWishlist(anime)" class="bg-purple-300 p-2 rounded-lg">
            Add to wishlist
          </button>
        </template>
      </AnimeCard>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useAnimeStore } from "@/stores/animeStore";
const animeStore = useAnimeStore();

const { upcoming, loading, error, getUpcomingAnime } = useUpcomingAnime();

onMounted(() => {
  getUpcomingAnime();
})
</script>
