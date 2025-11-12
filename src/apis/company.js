import http from "@/utils/http"
import { toRaw } from 'vue';
let arr1 = []
let arr2 = []
//创建公司
export const saveCompanyInfo = (form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData)
    const formData = {
        workTimeStart:rawData.workTime[0],
        workTimeEnd:rawData.workTime[1],
        overtimeType:rawData.overtimeStatus,
        companyBenefits:rawData.treatment.toString(),
        restType:rawData.restTime,
        financingStage:rawData.developmentStage,
        companyScale:rawData.companyScale,
        companyIndustry:rawData.companyIndustry,
        companyIntroduction:rawData.description,
        talentDevelopment:JSON.stringify({
            promotion:[rawData.upSystem],
            incentive:rawData.incentives,
            development:rawData.cultivate,
            more:[rawData.moreInfo]
        }),
        // promotionType:rawData.upSystem,
        // talentIncentive:rawData.incentives,
        // abilityDevelopment:rawData.cultivate,
        companyLogo:rawData.logo,
       // talentMoreInformation:rawData.moreInfo,  // 人才发展更多信息
         companyAlbum:rawData.albumArr.toString()
    }
    console.log("formData", formData)
    return http.post('/enterprise/companies/quick/create', formData)
}

//根据公司id获取公司信息
export const getCompanyInfo = (companyId) =>{
    return http.get(`/enterprise/companies/${companyId}`)
}

//获取当前用户关联的公司信息
export const getCompanyInfoAPI = () => {
    return http.get(`/enterprise/companies/current`)
}

// 修改公司介绍
export const updateCompanyInfo = (form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData)
    const formData = {
        id:rawData.value.id,
        companyName:rawData.value.companyName,
        companyIntroduction:rawData.value.companyIntroduction

    }
    console.log("formData", formData)
    return http.put(`/enterprise/companies/${formData.id}`, formData)
}

//获取工商信息
export const getCompanyBusinessInfo = (companyId) => {
    console.log("companyId", companyId)
    return http.get(`enterprise/company-business-info/company/${companyId}`)
}