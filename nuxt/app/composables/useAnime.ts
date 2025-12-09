import { ref } from "vue";
import { JikanClient, type Anime } from "@tutkli/jikan-ts";

export function useAnime() {
  const results = ref<Anime[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const searchAnime = async (query: string) => {
    loading.value = true;
    try {
      const client = new JikanClient();
      const response = await client.anime.getAnimeSearch({
        q: query,
        sfw: true,
      })
      results.value = response.data;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }
  return { results, loading, error, searchAnime }
}
