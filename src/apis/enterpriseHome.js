import http from "@/utils/http";

//企业端首页
export const getHomeInfoAPI = () => {
    return http.get("/enterprise/home/dashboard")
}