import http from "@/utils/http";
import { toRaw } from 'vue';

//企业端职位列表
export const getEnterprisePositionListAPI = ({
    page = undefined,
    size = undefined
}) => {
    return http.get('/enterprise/position/list',{
        page,
        size
    })
}

/** 企业职位详情查询接口 */
export const getEnterprisePositionItemAPI = (id) => {
    return http.get(`/enterprise/position/detail/${id}`)
}

/** 修改企业端职位接口 */
export const updEnterprisePositionItemAPI = (form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData.value)
    console.log("positions", form)
    const formData = {
        requirement:rawData.value.requirement,
        id:rawData.value.id,
        type:rawData.value.type,
        name:rawData.value.name,
        positionNameCode:rawData.value.code,
        city:rawData.value.cityArr ? (rawData.value.cityArr).toString() : '',
        location:rawData.value.location,
        title:rawData.value.title,
        positionTags:rawData.value.positionArr ? (rawData.value.positionArr).toString():'',
        description:rawData.value.description,
        salaryDown:rawData.value.salaryDown,
        salaryUp:rawData.value.salaryUp,
        salaryUnit:rawData.value.salaryUnit,
        status:rawData.value.status,
       // positionTags:(rawData.value.positionTags).toString(),
        education:rawData.value.education,
        workExperience:rawData.value.workExperience,
        benefits:rawData.value.benefitsArr ? (rawData.value.benefitsArr).toString() : '',
    }
    return http.put(`/enterprise/position/update/${formData.id}`, formData)
}

/** 删除企业端职位接口 */
export const delEnterprisePositionItemAPI = (id) => {
    return http.delete(`/enterprise/position/delete/${id}`)
}