export default defineNuxtRouteMiddleware(async (to, from) => {
  if(to.meta.auth || to.meta.guest){
    const authStore = useAuthStore();
    await authStore.isReady;

    if(to.meta.auth && !authStore.user){
      return navigateTo({ name: 'auth-login' })
    }
    else if(to.meta.guest && authStore.user){
      return navigateTo({ name: 'office' })
    }
  }
})
