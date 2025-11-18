import { defineStore } from "pinia";

export const useAlertsStore = defineStore('alerts', ()=>{
    const alerts = ref<Alert[]>([])

    const append = (text: string) =>{
        alerts.value.push({text})

        setTimeout(() => {
            alerts.value = alerts.value.filter(alert => alert.text !== text)
        }, 5000);
    }

    return {append, alerts}
})

type Alert = {text: string}