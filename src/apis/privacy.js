import http from "@/utils/http";

/**屏蔽公司列表*/
export const getPrivacyListAPI = () => {
    return http.get(`/user/company-blacklist/list`)
}