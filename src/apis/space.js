import http from "@/utils/http"
import { toRaw } from 'vue';

/** 附件上传 */
export const uploadFile = (file) =>{
    const formData = new FormData();
    formData.append('file', file); 
    formData.append('resumeId', 24); 
    return http.post('/user/resume/attachment/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
}
 

/** 保存创业空间 */
export const saveSpace = (form) => {
    console.log("保存", form)
    console.log("保存1", toRaw(form))
    const rawData = toRaw(form);
    console.log("保存2", rawData.attachment)
    const formData = {
        flag:rawData.flag,
        name:rawData.project_name,
        type:(rawData.project_type).toString(),
        place:(rawData.address).toString(),
        detail1:rawData.detail1,
        detail:rawData.detail,
        advantages:rawData.project_advantage,
        financingNeeds:rawData.financing_needs,
        privacy:rawData.privacy,
        logoUrl:rawData.logo,
        logoName:rawData.logoName,
        teamRecruitment:{
            'chuang':rawData.introduction,
            "existingTeam":rawData.team,
            "lookingTeamsTags":(rawData.want_role).toString(),
            "description":rawData.want_role_detail,
        },
        attachmentList:rawData.attachment

    }
    return http.post('/entrepreneurial/overview/save', formData)
}

/*查看是否加入收藏*/
export const isCollectionSpace = (projects) =>{
    const rawData = toRaw(projects);
    console.log("rawData",rawData, projects)
    
        const formDatas = {
            userId : rawData.userId,
            sid : rawData.id
        }
        console.log("是否收藏11", formDatas)
        return http.post("/entrepreneurial/SpaceCollection/findBySid", formDatas)        
    
}

/*加入收藏*/
export const addCollectionSpace = (projects) =>{
    const rawData = toRaw(projects);
    console.log("rawData",rawData, projects)
    
        const formDatas = {
            userId : rawData.userId,
            sid : rawData.id
        }
        return http.post("/entrepreneurial/SpaceCollection/addColletion", formDatas) 
}

/*取消收藏*/
export const cancleCollectionSpace = (projects) =>{
    const rawData = toRaw(projects);
    console.log("rawData",rawData, projects)
    
        // const formDatas = {
        //     userId : rawData.userId,
        //     pid : rawData.id
        // }
        return http.delete(`/entrepreneurial/SpaceCollection/cancel/${rawData.userId}/${rawData.id}`) 
}

/** 开启关闭 */
export const openSpace = (projectItem) =>{
    console.log("开启", projectItem)
    const rawData = toRaw(projectItem);
    console.log("rawData",rawData, projectItem)
   return http.put(`/entrepreneurial/overview/${rawData.id}`, projectItem)
} 

//根据id查询创业空间
export const getSpaceById = (id) =>{
    return http.get(`/entrepreneurial/overview/${id}`)
}

//根据id修改创业空间
export const updateSpaceById = (form) =>{
    const rawData = toRaw(form);
    console.log("rawData", rawData.value)
    let teamRecruitmentVO = {}
    let attachmentVOList = {}
    if(rawData.value.teamRecruitmentVO -= undefined){
        teamRecruitmentVO = {
            id : rawData.value.teamRecruitmentDO.id,
            chuang : rawData.value.introduction,
            lookingTeamsTags:(rawData.value.lookingTeamsArr).toString(),
            existingTeam:rawData.value.team
         }
    }else{
        teamRecruitmentVO = {
            id : rawData.value.teamRecruitmentVO.id,
            chuang : rawData.value.introduction,
            lookingTeamsTags:(rawData.value.lookingTeamsArr).toString(),
            existingTeam:rawData.value.team
         }
    }
    
    if(rawData.value.attachmentVOList==undefined || rawData.value.attachmentVOList==null){
        attachmentVOList = rawData.value.attachmentDOList
    }else{
        attachmentVOList = rawData.value.attachmentVOList
    }
    const formData = {
        id : rawData.value.id,
        name : rawData.value.name,
        type : (rawData.value.typeArr).toString(),
        place : (rawData.value.address).toString(),
        detail1 : rawData.value.detail1,
        detail : rawData.value.detail,
        
        advantages : rawData.value.project_advantage,
        financingNeeds:rawData.value.financing_needs,
        privacy : rawData.value.privacy,
        isOpen : rawData.value.isOpen,
        logoUrl : rawData.value.logoUrl,
        logoName : rawData.value.logoName,
        teamRecruitment:teamRecruitmentVO,
        attachmentList:attachmentVOList
    }
    return http.put(`/entrepreneurial/overview/update/${rawData.value.id}`, formData)
}

//根据id删除创业空间
export const delSpaceById = (id) => {
    return http.delete(`/entrepreneurial/overview/del/${id}`)
}
