<script setup lang="ts">
const authStore = useAuthStore();
</script>

<template>
  <div><h1>office dashboard</h1></div>
  <h1>
    hello
    <span style="color: blueviolet; font-size: 3rem">
      {{authStore.user!.login}}
    </span>
  </h1>
</template>
