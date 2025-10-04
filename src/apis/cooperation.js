import http from "@/utils/http"
import { toRaw } from 'vue';

/** 保存项目合作 */
export const saveCooperation = (form) => {
    const rawData = toRaw(form);
    console.log("rawData",form, rawData)
    const formData = {
        title:rawData.project_title,
        type:(rawData.type).toString(),
        place:(rawData.address).toString(),
        detail1:rawData.detail1,
        description:rawData.detail,
        capacityTags:(rawData.ability_tag).toString(),
        budgetDTO:{
            cooperate:rawData.cooperation_mode,
            budgetRange:rawData.budget,
            settlement:rawData.pay_type,
            workHours:rawData.time,
            workExperience:rawData.exp
        }
    }
    return http.post("/entrepreneurial/projects/save", formData)
}

