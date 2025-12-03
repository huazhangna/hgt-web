import http from "@/utils/http";

/**
 * 客服系统API
 */
export const customerServiceAPI = {
  // ========== 客服人员管理 ==========
  
  /**
   * 创建客服人员
   */
  createStaff: (data) => 
    http.post('/customer-service/staff/create', data),
  
  /**
   * 获取客服列表
   */
  getStaffList: () => 
    http.get('/customer-service/staff/list'),
  
  /**
   * 获取在线客服列表
   */
  getOnlineStaffList: () => 
    http.get('/customer-service/staff/online-list'),
  
  /**
   * 获取可用客服列表
   */
  getAvailableStaffList: () => 
    http.get('/customer-service/staff/available-list'),
  
  /**
   * 客服上线
   */
  setStaffOnline: (staffId) => 
    http.post(`/customer-service/staff/${staffId}/online`),
  
  /**
   * 客服下线
   */
  setStaffOffline: (staffId) => 
    http.post(`/customer-service/staff/${staffId}/offline`),
  
  /**
   * 根据用户ID获取客服信息
   */
  getStaffByUserId: (userId) => 
    http.get(`/customer-service/staff/by-user/${userId}`),

  // ========== 客服会话管理 ==========
  
  /**
   * 创建客服会话（用户发起咨询）
   */
  createSession: (data) => 
    http.post('/customer-service/session/create', data),
  
  /**
   * 自动分配会话
   * @param {number} sessionId 会话ID
   * @param {number} [staffId] 客服ID（可选，如果提供则分配给指定客服）
   */
  autoAssignSession: (sessionId, staffId) => {
    const url = staffId 
      ? `/customer-service/session/${sessionId}/auto-assign?staffId=${staffId}`
      : `/customer-service/session/${sessionId}/auto-assign`
    return http.post(url)
  },
  
  /**
   * 手动分配会话
   */
  manualAssignSession: (sessionId, staffId) => 
    http.post(`/customer-service/session/${sessionId}/manual-assign?staffId=${staffId}`),
  
  /**
   * 获取等待队列
   */
  getWaitingQueue: (limit = 50) => 
    http.get(`/customer-service/session/queue?limit=${limit}`),
  
  /**
   * 获取客服的会话列表
   */
  getSessionsByStaffId: (staffId, status) => {
    // 构建查询字符串
    const queryString = status ? `?status=${encodeURIComponent(status)}` : '';
    return http.get(`/customer-service/session/staff/${staffId}${queryString}`);
  },
  
  /**
   * 获取用户的会话列表
   */
  getSessionsByUserId: (userId, status) => {
    // 构建查询字符串
    const queryString = status ? `?status=${encodeURIComponent(status)}` : '';
    return http.get(`/customer-service/session/user/${userId}${queryString}`);
  },
  
  /**
   * 关闭会话
   */
  closeSession: (sessionId) => 
    http.post(`/customer-service/session/${sessionId}/close`),
  
  /**
   * 根据会话ID获取会话信息
   */
  getSessionByConversationId: (conversationId) => 
    http.get(`/customer-service/session/conversation/${conversationId}`),
};

