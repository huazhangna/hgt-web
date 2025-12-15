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

/**
 * 记录对人才的意向操作
 * @param {number} userId - 人才用户ID
 * @param {number} resumeId - 人才简历ID
 * @param {Object} data - 意向信息
 * @param {string} data.intentionType - 意向类型 (INTERESTED: 感兴趣, DETAIL_VIEW: 查看详情, FURTHER_INQUIRY: 进一步了解)
 * @param {string} data.remark - 备注（可选）
 * @param {number} data.viewDuration - 查看时长（秒，可选）
 */
export const recordTalentIntention = (userId, resumeId, data) => {
    return http.post(`/enterprise/talent/${userId}/${resumeId}/intention`, data)
}