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

//职位详情ai帮填
export const aiDescriptionAPI = (positionTitle) => {
  return http.post('/content/ai/position/description?positionTitle='+positionTitle)
}

//任职要求ai帮填
export const aiRequirementAPI = (positionTitle, positionDescription) => {
  return http.post('/content/ai/position/requirement?positionTitle=' + positionTitle + '&positionDescription=' + positionDescription)
}

