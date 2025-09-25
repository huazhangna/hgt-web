import http from "@/utils/http";

/** 获取用户会话列表 */
export const getChatAPI = (userId) => {
    return http.get('/communication/chat/conversations/'+userId)
}


