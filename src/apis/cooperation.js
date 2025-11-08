import http from "@/utils/http"
import { toRaw } from 'vue';

/** 保存项目合作 */
export const saveCooperation = (form) => {
    const rawData = toRaw(form);
    console.log("rawData",form, rawData)
    const formData = {
        flag:rawData.flag,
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

//根据id查询项目合作
export const getProjectsById = (id) =>{
    return http.get(`/entrepreneurial/projects/${id}`)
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

/** 修改项目合作 */
export const updProjectsById = (form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData.value, rawData.value.budgetVO)
    let budgetDTO = {}
    if(rawData.value.budgetVO==undefined && rawData.value.budgetDO != undefined){
        budgetDTO = {
            id:rawData.value.budgetDO.id,
            userId:rawData.value.budgetDO.userId,
            pid:rawData.value.budgetDO.pid,
            cooperate:rawData.value.budgetDO.cooperate,
            budgetRange:rawData.value.budgetDO.budgetRange,
            settlement:rawData.value.budgetDO.settlement,
            workHours:rawData.value.budgetDO.workHours,
            workExperience:rawData.value.budgetDO.workExperience
        } 
    }else{
        budgetDTO = {
            id:rawData.value.budgetVO.id,
            userId:rawData.value.budgetVO.userId,
            pid:rawData.value.budgetVO.pid,
            cooperate:rawData.value.budgetVO.cooperate,
            budgetRange:rawData.value.budgetVO.budgetRange,
            settlement:rawData.value.budgetVO.settlement,
            workHours:rawData.value.budgetVO.workHours,
            workExperience:rawData.value.budgetVO.workExperience
        }
    }
    const formData = {
        id : rawData.value.id,
        title:rawData.value.title,
        type:(rawData.value.typeArr).toString(),
        place:(rawData.value.placeArr).toString(),
        detail1:rawData.value.detail1,
        description:rawData.value.description,
        capacityTags:(rawData.value.capacityArr).toString(),
        budgetDTO:budgetDTO
    }

    return http.put(`/entrepreneurial/projects/update/${rawData.value.id}`, formData)
}

//根据id删除项目合作
export const delProjectsById = (id) => {
    // const rawData = toRaw(form);
    // console.log("rawData", rawData.value, rawData.value.budgetVO)
    // let budgetDTO = {}
    // if(rawData.value.budgetVO==undefined && rawData.value.budgetDO != undefined){
    //     budgetDTO = {
    //         id:rawData.value.budgetDO.id,
    //         userId:rawData.value.budgetDO.userId,
    //         pid:rawData.value.budgetDO.pid,
    //         cooperate:rawData.value.budgetDO.cooperate,
    //         budgetRange:rawData.value.budgetDO.budgetRange,
    //         settlement:rawData.value.budgetDO.settlement,
    //         workHours:rawData.value.budgetDO.workHours,
    //         workExperience:rawData.value.budgetDO.workExperience
    //     } 
    // }else{
    //     budgetDTO = {
    //         id:rawData.value.budgetVO.id,
    //         userId:rawData.value.budgetVO.userId,
    //         pid:rawData.value.budgetVO.pid,
    //         cooperate:rawData.value.budgetVO.cooperate,
    //         budgetRange:rawData.value.budgetVO.budgetRange,
    //         settlement:rawData.value.budgetVO.settlement,
    //         workHours:rawData.value.budgetVO.workHours,
    //         workExperience:rawData.value.budgetVO.workExperience
    //     }
    // }
    // const formData = {
    //     id : rawData.value.id,
    //     title:rawData.value.title,
    //     type:(rawData.value.typeArr).toString(),
    //     place:(rawData.value.placeArr).toString(),
    //     detail1:rawData.value.detail1,
    //     description:rawData.value.description,
    //     capacityTags:(rawData.value.capacityArr).toString(),
    //     budgetDTO:budgetDTO
    // }

    return http.delete(`/entrepreneurial/projects/del/${id}`)
}