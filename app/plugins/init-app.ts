import { useAuthStore } from "~/stores/auth";

export default defineNuxtPlugin({
  name: "init-app",
  parallel: true,
  dependsOn: ["fetch"],
  async setup(app) {
    const { $api } = useNuxtApp();
    const authStore = useAuthStore();
    if(import.meta.browser){
      await new Promise(()=>{})
    }
    if (import.meta.browser) {
      try {
        $api.auth
          .check()
          .then((response) => {
            if (response.auth) {
              authStore.setUser(response.user);
            }
            else{
              authStore.setUser(null)
            }
          })
          .catch((e) => {
            authStore.setUser(null);
          });
      } catch (error) {
        console.log(error);
      }
      app.hook("app:suspense:resolve", () => authStore.setIsHydrated());
      
    } else {
      authStore.setUser(null);
    }
  },
});
