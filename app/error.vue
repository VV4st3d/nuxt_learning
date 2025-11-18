<script setup lang="ts">
import type { NuxtError } from "#app";
const props = defineProps({
  error: Object as () => NuxtError,
});

const isDev = import.meta.dev;
// console.log(props.error);

</script>

<template>
  <div v-if="error?.statusCode == 404">
    <h1>Страница не найдена 404 - {{ error.statusMessage }}</h1>
    <NuxtLink to="/">Назад</NuxtLink>
  </div>
  <div v-else>
    <h1>Временная ошибка системы</h1>
    <NuxtLink to="/">Назад</NuxtLink>
  </div>
  <div v-if="isDev">
    {{ JSON.stringify(error, null, "") }}
  </div>
</template>
