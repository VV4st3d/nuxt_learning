<script setup lang="ts">
const authStore = useAuthStore()
</script>

<template>
  <div :class="{ appIsNotMounted: !authStore.isHydrated }">
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  </div>
</template>

