import http from "@/utils/http";

// 提交意见反馈
export const subFeedbackAPI = (data) => {
   return http.post('/communication/feedback', data)
}