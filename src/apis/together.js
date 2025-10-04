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

export const getProjectsLists1 = () => {
    
    return http.post('/entrepreneurial/projects/getProjectsList1')
}

export const getProjectOverviewLists = (name) => {
    
    return http.post('/entrepreneurial/overview/getProjectOverviewList',{name:name})
}