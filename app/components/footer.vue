<script setup lang="ts"></script>

<template>
    <div class="alertsWrapper">
        <EtcAlert />
    </div>
    <v-footer
        class="flex-grow-0 text-center d-flex flex-column ga-2 py-4"
        color="indigo-lighten-1"
    >
        <v-divider class="my-2" thickness="2" width="50"></v-divider>

        <div class="text-caption font-weight-regular opacity-60">
            nuxt edu app with posts
        </div>

        <v-divider></v-divider>

        <div>{{ new Date().getFullYear() }} — <strong>Nuxt</strong></div>
    </v-footer>
</template>

<style scoped>
.alertsWrapper {
    position: absolute;
    right: 20px;
    bottom: 20px;
    z-index: 1005;
}
</style>
