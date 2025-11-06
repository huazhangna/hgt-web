import http from "@/utils/http";

/**屏蔽公司列表*/
export const getPrivacyListAPI = () => {
    return http.get(`/user/company-blacklist/list`)
}

/**解除屏蔽公司*/
export const delPrivacyByCompanyId = (companyId) => {
    return http.delete(`/user/company-blacklist/remove/${companyId}`)
}