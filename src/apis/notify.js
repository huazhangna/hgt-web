import http from "@/utils/http";

/**
 * 通知相关API
 */
export const notifyAPI = {
    /**
     * 获取用户通知列表
     * @param {Number} userId - 用户ID
     * @param {Boolean} isRead - 是否已读（true-已读，false-未读，不传则查询全部）
     * @param {String} roleType - 角色类型（可选，不传则根据当前用户角色自动过滤）
     * @returns {Promise}
     */
    getNotifications: (userId, isRead = null, roleType = null) => {
        const params = { userId };
        if (isRead !== null) {
            params.isRead = isRead;
        }
        if (roleType) {
            params.roleType = roleType;
        }
        return http.get('/communication/notifies', params);
    },

    /**
     * 获取用户所有通知
     * @param {Number} userId - 用户ID
     * @param {String} clientType - 客户端类型（可选，JOBSEEKER/RECRUITER/ADMIN，不传则根据当前用户角色自动映射）
     * @param {String} roleType - 角色类型（可选，兼容旧接口，优先使用 clientType）
     * @returns {Promise}
     */
    getAllNotifications: (userId, clientType = null, roleType = null) => {
        const params = { userId };
        if (clientType) {
            params.clientType = clientType;
        } else if (roleType) {
            params.roleType = roleType;
        }
        return http.get('/communication/notifies/all', params);
    },

    /**
     * 获取未读通知数量
     * @param {Number} userId - 用户ID
     * @param {String} clientType - 客户端类型（可选，JOBSEEKER/RECRUITER/ADMIN，不传则根据当前用户角色自动映射）
     * @param {String} roleType - 角色类型（可选，兼容旧接口，优先使用 clientType）
     * @returns {Promise}
     */
    getUnreadCount: (userId, clientType = null, roleType = null) => {
        const params = { userId };
        if (clientType) {
            params.clientType = clientType;
        } else if (roleType) {
            params.roleType = roleType;
        }
        return http.get('/communication/notifies/unread-count', params);
    },

    /**
     * 标记所有通知为已读
     * @param {Number} userId - 用户ID
     * @param {String} clientType - 客户端类型（可选，JOBSEEKER/RECRUITER/ADMIN，不传则根据当前用户角色自动映射）
     * @param {String} roleType - 角色类型（可选，兼容旧接口，优先使用 clientType）
     * @returns {Promise}
     */
    markAllAsRead: (userId, clientType = null, roleType = null) => {
        const params = { userId };
        if (clientType) {
            params.clientType = clientType;
        } else if (roleType) {
            params.roleType = roleType;
        }
        return http.put('/communication/notifies/mark-all-read', null, { params });
    },

    /**
     * 标记指定通知为已读
     * @param {Number} notifyId - 通知ID
     * @returns {Promise}
     */
    markAsRead: (notifyId) => {
        return http.put(`/communication/notifies/${notifyId}/mark-read`);
    },

    /**
     * 批量标记通知为已读
     * @param {Number} userId - 用户ID
     * @param {Array<Number>} notifyIds - 通知ID列表
     * @returns {Promise}
     */
    batchMarkAsRead: (userId, notifyIds) => {
        return http.put('/communication/notifies/batch-mark-read', notifyIds, { params: { userId } });
    }
};
