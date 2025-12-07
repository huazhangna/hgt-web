import http from "@/utils/http"
import { toRaw } from 'vue';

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
    return http.get(`/recruitment/position/public/detail/${id}`)
}

/** 新增职位接口 */
export const addPositionItemAPI = (form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData.value)
    console.log("positions", form)
    const formData = {
        requirement:rawData.value.requirement,
        type:rawData.value.type,
        name:rawData.value.name,
        positionNameCode:rawData.value.code,
        city:(rawData.value.city).toString(),
        location:rawData.value.location,
        title:rawData.value.title,
        description:rawData.value.description,
        salaryDown:rawData.value.salaryDown,
        salaryUp:rawData.value.salaryUp,
        quantity:rawData.value.quantity,
        salarySettlement:rawData.value.salarySettlement,
        salaryUnit:rawData.value.salaryUnit,
        education:rawData.value.education,
        workExperience:rawData.value.workExperience,
        benefits:(rawData.value.benefits).toString(),
      //  salaryUnit:"month",
        positionTags:(rawData.value.positionTags).toString()
    }
    return http.post(`/recruitment/position`, formData)
}

/** 修改职位接口 */
export const updPositionItemAPI = (form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData.value)
    console.log("positions", form)
    const formData = {
        requirement:rawData.value.requirement,
        id:rawData.value.id,
        type:rawData.value.type,
        name:rawData.value.name,
        positionNameCode:rawData.value.code,
        city:(rawData.value.cityArr).toString(),
        location:rawData.value.location,
        title:rawData.value.title,
        positionTags:(rawData.value.positionArr).toString(),
        description:rawData.value.description,
        salaryDown:rawData.value.salaryDown,
        salaryUp:rawData.value.salaryUp,
        salaryUnit:rawData.value.salaryUnit,
        salarySettlement:rawData.value.salarySettlement,
        status:rawData.value.status,
       // positionTags:(rawData.value.positionTags).toString(),
        education:rawData.value.education,
        workExperience:rawData.value.workExperience,
        benefits:(rawData.value.benefitsArr).toString(),
    }
    return http.put(`/recruitment/position/${formData.id}`, formData)
}

/** 打开关闭职位接口 */
export const openPositionItemAPI = (form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData.value)
    console.log("positions", form)
    const formData = {
        id : rawData.id,
        name : rawData.name,
        requirement : rawData.requirement,
        title : rawData.title,
        status : rawData.status
    }
    return http.put(`/recruitment/position/${formData.id}`, formData)
}
/** 删除职位接口 */
export const delPositionItemAPI = (id) => {
    return http.delete(`/recruitment/position/${id}`)
}

/**获取期望职位*/
export const getHopePosition = () =>{
    return http.get("/public/position-categories/tree")
}

/**搜索职位分类*/
export const searchPosition = (keyword) =>{
    return http.get("/public/position-categories/search?keyword="+keyword)
}

/**切换行业搜索职位列表*/
export const choosePosition = (code) =>{
    return http.get("/recruitment/position/public/list?positionNameCode="+code)
}
