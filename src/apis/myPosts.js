import http from "@/utils/http"

/** 全部 */
export const allProjects = (userId) => {
    return http.post('/entrepreneurial/all/getAllProjects', {userId : userId})
}

/** 用户端或企业端全部共创项目 */
export const allProjectsByFlag = (userId, flag) => {
    return http.post('/entrepreneurial/all/getAllProjectsByFlag', {userId : userId, flag:flag})
}

/**我的收藏*/ 
export const getMyCollections = (userId) =>{
    return http.post('/entrepreneurial/all/getMyCollection', {userId : userId})
}
