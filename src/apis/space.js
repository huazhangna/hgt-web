import http from "@/utils/http"
import { toRaw } from 'vue';

/** 保存创业空间 */
export const saveSpace = (form) => {
    console.log("保存", form)
    console.log("保存1", toRaw(form))
    const rawData = toRaw(form);
    console.log("保存2", rawData.attachment)
    const formData = {
        name:rawData.project_name,
        type:(rawData.project_type).toString(),
        place:(rawData.address).toString(),
        detail1:rawData.detail1,
        detail:rawData.detail,
        advantages:rawData.project_advantage,
        financingNeeds:rawData.financing_needs,
        privacy:rawData.privacy,

        teamRecruitment:{
            'chuang':rawData.introduction,
            "existingTeam":rawData.team,
            "lookingTeamsTags":(rawData.want_role).toString(),
            "description":rawData.want_role_detail,
        },
        attachmentList:rawData.attachment

    }
    return http.post('/entrepreneurial/overview/save', formData)
}