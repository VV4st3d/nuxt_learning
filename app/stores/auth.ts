import { defineStore } from "pinia";
import type { User } from "~/repository/auth";

export const useAuthStore = defineStore('auth', ()=>{
    const user = ref<User | null>()

    let readyResolver: ((value: User | null) => void )| null = null

    const isHydrated = ref<boolean>(false)

    const isReady = new Promise<User | null>(resolve => readyResolver = resolve)

    const ssrFriendlyUser = computed(() => isHydrated.value ? user.value : null)

    const setUser = (currentUser: User | null) =>{
        user.value = currentUser
        readyResolver && readyResolver(user.value)
    }

    const setIsHydrated = () => {
        isHydrated.value = true
    }

    return {user, setUser, isReady, ssrFriendlyUser, setIsHydrated, isHydrated}
})