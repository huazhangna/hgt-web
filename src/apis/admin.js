import http from '@/utils/http'

/**
 * 管理员系统 API
 */
export const adminAPI = {
  // ========== 数据看板 ==========
  
  /**
   * 获取总览数据看板
   */
  getOverviewDashboard: () => {
    return http.get('/admin/dashboard/overview')
  },
  
  /**
   * 获取求职者统计
   * @param {number} days - 统计天数，默认7天
   */
  getJobseekerStats: (days = 7) => {
    return http.get('/admin/dashboard/jobseeker/stats', { days })
  },
  
  /**
   * 获取招聘者统计
   * @param {number} days - 统计天数，默认7天
   */
  getRecruiterStats: (days = 7) => {
    return http.get('/admin/dashboard/recruiter/stats', { days })
  },
  
  /**
   * 获取职位统计
   * @param {number} days - 统计天数，默认7天
   */
  getPositionStats: (days = 7) => {
    return http.get('/admin/dashboard/position/stats', { days })
  },
  
  /**
   * 获取趋势数据
   * @param {number} days - 统计天数，默认30天
   * @param {string} type - 类型：jobseeker, recruiter, position, application, talent_intention
   */
  getTrendData: (days = 30, type) => {
    const params = { days }
    if (type) {
      params.type = type
    }
    return http.get('/admin/dashboard/trend', params)
  },
  
  /**
   * 获取求职申请统计
   * @param {number} days - 统计天数，默认7天
   */
  getApplicationStats: (days = 7) => {
    return http.get('/admin/dashboard/application/stats', { days })
  },
  
  /**
   * 获取企业人才预约统计
   * @param {number} days - 统计天数，默认7天
   */
  getTalentIntentionStats: (days = 7) => {
    return http.get('/admin/dashboard/talent-intention/stats', { days })
  },
  
  /**
   * 获取职位城市统计
   */
  getPositionCityStats: () => {
    return http.get('/admin/dashboard/position/city/stats')
  },
  
  // ========== 求职者管理 ==========
  
  /**
   * 获取求职者看板数据（兼容旧接口）
   * @deprecated 使用 getJobseekerStats 替代
   */
  getJobseekerDashboard: () => {
    return http.get('/admin/management/jobseeker/dashboard')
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
    return http.get('/admin/management/jobseeker/list', params)
  },
  
  /**
   * 获取求职者详情
   * @param {number} userId - 用户ID
   */
  getJobseekerDetail: (userId) => {
    return http.get(`/admin/management/jobseeker/${userId}/detail`)
  },
  
  // ========== 招聘者管理 ==========
  
  /**
   * 获取招聘者看板数据
   */
  getRecruiterDashboard: () => {
    return http.get('/admin/management/recruiter/dashboard')
  },
  
  /**
   * 获取招聘者列表
   * @param {Object} params - 查询参数
   */
  getRecruiterList: (params) => {
    return http.get('/admin/management/recruiter/list', params)
  },
  
  // ========== 投诉管理 ==========
  
  /**
   * 获取投诉列表
   * @param {Object} params - 查询参数
   */
  getComplaintList: (params) => {
    return http.get('/admin/management/complaint/list', params)
  },
  
  /**
   * 获取投诉详情
   * @param {number} id - 投诉ID
   */
  getComplaintDetail: (id) => {
    return http.get(`/admin/management/complaint/${id}`)
  },
  
  /**
   * 处理投诉
   * @param {number} id - 投诉ID
   * @param {Object} data - 处理数据
   */
  handleComplaint: (id, data) => {
    return http.post(`/admin/management/complaint/${id}/handle`, data)
  },
  
  // ========== 意见反馈 ==========
  
  /**
   * 获取反馈列表
   * @param {Object} params - 查询参数
   */
  getFeedbackList: (params) => {
    return http.get('/admin/management/feedback/list', params)
  },
  
  /**
   * 获取反馈详情
   * @param {number} id - 反馈ID
   */
  getFeedbackDetail: (id) => {
    return http.get(`/admin/management/feedback/${id}`)
  },
  
  /**
   * 处理反馈
   * @param {number} id - 反馈ID
   * @param {Object} data - 处理数据
   */
  handleFeedback: (id, data) => {
    return http.post(`/admin/management/feedback/${id}/handle`, data)
  },
  
  // ========== 客服管理 ==========
  
  /**
   * 获取客服列表
   * @param {Object} params - 查询参数
   */
  getCustomerServiceList: (params) => {
    return http.get('/admin/management/customer-service/list', params)
  },
  
  /**
   * 获取客服详情
   * @param {number} id - 客服ID
   */
  getCustomerServiceDetail: (id) => {
    return http.get(`/admin/management/customer-service/${id}`)
  },
  
  /**
   * 添加客服
   * @param {Object} data - 客服数据
   */
  addCustomerService: (data) => {
    return http.post('/admin/management/customer-service', data)
  },
  
  /**
   * 更新客服信息
   * @param {number} id - 客服ID
   * @param {Object} data - 客服数据
   */
  updateCustomerService: (id, data) => {
    return http.put(`/admin/management/customer-service/${id}`, data)
  },
  
  /**
   * 删除客服
   * @param {number} id - 客服ID
   */
  deleteCustomerService: (id) => {
    return http.delete(`/admin/management/customer-service/${id}`)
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
    return http.post(`/admin/management/user/${userId}/deactivate`, data)
  },
  
  // ========== 角色管理 ==========
  
  /**
   * 获取角色列表
   * @param {Object} params - 查询参数
   */
  getRoles: (params) => {
    return http.get('/admin/roles', params)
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
    return http.get('/admin/permissions')
  },
  
  /**
   * 获取权限树
   */
  getPermissionTree: () => {
    return http.get('/admin/permissions/tree')
  },
  
  /**
   * 创建权限
   * @param {Object} data - 权限数据
   */
  createPermission: (data) => {
    return http.post('/admin/permissions', data)
  },
  
  /**
   * 更新权限
   * @param {number} id - 权限ID
   * @param {Object} data - 权限数据
   */
  updatePermission: (id, data) => {
    return http.put(`/admin/permissions/${id}`, data)
  },
  
  /**
   * 删除权限
   * @param {number} id - 权限ID
   */
  deletePermission: (id) => {
    return http.delete(`/admin/permissions/${id}`)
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
    return http.get('/system/permission/statistics/trend', { days })
  },
  
  /**
   * 获取热门权限
   * @param {number} limit - 数量限制
   */
  getTopPermissions: (limit = 10) => {
    return http.get('/system/permission/statistics/top', { limit })
  },
  
  // ========== 权限审计 ==========
  
  /**
   * 获取权限审计日志
   * @param {Object} params - 查询参数
   */
  getPermissionAuditLogs: (params) => {
    return http.get('/system/permission/statistics/audit/logs', params)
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
    return http.get('/system/dict-admin/items/list', { typeCode })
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
  },
  
  // ========== 账户治理 ==========
  
  /**
   * 获取用户列表（新接口）
   * @param {Object} params - 查询参数
   * @param {string} params.keyword - 关键词
   * @param {string} params.role - 角色
   * @param {number} params.status - 状态
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页数量
   */
  getUserList: (params) => {
    return http.get('/admin/account/users', params)
  },
  
  /**
   * 获取用户详情（新接口）
   * @param {number} userId - 用户ID
   */
  getUserDetail: (userId) => {
    return http.get(`/admin/account/users/${userId}`)
  },
  
  /**
   * 获取用户简历详情（新接口）
   * @param {number} userId - 用户ID
   */
  getUserResume: (userId) => {
    return http.get(`/admin/account/users/${userId}/resume`)
  },
  
  /**
   * 获取用户附件简历列表（新接口）
   * @param {number} userId - 用户ID
   */
  getUserResumeAttachments: (userId) => {
    return http.get(`/admin/account/users/${userId}/resume-attachments`)
  },
  
  /**
   * 下载附件简历（新接口）
   * @param {number} userId - 用户ID
   * @param {number} attachmentId - 附件ID
   * @returns {Promise} 返回文件流
   */
  downloadResumeAttachment: (userId, attachmentId) => {
    return http.get(`/admin/account/users/${userId}/resume-attachments/${attachmentId}/download`, {}, {
      responseType: 'blob',
      maxRedirects: 0 // 不跟随重定向，后端直接返回文件流
    })
  },
  
  /**
   * 更新用户信息（新接口）
   * @param {number} userId - 用户ID
   * @param {Object} data - 用户数据
   */
  updateUserInfo: (userId, data) => {
    return http.put(`/admin/account/users/${userId}`, data)
  },
  
  /**
   * 更新用户状态（启用/禁用）
   * @param {number} userId - 用户ID
   * @param {boolean} enabled - 是否启用
   */
  updateUserStatus: (userId, enabled) => {
    return http.put(`/admin/account/users/${userId}/status`, null, { params: { enabled } })
  },
  
  /**
   * 批量更新用户状态
   * @param {Object} data - { ids: [], enabled: boolean }
   */
  batchUpdateUserStatus: (data) => {
    return http.put('/admin/account/users/batch/status', data)
  },
  
  /**
   * 重置用户密码
   * @param {number} userId - 用户ID
   */
  resetUserPassword: (userId) => {
    return http.put(`/admin/account/users/${userId}/password/reset`)
  },
  
  /**
   * 导出用户列表
   * @param {Object} params - 查询参数
   */
  exportUserList: (params) => {
    return http.get('/admin/account/users/export', params, { responseType: 'blob' })
  },
  
  /**
   * 获取HR列表
   * @param {Object} params - 查询参数
   */
  getHrList: (params) => {
    return http.get('/admin/account/hrs', params)
  },
  
  /**
   * 获取HR详情
   * @param {number} hrId - HR ID
   */
  getHrDetail: (hrId) => {
    return http.get(`/admin/account/hrs/${hrId}`)
  },
  
  /**
   * 更新HR信息
   * @param {number} hrId - HR ID
   * @param {Object} data - HR数据
   */
  updateHrInfo: (hrId, data) => {
    return http.put(`/admin/account/hrs/${hrId}`, data)
  },
  
  /**
   * 获取公司列表
   * @param {Object} params - 查询参数
   */
  getCompanyList: (params) => {
    return http.get('/admin/account/companies', params)
  },
  
  /**
   * 获取公司详情
   * @param {number} companyId - 公司ID
   */
  getCompanyDetail: (companyId) => {
    return http.get(`/admin/account/companies/${companyId}`)
  },
  
  /**
   * 更新公司信息
   * @param {number} companyId - 公司ID
   * @param {Object} data - 公司数据
   */
  updateCompanyInfo: (companyId, data) => {
    return http.put(`/admin/account/companies/${companyId}`, data)
  },
  
  /**
   * 审核公司认证
   * @param {number} companyId - 公司ID
   * @param {boolean} verified - 是否通过
   * @param {string} remark - 备注
   */
  verifyCompany: (companyId, verified, remark) => {
    return http.put(`/admin/account/companies/${companyId}/verify`, null, { 
      params: { verified, remark } 
    })
  },
  
  /**
   * 批量审核公司认证
   * @param {Object} data - { ids: [], verified: boolean }
   */
  batchVerifyCompany: (data) => {
    return http.put('/admin/account/companies/batch/verify', data)
  },
  
  /**
   * 同步公司工商信息
   * @param {number} companyId - 公司ID
   */
  syncCompanyBusinessInfo: (companyId) => {
    return http.post(`/enterprise/company-business-info/sync/${companyId}`)
  },
  
  // ========== 共创管理（项目合作） ==========
  
  /**
   * 分页获取项目合作列表
   * @param {Object} params - 查询参数 {keyword, type, flag, isOpen, page, size}
   */
  getProjectsPage: (params) => {
    return http.get('/admin/collaboration/projects', params)
  },
  
  /**
   * 获取项目合作详情
   * @param {number} projectId - 项目ID
   */
  getProjectDetail: (projectId) => {
    return http.get(`/admin/collaboration/projects/${projectId}`)
  },
  
  /**
   * 更新项目合作信息
   * @param {number} projectId - 项目ID
   * @param {Object} data - 项目数据
   */
  updateProject: (projectId, data) => {
    return http.put(`/admin/collaboration/projects/${projectId}`, data)
  },
  
  /**
   * 删除项目合作
   * @param {number} projectId - 项目ID
   */
  deleteProject: (projectId) => {
    return http.delete(`/admin/collaboration/projects/${projectId}`)
  },
  
  /**
   * 批量删除项目合作
   * @param {Object} data - 批量操作数据 {ids: []}
   */
  batchDeleteProjects: (data) => {
    return http.delete('/admin/collaboration/projects/batch', { data })
  },
  
  /**
   * 更新项目状态（开启/关闭）
   * @param {number} projectId - 项目ID
   * @param {number} isOpen - 状态（1-开启，0-关闭）
   */
  updateProjectStatus: (projectId, isOpen) => {
    return http.put(`/admin/collaboration/projects/${projectId}/status`, null, {
      params: { isOpen }
    })
  },
  
  // ========== 内容管理 ==========
  
  /**
   * 获取广场内容列表
   * @param {Object} params - 查询参数
   */
  getSquareArticleList: (params) => {
    return http.get('/admin/content/square/articles', params)
  },
  
  /**
   * 审核广场内容
   * @param {number} articleId - 文章ID
   * @param {Object} data - 审核数据 { status, remark }
   */
  auditSquareArticle: (articleId, data) => {
    return http.post(`/admin/content/square/articles/${articleId}/audit`, data)
  },
  
  /**
   * 获取职位列表（审核）
   * @param {Object} params - 查询参数
   */
  getPositionAuditList: (params) => {
    return http.get('/admin/content/positions', params)
  },
  
  /**
   * 审核职位
   * @param {number} positionId - 职位ID
   * @param {Object} data - 审核数据 { status, remark }
   */
  auditPosition: (positionId, data) => {
    return http.post(`/admin/content/positions/${positionId}/audit`, data)
  },
  
  /**
   * 获取简历列表（审核）
   * @param {Object} params - 查询参数
   */
  getResumeAuditList: (params) => {
    return http.get('/admin/content/resumes', params)
  },
  
  /**
   * 审核简历
   * @param {number} resumeId - 简历ID
   * @param {Object} data - 审核数据 { status, remark }
   */
  auditResume: (resumeId, data) => {
    return http.post(`/admin/content/resumes/${resumeId}/audit`, data)
  },
  
  /**
   * 获取举报列表
   * @param {Object} params - 查询参数
   */
  getReportList: (params) => {
    return http.get('/admin/content/reports', params)
  },
  
  /**
   * 处理举报
   * @param {number} reportId - 举报ID
   * @param {string} action - 处理动作
   * @param {string} remark - 备注
   */
  handleReport: (reportId, action, remark) => {
    return http.post(`/admin/content/reports/${reportId}/handle`, null, {
      params: { action, remark }
    })
  },
  
  // ========== 客服中心 ==========
  
  /**
   * 获取客服人员列表
   * @param {Object} params - 查询参数
   */
  getCustomerServiceStaffList: (params) => {
    return http.get('/admin/customer-service/staffs', params)
  },
  
  /**
   * 获取客服人员详情
   * @param {number} staffId - 客服ID
   */
  getCustomerServiceStaffDetail: (staffId) => {
    return http.get(`/admin/customer-service/staffs/${staffId}`)
  },
  
  /**
   * 创建客服人员
   * @param {Object} data - 客服人员信息
   */
  createCustomerServiceStaff: (data) => {
    return http.post('/admin/customer-service/staffs', data)
  },
  
  /**
   * 更新客服人员信息
   * @param {number} staffId - 客服ID
   * @param {Object} data - 更新的信息
   */
  updateCustomerServiceStaff: (staffId, data) => {
    return http.put(`/admin/customer-service/staffs/${staffId}`, data)
  },
  
  /**
   * 更新客服人员状态
   * @param {number} staffId - 客服ID
   * @param {string} status - 状态
   */
  updateCustomerServiceStaffStatus: (staffId, status) => {
    return http.put(`/admin/customer-service/staffs/${staffId}/status`, null, {
      params: { status }
    })
  },
  
  /**
   * 删除客服人员
   * @param {number} staffId - 客服ID
   */
  deleteCustomerServiceStaff: (staffId) => {
    return http.delete(`/admin/customer-service/staffs/${staffId}`)
  },
  
  /**
   * 获取会话列表
   * @param {Object} params - 查询参数
   */
  getCustomerServiceSessionList: (params) => {
    return http.get('/admin/customer-service/sessions', params)
  },
  
  /**
   * 获取会话详情
   * @param {number} sessionId - 会话ID
   */
  getCustomerServiceSessionDetail: (sessionId) => {
    return http.get(`/admin/customer-service/sessions/${sessionId}`)
  },
  
  /**
   * 分配会话
   * @param {number} sessionId - 会话ID
   * @param {number} staffId - 客服ID
   */
  assignCustomerServiceSession: (sessionId, staffId) => {
    return http.post(`/admin/customer-service/sessions/${sessionId}/assign`, null, {
      params: { staffId }
    })
  },
  
  /**
   * 关闭会话
   * @param {number} sessionId - 会话ID
   * @param {string} remark - 备注
   */
  closeCustomerServiceSession: (sessionId, remark) => {
    return http.post(`/admin/customer-service/sessions/${sessionId}/close`, null, {
      params: { remark }
    })
  },
  
  /**
   * 获取服务质量统计
   * @param {number} days - 天数，默认7天
   */
  getCustomerServiceStats: (days = 7) => {
    return http.get('/admin/customer-service/stats', { days })
  },
  
  /**
   * 获取客服人员统计
   * @param {number} staffId - 客服ID
   * @param {number} days - 天数，默认30天
   */
  getCustomerServiceStaffStats: (staffId, days = 30) => {
    return http.get(`/admin/customer-service/staffs/${staffId}/stats`, { days })
  },
  
  // ========== 系统通知 ==========
  
  /**
   * 发送系统通知
   * @param {Object} data - 通知数据
   */
  sendNotification: (data) => {
    return http.post('/admin/notification/send', data)
  },
  
  /**
   * 批量发送通知
   * @param {Object} data - 通知数据
   */
  batchSendNotification: (data) => {
    return http.post('/admin/notification/batch-send', data)
  },
  
  /**
   * 获取通知模板列表
   * @param {Object} params - 查询参数
   */
  getNotificationTemplateList: (params) => {
    return http.get('/admin/notification/templates', params)
  },
  
  /**
   * 创建通知模板
   * @param {Object} data - 模板数据
   */
  createNotificationTemplate: (data) => {
    return http.post('/admin/notification/templates', data)
  },
  
  /**
   * 更新通知模板
   * @param {number} templateId - 模板ID
   * @param {Object} data - 模板数据
   */
  updateNotificationTemplate: (templateId, data) => {
    return http.put(`/admin/notification/templates/${templateId}`, data)
  },
  
  /**
   * 删除通知模板
   * @param {number} templateId - 模板ID
   */
  deleteNotificationTemplate: (templateId) => {
    return http.delete(`/admin/notification/templates/${templateId}`)
  },
  
  /**
   * 获取通知历史记录
   * @param {Object} params - 查询参数
   */
  getNotificationHistory: (params) => {
    return http.get('/admin/notification/history', params)
  },
  
  // ========== CMS管理 ==========
  
  /**
   * 获取主页内容
   */
  getHomeContent: () => {
    return http.get('/admin/cms/home')
  },
  
  /**
   * 更新主页内容
   * @param {Object} data - 内容数据
   */
  updateHomeContent: (data) => {
    return http.put('/admin/cms/home', data)
  },
  
  // ========== 首页管理 ==========
  
  /**
   * 获取所有功能模块
   */
  getAllFunctionModules: () => {
    return http.get('/admin/home/function-modules/all')
  },
  
  /**
   * 创建功能模块
   * @param {Object} data - 功能模块数据
   */
  createFunctionModule: (data) => {
    return http.post('/admin/home/function-modules', data)
  },
  
  /**
   * 更新功能模块
   * @param {number} id - 功能模块ID
   * @param {Object} data - 功能模块数据
   */
  updateFunctionModule: (id, data) => {
    return http.put(`/admin/home/function-modules/${id}`, data)
  },
  
  /**
   * 删除功能模块
   * @param {number} id - 功能模块ID
   */
  deleteFunctionModule: (id) => {
    return http.delete(`/admin/home/function-modules/${id}`)
  },
  
  /**
   * 获取所有产品优势
   */
  getAllProductAdvantages: () => {
    return http.get('/admin/home/product-advantages/all')
  },
  
  /**
   * 创建产品优势
   * @param {Object} data - 产品优势数据
   */
  createProductAdvantage: (data) => {
    return http.post('/admin/home/product-advantages', data)
  },
  
  /**
   * 更新产品优势
   * @param {number} id - 产品优势ID
   * @param {Object} data - 产品优势数据
   */
  updateProductAdvantage: (id, data) => {
    return http.put(`/admin/home/product-advantages/${id}`, data)
  },
  
  /**
   * 删除产品优势
   * @param {number} id - 产品优势ID
   */
  deleteProductAdvantage: (id) => {
    return http.delete(`/admin/home/product-advantages/${id}`)
  },
  
  /**
   * 分页查询成功案例
   * @param {Object} params - 查询参数 {page, count}
   */
  getSuccessCasePage: (params) => {
    return http.get('/admin/home/success-cases/page', params)
  },
  
  /**
   * 创建成功案例
   * @param {Object} data - 成功案例数据
   */
  createSuccessCase: (data) => {
    return http.post('/admin/home/success-cases', data)
  },
  
  /**
   * 更新成功案例
   * @param {number} id - 成功案例ID
   * @param {Object} data - 成功案例数据
   */
  updateSuccessCase: (id, data) => {
    return http.put(`/admin/home/success-cases/${id}`, data)
  },
  
  /**
   * 删除成功案例
   * @param {number} id - 成功案例ID
   */
  deleteSuccessCase: (id) => {
    return http.delete(`/admin/home/success-cases/${id}`)
  },
  
  /**
   * 分页查询优秀企业
   * @param {Object} params - 查询参数 {page, count}
   */
  getExcellentCompanyPage: (params) => {
    return http.get('/admin/home/excellent-companies/page', params)
  },
  
  /**
   * 创建优秀企业
   * @param {Object} data - 优秀企业数据
   */
  createExcellentCompany: (data) => {
    return http.post('/admin/home/excellent-companies', data)
  },
  
  /**
   * 更新优秀企业
   * @param {number} id - 优秀企业ID
   * @param {Object} data - 优秀企业数据
   */
  updateExcellentCompany: (id, data) => {
    return http.put(`/admin/home/excellent-companies/${id}`, data)
  },
  
  /**
   * 删除优秀企业
   * @param {number} id - 优秀企业ID
   */
  deleteExcellentCompany: (id) => {
    return http.delete(`/admin/home/excellent-companies/${id}`)
  },
  
  /**
   * 获取轮播图列表
   * @param {Object} params - 查询参数
   */
  getBannerList: (params) => {
    return http.get('/admin/cms/banners', params)
  },
  
  /**
   * 创建轮播图
   * @param {Object} data - 轮播图数据
   */
  createBanner: (data) => {
    return http.post('/admin/cms/banners', data)
  },
  
  /**
   * 更新轮播图
   * @param {number} bannerId - 轮播图ID
   * @param {Object} data - 轮播图数据
   */
  updateBanner: (bannerId, data) => {
    return http.put(`/admin/cms/banners/${bannerId}`, data)
  },
  
  /**
   * 删除轮播图
   * @param {number} bannerId - 轮播图ID
   */
  deleteBanner: (bannerId) => {
    return http.delete(`/admin/cms/banners/${bannerId}`)
  },
  
  /**
   * 获取公告列表
   * @param {Object} params - 查询参数
   */
  getAnnouncementList: (params) => {
    return http.get('/admin/cms/announcements', params)
  },
  
  /**
   * 创建公告
   * @param {Object} data - 公告数据
   */
  createAnnouncement: (data) => {
    return http.post('/admin/cms/announcements', data)
  },
  
  /**
   * 更新公告
   * @param {number} announcementId - 公告ID
   * @param {Object} data - 公告数据
   */
  updateAnnouncement: (announcementId, data) => {
    return http.put(`/admin/cms/announcements/${announcementId}`, data)
  },
  
  /**
   * 删除公告
   * @param {number} announcementId - 公告ID
   */
  deleteAnnouncement: (announcementId) => {
    return http.delete(`/admin/cms/announcements/${announcementId}`)
  },
  
  // ========== 系统设置 ==========
  
  /**
   * 获取系统信息
   */
  getSystemInfo: () => {
    return http.get('/admin/system/info')
  },
  
  // ========== 外部接口调用记录 ==========
  
  /**
   * 分页查询外部接口调用记录
   * @param {Object} params - 查询参数
   * @param {string} params.provider - 接口提供商
   * @param {string} params.apiType - API类型
   * @param {number} params.userId - 用户ID
   * @param {boolean} params.success - 是否成功
   * @param {string} params.startTime - 开始时间
   * @param {string} params.endTime - 结束时间
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页数量
   */
  getExternalApiLogs: (params) => {
    return http.get('/admin/system/external-api-log/page', params)
  },
  
  /**
   * 获取外部接口调用记录详情
   * @param {number} id - 记录ID
   */
  getExternalApiLogDetail: (id) => {
    return http.get(`/admin/system/external-api-log/${id}`)
  },
  
  /**
   * 获取外部接口调用统计信息
   * @param {Object} params - 查询参数
   * @param {string} params.provider - 接口提供商
   * @param {string} params.apiType - API类型
   * @param {string} params.startTime - 开始时间
   * @param {string} params.endTime - 结束时间
   */
  getExternalApiLogStatistics: (params) => {
    return http.get('/admin/system/external-api-log/statistics', params)
  },
  
  /**
   * 获取缓存统计
   */
  getCacheStats: () => {
    return http.get('/admin/system/cache/stats')
  },
  
  /**
   * 清除指定缓存
   * @param {string} key - 缓存key
   */
  clearCache: (key) => {
    return http.delete(`/admin/system/cache/${key}`)
  },
  
  /**
   * 清除所有缓存
   */
  clearAllCache: () => {
    return http.delete('/admin/system/cache/all')
  },
  
  /**
   * 获取系统监控数据
   */
  getSystemMonitor: () => {
    return http.get('/admin/system/monitor')
  },
  
  /**
   * 获取日志列表
   * @param {Object} params - 查询参数
   */
  getLogList: (params) => {
    return http.get('/admin/system/logs', params)
  },
  
  /**
   * 导出日志
   * @param {Object} params - 查询参数
   */
  exportLogs: (params) => {
    return http.get('/admin/system/logs/export', params, { responseType: 'blob' })
  },
  
  /**
   * 获取部署信息
   */
  getDeployInfo: () => {
    return http.get('/admin/system/deploy/info')
  },
  
  // ========== OBS管理 ==========
  
  /**
   * 获取OBS配置
   */
  getObsConfig: () => {
    return http.get('/admin/obs/config')
  },
  
  /**
   * 更新OBS配置
   * @param {Object} data - 配置数据
   */
  updateObsConfig: (data) => {
    return http.put('/admin/obs/config', data)
  },
  
  /**
   * 获取OBS文件列表（从OBS存储桶查询）
   * @param {Object} params - 查询参数 {prefix, keyword, page, size}
   */
  getObsFileList: (params) => {
    return http.get('/admin/obs/files', params)
  },
  
  /**
   * 获取数据库文件列表（从数据库查询）
   * @param {Object} params - 查询参数 {prefix, keyword, page, size}
   */
  getDatabaseFileList: (params) => {
    return http.get('/admin/obs/files/database', params)
  },
  
  /**
   * 删除文件
   * @param {string} fileKey - 文件key
   */
  deleteObsFile: (fileKey) => {
    return http.delete(`/admin/obs/files/${encodeURIComponent(fileKey)}`)
  },
  
  /**
   * 批量删除文件
   * @param {Array<string>} fileKeys - 文件key列表
   */
  batchDeleteObsFiles: (fileKeys) => {
    return http.delete('/admin/obs/files/batch', { data: fileKeys })
  },
  
  /**
   * 获取存储统计
   */
  getObsStorageStats: () => {
    return http.get('/admin/obs/stats')
  },
  
  // ========== 菜单管理 ==========
  
  /**
   * 获取菜单树
   */
  getMenuTree: () => {
    return http.get('/admin/menu/tree')
  },
  
  /**
   * 获取菜单列表
   */
  getMenuList: () => {
    return http.get('/admin/menu/list')
  },
  
  /**
   * 获取菜单详情
   * @param {number} menuId - 菜单ID
   */
  getMenuDetail: (menuId) => {
    return http.get(`/admin/menu/${menuId}`)
  },
  
  /**
   * 创建菜单
   * @param {Object} data - 菜单数据
   */
  createMenu: (data) => {
    return http.post('/admin/menu', data)
  },
  
  /**
   * 更新菜单
   * @param {number} menuId - 菜单ID
   * @param {Object} data - 菜单数据
   */
  updateMenu: (menuId, data) => {
    return http.put(`/admin/menu/${menuId}`, data)
  },
  
  /**
   * 删除菜单
   * @param {number} menuId - 菜单ID
   */
  deleteMenu: (menuId) => {
    return http.delete(`/admin/menu/${menuId}`)
  },
  
  /**
   * 更新菜单排序
   * @param {Array<number>} menuIds - 菜单ID列表（按排序顺序）
   */
  updateMenuSort: (menuIds) => {
    return http.put('/admin/menu/sort', menuIds)
  },
  
  // ========== 统计分析 ==========
  
  /**
   * 获取用户注册趋势
   * @param {Object} params - 查询参数 { startDate, endDate, granularity }
   */
  getUserRegisterTrend: (params) => {
    return http.get('/admin/statistics/user/register-trend', params)
  },
  
  /**
   * 获取职位发布趋势
   * @param {Object} params - 查询参数 { startDate, endDate, granularity }
   */
  getPositionPublishTrend: (params) => {
    return http.get('/admin/statistics/position/publish-trend', params)
  },
  
  /**
   * 获取申请趋势
   * @param {Object} params - 查询参数 { startDate, endDate, granularity }
   */
  getApplicationTrend: (params) => {
    return http.get('/admin/statistics/application/trend', params)
  },
  
  /**
   * 获取行业分布统计
   */
  getIndustryDistribution: () => {
    return http.get('/admin/statistics/industry/distribution')
  },
  
  /**
   * 获取地区分布统计
   */
  getRegionDistribution: () => {
    return http.get('/admin/statistics/region/distribution')
  },
  
  /**
   * 获取活跃度统计
   * @param {Object} params - 查询参数 { startDate, endDate }
   */
  getActivityStatistics: (params) => {
    return http.get('/admin/statistics/activity', params)
  },
  
  // ========== 职位分类管理 ==========
  
  /**
   * 获取分类树
   */
  getCategoryTree: () => {
    return http.get('/recruitment/position-categories/tree')
  },
  
  /**
   * 获取分类列表（分页）
   * @param {Object} params - 查询参数
   */
  getCategoryList: (params) => {
    return http.get('/recruitment/position-categories/page', params)
  },
  
  /**
   * 获取分类详情
   * @param {number} categoryId - 分类ID
   */
  getCategoryDetail: (categoryId) => {
    return http.get(`/recruitment/position-categories/${categoryId}`)
  },
  
  /**
   * 创建分类
   * @param {Object} data - 分类数据
   */
  createCategory: (data) => {
    return http.post('/recruitment/position-categories', data)
  },
  
  /**
   * 更新分类
   * @param {number} categoryId - 分类ID
   * @param {Object} data - 分类数据
   */
  updateCategory: (categoryId, data) => {
    return http.put(`/recruitment/position-categories/${categoryId}`, data)
  },
  
  /**
   * 删除分类
   * @param {number} categoryId - 分类ID
   */
  deleteCategory: (categoryId) => {
    return http.delete(`/recruitment/position-categories/${categoryId}`)
  },
  
  /**
   * 搜索分类
   * @param {string} keyword - 关键词
   */
  searchCategories: (keyword) => {
    return http.get('/recruitment/position-categories/search', { keyword })
  },
  
  /**
   * 更新分类排序
   * @param {Array<number>} categoryIds - 分类ID列表（按排序顺序）
   */
  updateCategorySort: (categoryIds) => {
    return http.put('/recruitment/position-categories/sort', categoryIds)
  },
  
  /**
   * 检查分类名称是否存在
   * @param {string} name - 分类名称
   * @param {number} excludeId - 排除的ID（编辑时使用）
   */
  checkCategoryName: (name, excludeId) => {
    return http.get('/recruitment/position-categories/check-name', { 
      params: { name, excludeId } 
    })
  },
  
  /**
   * 检查分类编码是否存在
   * @param {string} code - 分类编码
   * @param {number} excludeId - 排除的ID（编辑时使用）
   */
  checkCategoryCode: (code, excludeId) => {
    return http.get('/recruitment/position-categories/check-code', { 
      params: { code, excludeId } 
    })
  },
  
  // ========== 登录日志管理 ==========
  
  /**
   * 分页查询登录日志列表
   * @param {Object} params - 查询参数
   */
  getLoginLogList: (params) => {
    return http.get('/admin/login-logs', params)
  },
  
  /**
   * 获取登录日志详情
   * @param {number} logId - 日志ID
   */
  getLoginLogDetail: (logId) => {
    return http.get(`/admin/login-logs/${logId}`)
  },
  
  /**
   * 获取登录统计信息
   * @param {Object} params - 查询参数（startTime, endTime）
   */
  getLoginStatistics: (params) => {
    return http.get('/admin/login-logs/statistics', params)
  },
  
  /**
   * 清理旧日志
   * @param {string} beforeTime - 指定时间之前的日志将被清理
   */
  cleanOldLogs: (beforeTime) => {
    return http.delete('/admin/login-logs/clean', { beforeTime })
  },

  // ========== 会话管理 ==========

  /**
   * 获取会话列表
   * @param {Object} params - 查询参数
   */
  getConversations: (params) => {
    return http.get('/admin/communication/conversations/page', params)
  },

  /**
   * 获取会话详情
   * @param {string} conversationId - 会话ID
   */
  getConversationDetail: (conversationId) => {
    return http.get(`/admin/communication/conversations/${conversationId}`)
  },

  /**
   * 获取会话统计信息
   * @param {Object} params - 查询参数
   */
  getConversationStatistics: (params) => {
    return http.get('/admin/communication/conversations/statistics', params)
  },

  // ========== 聊天消息管理 ==========

  /**
   * 获取聊天消息列表
   * @param {Object} params - 查询参数
   */
  getChatMessages: (params) => {
    return http.get('/admin/communication/messages/page', params)
  },

  /**
   * 根据会话ID获取聊天消息列表
   * @param {string} conversationId - 会话ID
   * @param {Object} params - 查询参数
   */
  getMessagesByConversation: (conversationId, params) => {
    return http.get(`/admin/communication/messages/conversation/${conversationId}`, params)
  },

  /**
   * 获取消息详情
   * @param {number} messageId - 消息ID
   */
  getMessageDetail: (messageId) => {
    return http.get(`/admin/communication/messages/${messageId}`)
  },

  /**
   * 获取消息统计信息
   * @param {Object} params - 查询参数
   */
  getMessageStatistics: (params) => {
    return http.get('/admin/communication/messages/statistics', params)
  },

  // ========== 百炼模型测试 ==========
  /**
   * 获取百炼模型配置信息
   */
  getBailianConfig: () => {
    return http.get('/admin/bailian/config')
  },

  /**
   * 测试百炼模型聊天
   * @param {Object} data - 测试数据
   */
  testBailianChat: (data) => {
    return http.post('/admin/bailian/test/chat', data)
  },

  /**
   * 测试百炼模型自定义请求
   * @param {Object} data - 测试数据
   */
  testBailianCustom: (data) => {
    return http.post('/admin/bailian/test/custom', data)
  },

  /**
   * 测试职位描述生成
   * @param {Object} data - 测试数据
   */
  testBailianPositionDescription: (data) => {
    return http.post('/admin/bailian/test/position-description', data)
  },

  /**
   * 测试职位要求生成
   * @param {Object} data - 测试数据
   */
  testBailianPositionRequirement: (data) => {
    return http.post('/admin/bailian/test/position-requirement', data)
  },

  // ========== 路径角色映射管理 ==========
  
  /**
   * 分页查询路径角色映射列表
   * @param {Object} params - 查询参数
   * @param {string} params.pathPattern - 路径模式（模糊查询）
   * @param {string} params.httpMethod - HTTP方法
   * @param {string} params.requiredRole - 需要的角色编码
   * @param {number} params.matchType - 匹配类型（1-前缀匹配，2-精确匹配，3-正则匹配）
   * @param {number} params.status - 状态（0-禁用，1-启用）
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页数量
   */
  getPathRoleMappingList: (params) => {
    return http.get('/admin/path-role-mapping/list', params)
  },
  
  /**
   * 获取路径角色映射详情
   * @param {number} id - 映射ID
   */
  getPathRoleMappingDetail: (id) => {
    return http.get(`/admin/path-role-mapping/${id}`)
  },
  
  /**
   * 创建路径角色映射
   * @param {Object} data - 路径角色映射数据
   */
  createPathRoleMapping: (data) => {
    return http.post('/admin/path-role-mapping', data)
  },
  
  /**
   * 更新路径角色映射
   * @param {number} id - 映射ID
   * @param {Object} data - 路径角色映射数据
   */
  updatePathRoleMapping: (id, data) => {
    return http.put(`/admin/path-role-mapping/${id}`, data)
  },
  
  /**
   * 删除路径角色映射
   * @param {number} id - 映射ID
   */
  deletePathRoleMapping: (id) => {
    return http.delete(`/admin/path-role-mapping/${id}`)
  },
  
  /**
   * 启用/禁用路径角色映射
   * @param {number} id - 映射ID
   * @param {number} status - 状态（0-禁用，1-启用）
   */
  updatePathRoleMappingStatus: (id, status) => {
    return http.put(`/admin/path-role-mapping/${id}/status`, null, { params: { status } })
  },
  
  /**
   * 刷新路径角色映射缓存
   */
  refreshPathRoleMappingCache: () => {
    return http.post('/admin/path-role-mapping/refresh-cache')
  },
  
  /**
   * 获取所有角色列表（用于路径角色映射配置）
   */
  getPathRoleMappingRoles: () => {
    return http.get('/admin/path-role-mapping/roles')
  },
  
  // ========== SQL执行 ==========
  
  /**
   * 执行SQL查询（SELECT语句）
   * @param {string} sql - SQL查询语句
   */
  executeSqlQuery: (sql) => {
    return http.post('/admin/sql/query', { sql })
  },
  
  /**
   * 执行SQL更新（INSERT、UPDATE、DELETE等）
   * @param {string} sql - SQL更新语句
   */
  executeSqlUpdate: (sql) => {
    return http.post('/admin/sql/update', { sql })
  },
  
  /**
   * 执行SQL脚本（多条SQL语句）
   * @param {string} sql - SQL脚本（多条语句用分号分隔）
   */
  executeSqlScript: (sql) => {
    return http.post('/admin/sql/script', { sql })
  },
  
  /**
   * 获取数据库表列表
   */
  getSqlTableList: () => {
    return http.get('/admin/sql/tables')
  },
  
  /**
   * 获取表结构信息
   * @param {string} tableName - 表名
   */
  getSqlTableStructure: (tableName) => {
    return http.get(`/admin/sql/tables/${tableName}/structure`)
  },
  
  /**
   * 获取表数据（分页）
   * @param {string} tableName - 表名
   * @param {number} page - 页码
   * @param {number} size - 每页数量
   */
  getSqlTableData: (tableName, page = 1, size = 10) => {
    return http.get(`/admin/sql/tables/${tableName}/data`, { params: { page, size } })
  },
  
  /**
   * 执行迁移脚本（支持DDL语句）
   * @param {string} sql - SQL迁移脚本（支持CREATE、ALTER、DROP等DDL语句）
   */
  executeSqlMigration: (sql) => {
    return http.post('/admin/sql/migration', { sql })
  },

  // ========== 顾问服务 ==========
  
  /**
   * 获取所有求职申请列表
   * @param {Object} params - 查询参数
   * @param {string} params.status - 申请状态筛选
   * @param {string} params.keyword - 关键词搜索
   * @param {number} params.userId - 求职者ID筛选
   * @param {number} params.positionId - 职位ID筛选
   * @param {number} params.companyId - 公司ID筛选
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页数量
   */
  getConsultantApplications: (params) => {
    return http.get('/admin/consultant/applications/list', params)
  },
  
  /**
   * 获取申请详情
   * @param {number} applicationId - 申请ID
   */
  getConsultantApplicationDetail: (applicationId) => {
    return http.get(`/admin/consultant/applications/${applicationId}`)
  },
  
  /**
   * 获取申请统计信息
   * @param {Object} params - 查询参数
   * @param {string} params.startDate - 开始日期（格式：yyyy-MM-dd）
   * @param {string} params.endDate - 结束日期（格式：yyyy-MM-dd）
   */
  getConsultantApplicationStatistics: (params) => {
    return http.get('/admin/consultant/applications/statistics', params)
  },
  
  /**
   * 获取人才意向记录列表
   * @param {Object} params - 查询参数
   * @param {number} params.recruiterId - 招聘者ID筛选
   * @param {number} params.companyId - 公司ID筛选
   * @param {number} params.talentUserId - 人才ID筛选
   * @param {string} params.intentionType - 意向类型筛选
   * @param {string} params.keyword - 关键词搜索
   * @param {string} params.startDate - 开始日期
   * @param {string} params.endDate - 结束日期
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页数量
   */
  getConsultantTalentIntentions: (params) => {
    return http.get('/admin/consultant/talent-intentions/list', params)
  },
  
  /**
   * 获取意向记录详情
   * @param {number} intentionId - 记录ID
   */
  getConsultantTalentIntentionDetail: (intentionId) => {
    return http.get(`/admin/consultant/talent-intentions/${intentionId}`)
  },
  
  /**
   * 获取意向统计信息
   * @param {Object} params - 查询参数
   * @param {number} params.companyId - 公司ID筛选（可选）
   * @param {string} params.startDate - 开始日期（格式：yyyy-MM-dd）
   * @param {string} params.endDate - 结束日期（格式：yyyy-MM-dd）
   */
  getConsultantTalentIntentionStatistics: (params) => {
    return http.get('/admin/consultant/talent-intentions/statistics', params)
  },
  
  // ========== 配置管理 ==========
  
  /**
   * 获取配置列表
   * @param {Object} params - 查询参数
   * @param {string} params.group - 配置分组（可选）
   * @param {number} params.enabled - 是否启用（可选，1启用，0禁用）
   * @param {string} params.keyword - 关键词搜索（可选）
   */
  getConfigList: (params) => {
    return http.get('/admin/config/list', params)
  },
  
  /**
   * 根据ID获取配置
   * @param {number} id - 配置ID
   */
  getConfigById: (id) => {
    return http.get(`/admin/config/${id}`)
  },
  
  /**
   * 根据键获取配置
   * @param {string} key - 配置键
   */
  getConfigByKey: (key) => {
    return http.get(`/admin/config/key/${key}`)
  },
  
  /**
   * 根据分组获取配置
   * @param {string} group - 配置分组
   */
  getConfigsByGroup: (group) => {
    return http.get(`/admin/config/group/${group}`)
  },
  
  /**
   * 创建配置
   * @param {Object} data - 配置数据
   */
  createConfig: (data) => {
    return http.post('/admin/config', data)
  },
  
  /**
   * 更新配置
   * @param {number} id - 配置ID
   * @param {Object} data - 配置数据
   */
  updateConfig: (id, data) => {
    return http.put(`/admin/config/${id}`, data)
  },
  
  /**
   * 删除配置
   * @param {number} id - 配置ID
   */
  deleteConfig: (id) => {
    return http.delete(`/admin/config/${id}`)
  },
  
  /**
   * 刷新指定配置的缓存
   * @param {string} key - 配置键
   */
  refreshConfigCache: (key) => {
    return http.post(`/admin/config/cache/refresh/${key}`)
  },
  
  /**
   * 刷新所有配置缓存
   */
  refreshAllConfigCache: () => {
    return http.post('/admin/config/cache/refresh-all')
  },
  
  // ========== 企微映射管理 ==========
  
  /**
   * 获取企微映射列表
   * @param {Object} params - 查询参数
   * @param {string} params.keyword - 关键词（用户名、真实姓名、手机号、企微用户ID、企微用户名）
   * @param {number} params.userId - 系统用户ID
   * @param {string} params.wechatUserId - 企微用户ID
   * @param {number} params.status - 状态：0-禁用，1-启用
   * @param {boolean} params.consultantOnly - 是否只查询顾问用户
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页数量
   */
  getWechatMappingList: (params) => {
    return http.get('/admin/wechat-mapping/list', params)
  },
  
  /**
   * 根据ID获取企微映射详情
   * @param {number} id - 映射ID
   */
  getWechatMappingById: (id) => {
    return http.get(`/admin/wechat-mapping/${id}`)
  },
  
  /**
   * 获取顾问用户映射统计
   */
  getConsultantMappingStats: () => {
    return http.get('/admin/wechat-mapping/stats/consultant')
  },
  
  /**
   * 创建企微映射
   * @param {Object} data - 映射数据
   * @param {number} data.userId - 系统用户ID
   * @param {string} data.wechatUserId - 企业微信用户ID
   * @param {string} data.wechatName - 企业微信用户名（可选）
   * @param {number} data.status - 状态：0-禁用，1-启用（默认1）
   */
  createWechatMapping: (data) => {
    return http.post('/admin/wechat-mapping', data)
  },
  
  /**
   * 批量创建企微映射
   * @param {Object} data - 批量映射数据
   * @param {Array} data.mappings - 映射关系列表
   */
  batchCreateWechatMapping: (data) => {
    return http.post('/admin/wechat-mapping/batch', data)
  },
  
  /**
   * 更新企微映射
   * @param {number} id - 映射ID
   * @param {Object} data - 更新数据
   * @param {string} data.wechatUserId - 企业微信用户ID
   * @param {string} data.wechatName - 企业微信用户名（可选）
   * @param {number} data.status - 状态：0-禁用，1-启用
   */
  updateWechatMapping: (id, data) => {
    return http.put(`/admin/wechat-mapping/${id}`, data)
  },
  
  /**
   * 删除企微映射
   * @param {number} id - 映射ID
   */
  deleteWechatMapping: (id) => {
    return http.delete(`/admin/wechat-mapping/${id}`)
  },
  
  /**
   * 批量删除企微映射
   * @param {Array} ids - 映射ID列表
   */
  batchDeleteWechatMapping: (ids) => {
    return http.delete('/admin/wechat-mapping/batch', { data: ids })
  },
  
  /**
   * 启用/禁用企微映射
   * @param {number} id - 映射ID
   * @param {number} status - 状态：0-禁用，1-启用
   */
  updateWechatMappingStatus: (id, status) => {
    return http.put(`/admin/wechat-mapping/${id}/status`, null, { params: { status } })
  },
  
  // ========== 部署记录管理 ==========
  
  /**
   * 获取部署记录列表
   * @param {Object} params - 查询参数
   * @param {number} params.page - 页码
   * @param {number} params.size - 每页数量
   * @param {string} params.deployStatus - 部署状态：SUCCESS, FAILED, ROLLBACK
   * @param {string} params.gitBranch - Git分支
   * @param {string} params.deployHost - 部署服务器
   * @param {string} params.startTime - 开始时间（YYYY-MM-DD）
   * @param {string} params.endTime - 结束时间（YYYY-MM-DD）
   */
  getDeployRecords: (params) => {
    return http.get('/admin/deploy/records', params)
  },
  
  /**
   * 根据ID获取部署记录
   * @param {number} id - 部署记录ID
   */
  getDeployRecordById: (id) => {
    return http.get(`/admin/deploy/record/${id}`)
  },
  
  /**
   * 获取当前部署版本
   */
  getCurrentDeployRecord: () => {
    return http.get('/admin/deploy/current')
  },
  
  /**
   * 根据版本号获取部署记录
   * @param {string} version - 部署版本号
   */
  getDeployRecordByVersion: (version) => {
    return http.get(`/admin/deploy/version/${version}`)
  }
}

