import http from "@/utils/http"

/** 获取类别 */
export const getTypies = (ssid) => {
    console.log("ssid:", ssid)
    return http.post('/typies/findBySsid', ssid)
}

/** 获取合作项目列表 */
export const getProjectsLists = (name) => {
    console.log("nname", name)
    return http.post('/entrepreneurial/projects/getProjectsList',{name:name})
}

/** 根据项目标题搜索 */
export const getProjectsListsByTitle = (name,type) => {
    console.log("nname", name)
    if(type == "cooperation"){
        return http.post('/entrepreneurial/projects/getProjectsListByTitle',{keyword:name})
    }
    if(type == "business"){
        return http.post('/entrepreneurial/overview/getProjectOverviewListByName',{keyword:name})
    }
}

/** 获取合作项目列表 */
export const getProjectsListsByUserId = (userId) => {
    //  console.log("nname", name)
      return http.post('/entrepreneurial/projects/getProjectsListByUserId',{userId:userId})
  }

/** 用户端或企业端获取合作项目列表 */
export const getProjectsListsByFlagUserId = (userId, flag) => {
  //  console.log("nname", name)
    return http.post('/entrepreneurial/projects/getProjectsListByFlagUserId',{userId:userId, flag:flag})
}

export const getProjectsLists1 = () => {
    
    return http.post('/entrepreneurial/projects/getProjectsList1')
}

/** 获取创业空间列表 */
export const getProjectOverviewLists = (name) => {
    
    return http.post('/entrepreneurial/overview/getProjectOverviewList',{name:name})
}


/** 获取我的创业空间列表 */
export const getProjectOverviewListsByUserId = (userId) => {
    
    return http.post('/entrepreneurial/overview/getProjectOverviewListByUserId',{userId:userId})
}

/** 用户端或企业端获取我的创业空间列表 */
export const getProjectOverviewListsByFlagUserId = (userId, flag) => {
    
    return http.post('/entrepreneurial/overview/getProjectOverviewListByFlagUserId',{userId:userId, flag:flag})
}