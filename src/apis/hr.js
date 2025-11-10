import http from "@/utils/http";

//获取hr信息
export const getHrInfo = (userId) => {
    return http.get(`/enterprise/company-hr-users/user/${userId}`)
}