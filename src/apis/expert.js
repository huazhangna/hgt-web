import http from "@/utils/http";

/**搜索牛人*/
export const getSearch = () => {
    return http.post("/enterprise/talent/search")
}

/**获取牛人详情*/
export const getSearchDetail = (userId, resumeId) => {
    return http.get(`/enterprise/talent/${userId}/${resumeId}`)
}