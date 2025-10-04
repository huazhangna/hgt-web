import http from "@/utils/http"

/** 获取项目类别列表 */
export const GetTypiesList = () => {
    return http.get('/typies/tree')
}