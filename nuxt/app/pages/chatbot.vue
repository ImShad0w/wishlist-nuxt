<template>
  <NavBar />
  <div class="flex flex-col items-center gap-10 mt-10">
    <!-- Search bar -->
    <div class="flex justify-center w-full">
      <div class="flex justify-between bg-gray-200 w-10/12 p-2 pl-8 rounded-2xl">
        <input v-model="query" placeholder="Ask me anything..."
          class="bg-gray-200 w-full border-none focus:outline-none text-lg" />
        <button class="bg-white p-3.5 rounded-2xl ml-2 " @click="run" :disabled="loading">
          Query
        </button>
      </div>
    </div>
    <div class="mt-4 whitespace-pre-wrap w-10/12">
      {{ partial }}
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const query = ref<string>("");

const { partial, loading, generate } = useAi();

function run() {
  generate(query.value);
}
</script>
