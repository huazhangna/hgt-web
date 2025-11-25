import http from "@/utils/http"

// 查询公司地址列表
export const getAddressList = (companyId) => {
    return http.get(`/enterprise/company-addresses/company/${companyId}`)
}