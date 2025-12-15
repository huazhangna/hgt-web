import http from "@/utils/http";

/**
 * 通知相关API
 */
export const notifyAPI = {
    /**
     * 获取用户通知列表
     * @param {Number} userId - 用户ID
     * @param {Boolean} isRead - 是否已读（true-已读，false-未读，不传则查询全部）
     * @returns {Promise}
     */
    getNotifications: (userId, isRead = null) => {
        const params = { userId };
        if (isRead !== null) {
            params.isRead = isRead;
        }
        return http.get('/communication/notifies', params);
    },

    /**
     * 获取用户所有通知
     * @param {Number} userId - 用户ID
     * @returns {Promise}
     */
    getAllNotifications: (userId) => {
        return http.get('/communication/notifies/all', { userId });
    },

    /**
     * 获取未读通知数量
     * @param {Number} userId - 用户ID
     * @returns {Promise}
     */
    getUnreadCount: (userId) => {
        return http.get('/communication/notifies/unread-count', { userId });
    },

    /**
     * 标记所有通知为已读
     * @param {Number} userId - 用户ID
     * @returns {Promise}
     */
    markAllAsRead: (userId) => {
        return http.put('/communication/notifies/mark-all-read', null, { params: { userId } });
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
