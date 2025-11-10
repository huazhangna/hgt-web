import http from "@/utils/http"

export const getSquareUserInfo = () => {
    return http.get('/square/userInfo/detail')
}