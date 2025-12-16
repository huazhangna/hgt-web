import http from "@/utils/http";

//搜索院校列表
export const searchUniversities = (keyword, limit = 20) => {
    return http.get(`/public/universities/search?keyword=${encodeURIComponent(keyword)}&limit=${limit}`)
}

// 兼容旧函数名（向后兼容）
export const getUniwersities = searchUniversities