<script setup lang="ts">
const authStore = useAuthStore();

const logout = () => {
  localStorage.removeItem("AUTH_TOKEN");
};

const alerts = computed(()=> useAlertsStore().alerts)

</script>

<template>
  <header>header</header>
  <nav class="links">
    <NuxtLink to="/"> home |</NuxtLink>
    <NuxtLink to="/posts"> posts |</NuxtLink>
    <NuxtLink v-if="authStore.ssrFriendlyUser" to="/office">
      Office
      <span style="color: green; font-size: 1.3rem">{{
        authStore.ssrFriendlyUser.login
      }}</span></NuxtLink
    >
    <NuxtLink v-else to="/auth/login"> login</NuxtLink>
    <button class="logoutbtn" @click="logout">logout</button>
  </nav>
  {{ authStore.ssrFriendlyUser }}
  <main><slot> </slot></main>
  <footer>
    <div>footer</div>
    <div>
{{ alerts }}
    </div>
  </footer>
</template>

<style scoped>
.links {
  display: flex;
  gap: 5px;
}
footer {
  position: absolute;
  bottom: 0;
  width: 100%;
  display: flex;
  justify-content: space-around;
}
body {
  position: relative;
}

.logoutbtn {
  cursor: pointer;
  padding: 3px;
  border-radius: 5px;
  border: 1px solid red;
}
</style>
