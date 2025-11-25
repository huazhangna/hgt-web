<<<<<<< HEAD
import http from "@/utils/http"
import { toRaw } from 'vue';
=======
import http from '@/utils/http'

/**
 * AI助手API
 */
export const aiAPI = {
  /**
   * 简单AI聊天
   * @param {string} message - 用户消息
   * @param {string} systemPrompt - 系统提示词（可选）
   */
  simpleChat: (message, systemPrompt) => {
    const params = { message }
    if (systemPrompt) {
      params.systemPrompt = systemPrompt
    }
    return http.post('/content/ai/chat/simple', null, { params })
  },
  
  /**
   * AI聊天（完整版）
   * @param {Object} request - 聊天请求对象
   */
  chat: (request) => {
    return http.post('/content/ai/chat', request)
  }
}

>>>>>>> a15859fdf27c9565a09c282f0243ecd2acc44246
