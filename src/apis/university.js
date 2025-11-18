import http from "@/utils/http";

//获取院校列表
export const getUniwersities = (keyword) => {
    return http.get('/public/universities/search?keyword='+keyword)
}