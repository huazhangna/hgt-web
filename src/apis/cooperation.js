import http from "@/utils/http"
import { toRaw } from 'vue';

/** 保存项目合作 */
export const saveCooperation = (form) => {
    const rawData = toRaw(form);
    console.log("rawData",form, rawData)
    const formData = {
        title:rawData.project_title,
        type:(rawData.type).toString(),
        place:(rawData.address).toString(),
        detail1:rawData.detail1,
        description:rawData.detail,
        capacityTags:(rawData.ability_tag).toString(),
        budgetDTO:{
            cooperate:rawData.cooperation_mode,
            budgetRange:rawData.budget,
            settlement:rawData.pay_type,
            workHours:rawData.time,
            workExperience:rawData.exp
        }
    }
    return http.post("/entrepreneurial/projects/save", formData)
}

/*查看是否加入收藏*/
export const isCollectionProjects = (projects) =>{
    const rawData = toRaw(projects);
    console.log("rawData",rawData, projects)
    
        const formDatas = {
            userId : rawData.userId,
            pid : rawData.id
        }
        console.log("是否收藏11", formDatas)
        return http.post("/entrepreneurial/projectsCollection/findByPid", formDatas)        
    
}

/*加入收藏*/
export const addCollectionProjects = (projects) =>{
    const rawData = toRaw(projects);
    console.log("rawData",rawData, projects)
    
        const formDatas = {
            userId : rawData.userId,
            pid : rawData.id
        }
        return http.post("/entrepreneurial/projectsCollection/addColletion", formDatas) 
}

/*取消收藏*/
export const cancleCollectionProjects = (projects) =>{
    const rawData = toRaw(projects);
    console.log("rawData",rawData, projects)
    
        // const formDatas = {
        //     userId : rawData.userId,
        //     pid : rawData.id
        // }
        return http.delete(`/entrepreneurial/projectsCollection/cancel/${rawData.userId}/${rawData.id}`) 
}

/** 开启关闭 */
export const open = (projectItem) =>{
    console.log("开启", projectItem)
    const rawData = toRaw(projectItem);
    console.log("rawData",rawData, projectItem)
   return http.put(`/entrepreneurial/projects/${rawData.id}`, projectItem)
} 
