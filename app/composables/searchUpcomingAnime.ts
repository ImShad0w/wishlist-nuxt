import { ref } from "vue";
import { TopClient, type Anime } from "@tutkli/jikan-ts";

export function useUpcomingAnime() {
  const upcoming = ref<Anime[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const getUpcomingAnime = async () => {
    loading.value = true;
    try {
      const client = new TopClient();
      const response = await client.getTopAnime({
        type: "TV",
        filter: "upcoming",
      })
      upcoming.value = response.data.splice(0, 8);
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }
  return { upcoming, loading, error, getUpcomingAnime }
}
