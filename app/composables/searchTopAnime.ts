import { ref } from "vue";
import { TopClient, type Anime } from "@tutkli/jikan-ts";

export function useTopAnime() {
  const trending = ref<Anime[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const searchTopAnime = async () => {
    loading.value = true;
    try {
      const client = new TopClient();
      const response = await client.getTopAnime();
      trending.value = response.data.slice(0, 8);
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }
  return { trending, loading, error, searchTopAnime }
}
