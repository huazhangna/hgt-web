import http from "@/utils/http";

/**搜索牛人*/
export const getSearch = () => {
    return http.post("/enterprise/talent/search")
}

/**快速搜索牛人*/
export const getQuickSearch = (keyword) => {
    return http.get("/enterprise/talent/quick-search?keyword="+keyword)
}

/**获取牛人详情*/
export const getSearchDetail = (userId, resumeId) => {
    return http.get(`/enterprise/talent/${userId}/${resumeId}`)
}