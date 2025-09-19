import http from "@/utils/http"

/** 职位列表查询接口
 * @param title 职位名称关键词
 * @param city 工作城市
 * @param salaryUp 薪资上限（元/月）
 * @param salaryDown 薪资下限（元/月）
 * @param experience 工作经验要求
 * @param education 学历要求
 * @param type 职位类型
 * @param industry 公司行业
 * @param page 页码
 * @param count 每页数量
 */
export const getPositionListAPI = ({
    keyword = undefined,
    city = undefined,
    salaryUp = undefined,
    salaryDown = undefined,
    experience = undefined,
    education = undefined,
    type = undefined,
    industry = undefined,
    page = undefined,
    count = undefined
}) => {
    return http.get('/recruitment/position/public/list', {
        keyword,
        city,
        salaryUp,
        salaryDown,
        experience,
        education,
        type,
        industry,
        page,
        count
    })
}
/** 职位详情查询接口 */
export const getPositionItemAPI = (id) => {
    return http.get(`/recruitment/position/public//detail/${id}`)
}

/** 删除职位接口 */
export const delPositionItemAPI = (id) => {
    return http.delete(`/recruitment/position/${id}`)
}