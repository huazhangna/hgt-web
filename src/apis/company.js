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
        overtimeType:rawData.overtimeType,
        companyBenefits:rawData.companyBenefitsArr.toString(),
        restType:rawData.restType,
        companyIndustry:rawData.companyIndustry,
        financingStage:rawData.developmentStage,
        companyScale:rawData.companyScale,
        companyIndustry:rawData.companyIndustry,
        companyIntroduction:rawData.companyIntroduction,
        talentDevelopment:JSON.stringify({
            promotion:[rawData.upSystem],
            incentive:rawData.incentive,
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
        workTimeStart:rawData.value.workTimeStart,
        workTimeEnd:rawData.value.workTimeEnd,
        overtimeType:rawData.value.overtimeType,
        restType:rawData.value.restType,
        companyName:rawData.value.companyName,
        companyIntroduction:rawData.value.companyIntroduction,
        companyBenefits: (rawData.value.companyBenefitsArr != undefined ? rawData.value.companyBenefitsArr.toString() : '') ,
        talentDevelopment:JSON.stringify({
            promotion:[rawData.value.upSystem],
            incentive:rawData.value.incentive,
            development:rawData.value.cultivate,
            more:[rawData.value.moreInfo]
        }),
        companyLogo: rawData.value.companyLogo || undefined, // 支持更新公司logo

    }
    console.log("formData", formData)
    return http.put(`/enterprise/companies/${formData.id}`, formData)
}

//获取工商信息
export const getCompanyBusinessInfo = (companyId) => {
    console.log("companyId", companyId)
    return http.get(`/enterprise/company-business-info/company/${companyId}`)
}

//搜索公司
export const searchCompany = (name, page, count) => {
    return http.get('/public/companies/search?keyword='+name+'&page='+page+'&count'+count)
}

// OCR识别营业执照
export const ocrBusinessLicense = (imageUrl) => {
    return http.post('/enterprise/companies/ocr/type', { imageUrl })
}

//公司行业
export const getCompanyIndustryAPI = () => {
    return http.get('/public/system/dicts/types/company_industry/items')
}