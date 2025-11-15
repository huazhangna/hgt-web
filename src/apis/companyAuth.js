import http from "@/utils/http"
import { toRaw } from 'vue';
//企业认证
export const saveCompanyAuth = (form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData)
    const formData = {
        legalRepresentative : rawData.value.representative,
        legalIdcard : rawData.value.representative_idcard,
        companyName : rawData.value.company_name,
        unifiedSocialCreditCode : rawData.value.company_id
    }
    return http.post('/enterprise/companies/verify', formData)
}