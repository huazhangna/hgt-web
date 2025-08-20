import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('userInfo', () => {
    const userInfo = ref(null)
    const setInfo = (data) => {
        userInfo.value = data
    }
    const getToken = () => {
        return userInfo.value?.token || ''
    }
    const clearInfo = () => {
        userInfo.value = null
    }
    return {
        userInfo,
        setInfo,
        getToken,
        clearInfo
    }
}, {
    persist: {
        key: 'hgt-user-cache'
    }
})