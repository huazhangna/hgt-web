import http from "@/utils/http"
import { toRaw } from 'vue';

export const saveCompanyInfo = (form) => {
    const rawData = toRaw(form);
    const formData = {
        workTimeStart:rawData.value.workTime[0],
        workTimeEnd:rawData.value.workTime[1],
        restType:rawData.value.restTime
        
    }
}