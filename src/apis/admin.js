import http from '@/utils/http'

/**
 * 管理员系统 API
 */
export const adminAPI = {
  // ========== 求职者管理 ==========
  
  /**
   * 获取求职者看板数据
   */
  getJobseekerDashboard: () => {
    return http.get('/system/management/jobseeker/dashboard')
  },
  
  /**
   * 获取求职者列表
   * @param {Object} params - 查询参数
   * @param {string} params.keyword - 关键词
   * @param {string} params.region - 地区
   * @param {number} params.gender - 性别
   * @param {string} params.regStart - 注册开始时间
   * @param {string} params.regEnd - 注册结束时间
   * @param {number} params.ageStart - 年龄起始
   * @param {number} params.ageEnd - 年龄结束
   * @param {number} params.page - 页码
   * @param {number} params.count - 每页数量
   */
  getJobseekerList: (params) => {
    return http.get('/system/management/jobseeker/list', params)
  },
  
  /**
   * 获取求职者详情
   * @param {number} userId - 用户ID
   */
  getJobseekerDetail: (userId) => {
    return http.get(`/system/management/jobseeker/${userId}/detail`)
  },
  
  // ========== 招聘者管理 ==========
  
  /**
   * 获取招聘者看板数据
   */
  getRecruiterDashboard: () => {
    return http.get('/system/management/recruiter/dashboard')
  },
  
  /**
   * 获取招聘者列表
   * @param {Object} params - 查询参数
   */
  getRecruiterList: (params) => {
    return http.get('/system/management/recruiter/list', params)
  },
  
  // ========== 投诉管理 ==========
  
  /**
   * 获取投诉列表
   * @param {Object} params - 查询参数
   */
  getComplaintList: (params) => {
    return http.get('/system/management/complaint/list', params)
  },
  
  /**
   * 获取投诉详情
   * @param {number} id - 投诉ID
   */
  getComplaintDetail: (id) => {
    return http.get(`/system/management/complaint/${id}`)
  },
  
  /**
   * 处理投诉
   * @param {number} id - 投诉ID
   * @param {Object} data - 处理数据
   */
  handleComplaint: (id, data) => {
    return http.post(`/system/management/complaint/${id}/handle`, data)
  },
  
  // ========== 意见反馈 ==========
  
  /**
   * 获取反馈列表
   * @param {Object} params - 查询参数
   */
  getFeedbackList: (params) => {
    return http.get('/system/management/feedback/list', params)
  },
  
  /**
   * 获取反馈详情
   * @param {number} id - 反馈ID
   */
  getFeedbackDetail: (id) => {
    return http.get(`/system/management/feedback/${id}`)
  },
  
  /**
   * 处理反馈
   * @param {number} id - 反馈ID
   * @param {Object} data - 处理数据
   */
  handleFeedback: (id, data) => {
    return http.post(`/system/management/feedback/${id}/handle`, data)
  },
  
  // ========== 客服管理 ==========
  
  /**
   * 获取客服列表
   * @param {Object} params - 查询参数
   */
  getCustomerServiceList: (params) => {
    return http.get('/system/management/customer-service/list', params)
  },
  
  /**
   * 获取客服详情
   * @param {number} id - 客服ID
   */
  getCustomerServiceDetail: (id) => {
    return http.get(`/system/management/customer-service/${id}`)
  },
  
  /**
   * 添加客服
   * @param {Object} data - 客服数据
   */
  addCustomerService: (data) => {
    return http.post('/system/management/customer-service', data)
  },
  
  /**
   * 更新客服信息
   * @param {number} id - 客服ID
   * @param {Object} data - 客服数据
   */
  updateCustomerService: (id, data) => {
    return http.put(`/system/management/customer-service/${id}`, data)
  },
  
  /**
   * 删除客服
   * @param {number} id - 客服ID
   */
  deleteCustomerService: (id) => {
    return http.delete(`/system/management/customer-service/${id}`)
  },
  
  // ========== 用户操作 ==========
  
  /**
   * 更新用户信息
   * @param {number} id - 用户ID
   * @param {Object} data - 用户数据
   */
  updateUser: (id, data) => {
    return http.put(`/system/admin/user/${id}`, data)
  },
  
  /**
   * 删除用户
   * @param {number} id - 用户ID
   */
  deleteUser: (id) => {
    return http.delete(`/system/admin/user/${id}`)
  },
  
  /**
   * 重置用户密码
   * @param {number} id - 用户ID
   * @param {Object} data - 密码数据
   */
  resetUserPassword: (id, data) => {
    return http.put(`/system/admin/user/${id}/password`, data)
  },
  
  /**
   * 注销用户账号
   * @param {number} userId - 用户ID
   * @param {Object} data - 注销数据
   */
  deactivateUser: (userId, data) => {
    return http.post(`/system/management/user/${userId}/deactivate`, data)
  },
  
  // ========== 角色管理 ==========
  
  /**
   * 获取角色列表
   * @param {Object} params - 查询参数
   */
  getRoles: (params) => {
    return http.get('/roles', params)
  },
  
  /**
   * 获取角色详情
   * @param {number} roleId - 角色ID
   */
  getRoleDetail: (roleId) => {
    return http.get(`/roles/${roleId}`)
  },
  
  /**
   * 创建角色
   * @param {Object} data - 角色数据
   */
  createRole: (data) => {
    return http.post('/roles', data)
  },
  
  /**
   * 更新角色
   * @param {number} id - 角色ID
   * @param {Object} data - 角色数据
   */
  updateRole: (id, data) => {
    return http.put(`/roles/${id}`, data)
  },
  
  /**
   * 删除角色
   * @param {number} id - 角色ID
   */
  deleteRole: (id) => {
    return http.delete(`/roles/${id}`)
  },
  
  /**
   * 更新角色状态
   * @param {number} roleId - 角色ID
   * @param {number} status - 状态
   */
  updateRoleStatus: (roleId, status) => {
    return http.put(`/roles/${roleId}/status`, null, { params: { status } })
  },
  
  /**
   * 获取角色权限
   * @param {number} roleId - 角色ID
   */
  getRolePermissions: (roleId) => {
    return http.get(`/roles/${roleId}/permissions`)
  },
  
  /**
   * 分配权限给角色
   * @param {number} roleId - 角色ID
   * @param {Object} data - 权限数据 { permissionIds: [] }
   */
  assignPermissions: (roleId, data) => {
    return http.post(`/roles/${roleId}/permissions`, data)
  },
  
  /**
   * 获取角色用户列表
   * @param {number} roleId - 角色ID
   */
  getRoleUsers: (roleId) => {
    return http.get(`/roles/${roleId}/users`)
  },
  
  /**
   * 为用户分配角色
   * @param {Object} data - { userId, roleId }
   */
  assignUserRole: (data) => {
    return http.post('/roles/assign', data)
  },
  
  /**
   * 移除用户角色
   * @param {number} roleId - 角色ID
   * @param {number} userId - 用户ID
   */
  removeUserRole: (roleId, userId) => {
    return http.delete(`/roles/${roleId}/users/${userId}`)
  },
  
  // ========== 权限管理 ==========
  
  /**
   * 获取所有权限
   */
  getPermissions: () => {
    return http.get('/system/permissions')
  },
  
  /**
   * 获取权限树
   */
  getPermissionTree: () => {
    return http.get('/system/permissions/tree')
  },
  
  /**
   * 创建权限
   * @param {Object} data - 权限数据
   */
  createPermission: (data) => {
    return http.post('/system/permissions', data)
  },
  
  /**
   * 更新权限
   * @param {number} id - 权限ID
   * @param {Object} data - 权限数据
   */
  updatePermission: (id, data) => {
    return http.put(`/system/permissions/${id}`, data)
  },
  
  /**
   * 删除权限
   * @param {number} id - 权限ID
   */
  deletePermission: (id) => {
    return http.delete(`/system/permissions/${id}`)
  },
  
  // ========== 权限统计 ==========
  
  /**
   * 获取权限统计概览
   */
  getPermissionStatistics: () => {
    return http.get('/system/permission/statistics/overview')
  },
  
  /**
   * 获取权限使用趋势
   * @param {number} days - 天数
   */
  getPermissionUsageTrend: (days = 7) => {
    return http.get('/system/permission/statistics/trend', { params: { days } })
  },
  
  /**
   * 获取热门权限
   * @param {number} limit - 数量限制
   */
  getTopPermissions: (limit = 10) => {
    return http.get('/system/permission/statistics/top', { params: { limit } })
  },
  
  // ========== 权限审计 ==========
  
  /**
   * 获取权限审计日志
   * @param {Object} params - 查询参数
   */
  getPermissionAuditLogs: (params) => {
    return http.get('/system/permission/audit/logs', { params })
  },
  
  // ========== 字典管理 ==========
  
  /**
   * 获取字典类型列表
   */
  getDictTypes: () => {
    return http.get('/system/dict-admin/types')
  },
  
  /**
   * 获取字典项列表（按类型）
   * @param {string} typeCode - 字典类型编码
   */
  getDictItemsByType: (typeCode) => {
    return http.get(`/system/dict-admin/types/${typeCode}/items`)
  },
  
  /**
   * 获取启用的字典项列表
   * @param {string} typeCode - 字典类型编码
   */
  getEnabledDictItems: (typeCode) => {
    return http.get('/system/dict-admin/items/list', { params: { typeCode } })
  },
  
  /**
   * 创建字典类型
   * @param {Object} data - 字典类型数据
   */
  createDictType: (data) => {
    return http.post('/system/dict-admin/types', data)
  },
  
  /**
   * 更新字典类型
   * @param {number} id - 字典类型ID
   * @param {Object} data - 字典类型数据
   */
  updateDictType: (id, data) => {
    return http.put(`/system/dict-admin/types/${id}`, data)
  },
  
  /**
   * 删除字典类型
   * @param {number} id - 字典类型ID
   */
  deleteDictType: (id) => {
    return http.delete(`/system/dict-admin/types/${id}`)
  },
  
  /**
   * 创建字典项
   * @param {Object} data - 字典项数据
   */
  createDictItem: (data) => {
    return http.post('/system/dict-admin/items', data)
  },
  
  /**
   * 更新字典项
   * @param {number} id - 字典项ID
   * @param {Object} data - 字典项数据
   */
  updateDictItem: (id, data) => {
    return http.put(`/system/dict-admin/items/${id}`, data)
  },
  
  /**
   * 删除字典项
   * @param {number} id - 字典项ID
   */
  deleteDictItem: (id) => {
    return http.delete(`/system/dict-admin/items/${id}`)
  },
  
  /**
   * 清除字典缓存
   */
  clearDictCache: () => {
    return http.post('/system/dict-admin/items/clear-cache')
  }
}

