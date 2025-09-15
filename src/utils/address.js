import { ref, computed, watch } from 'vue'
import addressMap from '@/assets/city.json'

/** 构建地址信息 */ 
const useAddressMap = () => {
    const select_province = ref('')
    const provinceList = ref([{ label: '全国', value: '' }, ...addressMap.map((province) => ({ label: province.name, value: province.name }))])
    const cityList = computed(() => {
        if (!select_province.value) return [{ label: '不限', value: '' }]
        const _cityList = addressMap.find((province) => province.name == select_province.value)?.city || []
        return [{ label: '不限', value: '' }, ..._cityList.map((city) => ({ label: city.name, value: city.name }))]
    })
    return { provinceList, cityList, select_province }
}

export default useAddressMap
