import http from "@/utils/http"
import { toRaw } from 'vue';
let arr1 = []
let arr2 = []
//创建公司
export const saveCompanyInfo = (form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData)
    
    // 获取 logo URL - 处理多种格式，优先使用 serverUrl
    let logoUrl = '';
    if (rawData.logo) {
      // 优先使用 serverUrl（已在 UploadLogoView 中上传并保存）
      if (rawData.logo.serverUrl && typeof rawData.logo.serverUrl === 'string') {
        logoUrl = rawData.logo.serverUrl;
      } 
      // 如果是字符串，直接使用
      else if (typeof rawData.logo === 'string') {
        logoUrl = rawData.logo;
      } 
      // 如果对象中有 path 且是 HTTP URL，使用 path
      else if (rawData.logo.path && typeof rawData.logo.path === 'string' && rawData.logo.path.startsWith('http')) {
        logoUrl = rawData.logo.path;
      } 
      // 其他可能的 URL 属性
      else if (rawData.logo.url && typeof rawData.logo.url === 'string') {
        logoUrl = rawData.logo.url;
      }
    }
    
    console.log("提取的 logoUrl:", logoUrl);
    
    // 处理相册数组，确保不包含 logo URL
    let albumArr = [];
    if (rawData.albumArr && Array.isArray(rawData.albumArr)) {
      albumArr = rawData.albumArr.filter(url => {
        // 过滤掉 logo URL 和 logos 目录下的图片
        if (!url || typeof url !== 'string') return false;
        return url !== logoUrl && !url.includes('/logos/');
      });
    }
    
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
        companyLogo: logoUrl || undefined, // 单独存储 logo，如果为空则传 undefined
       // talentMoreInformation:rawData.moreInfo,  // 人才发展更多信息
         companyAlbum: albumArr.length > 0 ? albumArr.toString() : '' // 相册不包含 logo
    }
    console.log("formData", formData)
    console.log("formData.companyLogo:", formData.companyLogo)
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