import http from "@/utils/http"
import { toRaw } from 'vue';

export const saveCompanyInfo = (form) => {
    const rawData = toRaw(form);
    const formData = {
        workTimeStart:rawData.value.workTime[0],
        workTimeEnd:rawData.value.workTime[1],
        overtimeType:rawData.value.overtimeStatus,
        companyBenefits:rawData.value.treatment,
        financingStage:rawData.value.developmentStage,
        companyScale:rawData.value.companyScale,
        companyIndustry:rawData.value.restTime,
        companyIntroduction:rawData.value.description,
        promotionType:rawData.value.upSystem,
        talentIncentive:rawData.value.incentives,
        abilityDevelopment:rawData.value.cultivate,
        companyLogo:rawData.value.logo,
        talentMoreInformation:rawData.value.moreInfo,  // 人才发展更多信息
        companyAlbum:rawData.value.album,
        restType:rawData.value.restTime,
        restType:rawData.value.restTime,
        restType:rawData.value.restTime,
        restType:rawData.value.restTime,
        restType:rawData.value.restTime,
        restType:rawData.value.restTime,
        restType:rawData.value.restTime,
        restType:rawData.value.restTime,
        restType:rawData.value.restTime,
        
    }
}