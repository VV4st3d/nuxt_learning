<script setup lang="ts">
  const alerts = computed(() => useAlertsStore().alerts);
</script>

<template>
  <v-alert
    v-for="alert in alerts"
    :key="alert.text"
    :text="alert.text"
    type="warning"
    closable
  />
</template>