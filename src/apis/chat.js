import http from "@/utils/http";

/** 获取用户会话列表 */

// 聊天相关API
export const chatAPI = {
    // 获取当前用户信息
    getCurrentUser: () => 
      http.get('/system/auth/profile'),
    
    // 获取聊天历史记录
    getChatHistory: (conversationId, page = 1, size = 20) => {
      if (!conversationId) {
        return Promise.reject(new Error('会话ID不能为空'));
      }
      return http.get('/communication/chat/history', {
            conversationId,
            page,
            size
        })
      },
    
    // 获取用户会话列表
    getConversations: (userId, status = 'all') => 
      http.get(`/communication/chat/conversations/${userId}`, {
        status
      }),
    
    // 获取用户会话列表 (兼容旧方法)
    getUserConversations: (userId) => 
      http.get(`/communication/chat/conversations/${userId}`),
    
    // 创建或获取会话
    getOrCreateConversation: (userId1, userId2) => 
      http.post('/communication/chat/conversation', { userId1, userId2 }),
    
    // 获取未读消息数量
    getUnreadCount: () => 
      http.get('/communication/chat/unread-count'),
    
    // 标记消息为已读
    markMessagesAsRead: (conversationId, messageIds) => {
      // 确保 messageIds 是数组，并且转换为数字类型
      const ids = Array.isArray(messageIds)
        ? messageIds.map(id => typeof id === 'string' ? parseInt(id) : id)
        : [typeof messageIds === 'string' ? parseInt(messageIds) : messageIds]

      return http.post('/communication/chat/mark-read', {
        conversationId: conversationId,
        messageIds: ids
      })
    },
    
    // 获取在线用户列表
    getOnlineUsers: () => 
      http.get('/communication/chat/online-users'),
    
    // 获取在线用户详细信息
    getOnlineUserDetails: (userIds) => 
      http.post('/communication/chat/online-users/details', userIds),
    
    // 检查用户在线状态
    checkUserOnlineStatus: (userId) => 
      http.get(`/communication/chat/online-users/${userId}/status`),
    
    // 设置用户在线
    setUserOnline: (userId) => 
      http.post(`/communication/chat/online-users/${userId}/online`),
    
    // 设置用户离线
    setUserOffline: (userId) => 
      http.post(`/communication/chat/online-users/${userId}/offline`),
    
    // 搜索聊天记录
    searchChatHistory: (conversationId, keyword, page = 1, size = 20) => 
      http.get('/communication/chat/search', { 
        params: { conversationId, keyword, page, size } 
      }),
    
    // 删除聊天记录
    deleteChatMessage: (messageId) => 
      http.delete(`/communication/chat/message/${messageId}`),
    
    // 获取聊天统计信息
    getChatStats: (userId) => 
      http.get(`/communication/chat/stats/${userId}`),

    //企业端获取在线用户会话列表
    getConversationsList:(page = 1, size = 10) =>
      http.get(`/enterprise/communication/users`, {
        page,
        size
      }),
    
    // 企业端删除会话/申请
    deleteConversationByApplication: (applicationId) =>
      http.delete(`/enterprise/communication/conversation/application/${applicationId}`),
    
  // 发送面试邀请
  sendInterviewInvitation: (applicationId) =>
    http.post(`/application/chat/${applicationId}/interview-invitation`),
  
  // 创建或获取会话（通用接口）
  createConversation: (userId1, userId2) =>
    http.post('/communication/chat/conversation', {
      userId1,
      userId2
    }),

  // ==================== 新增：聊天系统请求接口 ====================

  // 1. 请求简历
  requestResume: (conversationId, requestNote = '') =>
    http.post('/communication/chat/request-resume', {
      conversationId,
      requestNote
    }),

  // 2. 请求手机号
  requestPhone: (conversationId, requestNote = '') =>
    http.post('/communication/chat/request-phone', {
      conversationId,
      requestNote
    }),

  // 3. 邀请面试
  requestInterview: (conversationId, requestNote = '', suggestedTime = '', interviewLocation = '') =>
    http.post('/communication/chat/request-interview', {
      conversationId,
      requestNote,
      suggestedTime,
      interviewLocation
    }),

  // 4. 请求微信
  requestWechat: (conversationId, requestNote = '') =>
    http.post('/communication/chat/request-wechat', {
      conversationId,
      requestNote
    }),

  // 5. 确认请求
  confirmRequest: (requestMessageId, requestType, providedInfo = '', note = '') =>
    http.post('/communication/chat/confirm-request', {
      requestMessageId,
      requestType,
      providedInfo,
      note
    }),

  // 6. 拒绝请求
  rejectRequest: (requestMessageId, requestType, rejectReason = '') =>
    http.post('/communication/chat/reject-request', {
      requestMessageId,
      requestType,
      rejectReason
    }),

  // 7. 交换手机号
  exchangePhone: (conversationId, exchangeNote = '') =>
    http.post('/communication/chat/exchange-phone', {
      conversationId,
      exchangeNote
    }),

  // 8. 交换微信号
  exchangeWechat: (conversationId, exchangeNote = '') =>
    http.post('/communication/chat/exchange-wechat', {
      conversationId,
      exchangeNote
    }),


  // 通过HTTP发送消息（用于AI对话等场景）
  sendMessage: (messageData) =>
    http.post('/customerservice/chat/send-for-ai', messageData),
  
  // 发送消息并获取AI回复（优化接口，整合了消息保存和AI调用）
  sendMessageAndGetAIReply: (messageData) =>
    http.post('/customerservice/chat/send-and-get-ai-reply', messageData),
};
  