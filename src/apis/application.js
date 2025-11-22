import http from "@/utils/http";

/**
 * 申请职位接口
 * @param {Object} data 
 * @param {number} data.positionId - 职位ID
 * @param {number} data.resumeId - 简历ID
 * @param {string} data.coverLetter - 求职信
 */
export const applyPositionAPI = (data) => {
  return http.post('/user/applications/apply', data);
};

/**
 * 获取用户的申请列表
 */
export const getMyApplicationsAPI = (params) => {
  return http.get('/user/application/list', params);
};

/**
 * 获取申请详情
 * @param {number} applicationId - 申请ID
 */
export const getApplicationDetailAPI = (applicationId) => {
  return http.get(`/user/application/${applicationId}`);
};

