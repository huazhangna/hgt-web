import http from "@/utils/http"

/** 全部 */
export const allProjects = (userId) => {
    return http.post('/entrepreneurial/all/getAllProjects', {userId : userId})
}

/**我的收藏*/ 
export const getMyCollections = (userId) =>{
    return http.post('/entrepreneurial/all/getMyCollection', {userId : userId})
}
