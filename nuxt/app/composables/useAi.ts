import { ref } from "vue";

export function useAi() {
  const partial = ref("");     // live streamed text
  const loading = ref(false);  // loading state
  const error = ref<string | null>(null);

  async function generate(prompt: string, model = "phi3:mini") {
    partial.value = "";
    error.value = null;
    loading.value = true;

    try {
      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ model, prompt }),
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);

        for (const line of chunk.split("\n")) {//Ollama has done field so i do this to get the line by line
          if (!line.trim()) continue;

          try {
            const data = JSON.parse(line);
            if (data.response) {
              partial.value += data.response;
            }
          } catch (err) {
            console.warn("Error parsing chunk:", line);
          }
        }
      }
    } catch (err: any) {
      error.value = err.message || "Unknown error";
    } finally {
      loading.value = false;
    }
  }

  return {
    partial,
    loading,
    error,
    generate,
  };
}
