<template>
    <el-drawer 
        v-model="drawerVisible" 
        title="系统通知" 
        size="500px"
        :before-close="handleClose"
        class="notify-drawer"
    >
        <template #default>
            <div class="notify-container">
                <!-- 操作栏 -->
                <div class="notify-actions">
                    <el-button 
                        type="primary" 
                        link 
                        @click="handleMarkAllRead"
                        :disabled="unreadCount === 0"
                    >
                        全部标记为已读
                    </el-button>
                    <el-button 
                        type="primary" 
                        link 
                        @click="handleRefresh"
                    >
                        刷新
                    </el-button>
                </div>

                <!-- 通知列表 -->
                <div class="notify-list" v-loading="loading">
                    <div v-if="notifications.length === 0" class="empty-state">
                        <el-empty description="暂无通知" />
                    </div>
                    <div 
                        v-for="item in notifications" 
                        :key="item.id"
                        class="notify-item"
                        :class="{ 'unread': !item.isRead }"
                        @click="handleItemClick(item)"
                    >
                        <div class="notify-item-content">
                            <div class="notify-header">
                                <el-tag 
                                    :type="getTypeTag(item.type)" 
                                    size="small"
                                    class="notify-type"
                                >
                                    {{ getTypeText(item.type) }}
                                </el-tag>
                                <span class="notify-time">{{ formatTime(item.createTime) }}</span>
                            </div>
                            <div class="notify-title">{{ item.title || '系统通知' }}</div>
                            <div class="notify-content">{{ item.content }}</div>
                            <div v-if="item.link" class="notify-link">
                                <el-link 
                                    :href="item.link" 
                                    type="primary" 
                                    @click.stop="handleLinkClick(item)"
                                >
                                    查看详情 →
                                </el-link>
                            </div>
                        </div>
                        <div v-if="!item.isRead" class="unread-dot"></div>
                    </div>
                </div>

                <!-- 加载更多 -->
                <div v-if="hasMore" class="load-more">
                    <el-button 
                        type="primary" 
                        link 
                        @click="loadMore"
                        :loading="loadingMore"
                    >
                        加载更多
                    </el-button>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { ref, watch, onMounted, computed } from 'vue';
import { notifyAPI } from '@/apis/notify';
import { useUserStore } from '@/stores/user';
import { ElMessage } from 'element-plus';
import { formatDate } from '@/utils/export';

const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['update:modelValue', 'unreadCountChange']);

const drawerVisible = computed({
    get: () => props.modelValue,
    set: (val) => emit('update:modelValue', val)
});

const userStore = useUserStore();
const loading = ref(false);
const loadingMore = ref(false);
const notifications = ref([]);
const unreadCount = ref(0);
const hasMore = ref(false);
const currentPage = ref(1);
const pageSize = ref(20);

// 获取用户ID
const getUserId = () => {
    const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id;
 //   console.log('获取用户ID:', { userId, userInfo: userStore.userInfo });
    return userId;
};

// 获取当前角色类型
const getCurrentRoleType = () => {
    // 优先从 currentRole 获取，如果没有则从 userInfo 获取
    const roleType = userStore.currentRole || 
                     userStore.userInfo?.currentRole || 
                     userStore.userInfo?.user?.currentRole;
 //   console.log('获取当前角色类型:', { roleType, currentRole: userStore.currentRole });
    return roleType;
};

// 将角色类型映射到客户端类型
const mapRoleToClientType = (roleType) => {
    if (!roleType) return null;
    const role = roleType.toUpperCase();
    // JOBSEEKER -> JOBSEEKER
    if (role === 'JOBSEEKER' || role === 'ROLE_JOBSEEKER') {
        return 'JOBSEEKER';
    }
    // RECRUITER -> RECRUITER
    if (role === 'RECRUITER' || role === 'ROLE_RECRUITER') {
        return 'RECRUITER';
    }
    // ADMIN, CONSULTANT, SUPPORT -> ADMIN
    if (role === 'ADMIN' || role === 'ROLE_ADMIN' ||
        role === 'CONSULTANT' || role === 'ROLE_CONSULTANT' ||
        role === 'SUPPORT' || role === 'ROLE_SUPPORT') {
        return 'ADMIN';
    }
    return null;
};

// 获取当前客户端类型
const getCurrentClientType = () => {
    const roleType = getCurrentRoleType();
    return mapRoleToClientType(roleType);
};

// 获取通知列表
const fetchNotifications = async (isLoadMore = false) => {
    const userId = getUserId();
    if (!userId) {
        ElMessage.warning('请先登录');
        return;
    }

    try {
        if (isLoadMore) {
            loadingMore.value = true;
        } else {
            loading.value = true;
        }

        const clientType = getCurrentClientType();
        const res = await notifyAPI.getAllNotifications(userId, clientType);
        console.log('获取通知列表响应:', res, { userId, clientType });
        if (res.code === 200) {
            const data = res.data || [];
            console.log('通知列表数据:', data);
            if (isLoadMore) {
                notifications.value = [...notifications.value, ...data];
            } else {
                notifications.value = data;
            }
            // 更新未读数量
            updateUnreadCount();
        } else {
            console.error('获取通知列表失败:', res);
            ElMessage.error(res.message || '获取通知列表失败');
        }
    } catch (error) {
        console.error('获取通知列表失败:', error);
        ElMessage.error('获取通知列表失败: ' + (error.message || '未知错误'));
    } finally {
        loading.value = false;
        loadingMore.value = false;
    }
};

// 更新未读数量
const updateUnreadCount = async () => {
    const userId = getUserId();
    if (!userId) return;

    try {
        const clientType = getCurrentClientType();
        const res = await notifyAPI.getUnreadCount(userId, clientType);
        if (res.code === 200) {
            unreadCount.value = res.data || 0;
            emit('unreadCountChange', unreadCount.value);
        }
    } catch (error) {
        console.error('获取未读数量失败:', error);
    }
};

// 标记所有为已读
const handleMarkAllRead = async () => {
    const userId = getUserId();
    if (!userId) return;

    try {
        const roleType = getCurrentRoleType();
        const res = await notifyAPI.markAllAsRead(userId, roleType);
        if (res.code === 200) {
            ElMessage.success('已全部标记为已读');
            // 更新列表
            await fetchNotifications();
            // 更新未读数量
            await updateUnreadCount();
        } else {
            ElMessage.error(res.message || '标记失败');
        }
    } catch (error) {
        console.error('标记失败:', error);
        ElMessage.error('标记失败');
    }
};

// 点击通知项
const handleItemClick = async (item) => {
    // 如果未读，标记为已读
    if (!item.isRead) {
        try {
            const res = await notifyAPI.markAsRead(item.id);
            if (res.code === 200) {
                item.isRead = true;
                await updateUnreadCount();
            }
        } catch (error) {
            console.error('标记已读失败:', error);
        }
    }

    // 如果有链接，跳转
    if (item.link) {
        handleLinkClick(item);
    }
};

// 点击链接
const handleLinkClick = (item) => {
    if (item.linkType === 'PAGE') {
        // 内部页面，使用路由跳转
        // 这里可以根据 link 的内容进行路由跳转
        console.log('跳转到内部页面:', item.link);
    } else {
        // 外部链接，新窗口打开
        window.open(item.link, '_blank');
    }
};

// 刷新
const handleRefresh = () => {
    fetchNotifications();
};

// 加载更多
const loadMore = () => {
    currentPage.value++;
    fetchNotifications(true);
};

// 关闭抽屉
const handleClose = () => {
    drawerVisible.value = false;
};

// 格式化时间
const formatTime = (time) => {
    if (!time) return '';
    return formatDate(time);
};

// 获取类型标签
const getTypeTag = (type) => {
    const map = {
        'SYSTEM': 'info',
        'ANNOUNCEMENT': 'warning',
        'REMINDER': 'primary',
        'MESSAGE': 'success'
    };
    return map[type] || 'info';
};

// 获取类型文本
const getTypeText = (type) => {
    const map = {
        'SYSTEM': '系统通知',
        'ANNOUNCEMENT': '公告通知',
        'REMINDER': '提醒通知',
        'MESSAGE': '消息'
    };
    return map[type] || type;
};

// 监听抽屉打开
watch(drawerVisible, (val) => {
    if (val) {
        fetchNotifications();
    }
});

// 监听角色变化，刷新通知列表（通过客户端类型映射）
watch(() => userStore.currentRole, (newRole, oldRole) => {
    if (newRole !== oldRole && drawerVisible.value) {
        const oldClientType = mapRoleToClientType(oldRole);
        const newClientType = mapRoleToClientType(newRole);
        console.log('角色切换，刷新通知列表:', { oldRole, newRole, oldClientType, newClientType });
        fetchNotifications();
    }
});

// 组件挂载时获取未读数量
onMounted(() => {
    updateUnreadCount();
});

// 暴露方法供外部调用
defineExpose({
    refresh: fetchNotifications,
    updateUnreadCount
});
</script>

<style lang="scss" scoped>
.notify-drawer {
    .notify-container {
        height: 100%;
        display: flex;
        flex-direction: column;
    }

    .notify-actions {
        display: flex;
        justify-content: space-between;
        padding: 16px;
        border-bottom: 1px solid #f0f0f0;
    }

    .notify-list {
        flex: 1;
        overflow-y: auto;
        padding: 8px;

        .empty-state {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 300px;
        }

        .notify-item {
            position: relative;
            padding: 16px;
            margin-bottom: 12px;
            background: #fff;
            border-radius: 8px;
            border: 1px solid #f0f0f0;
            cursor: pointer;
            transition: all 0.3s;

            &:hover {
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                transform: translateY(-2px);
            }

            &.unread {
                background: #f6f8ff;
                border-color: #409eff;
            }

            .notify-item-content {
                flex: 1;
            }

            .notify-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;

                .notify-type {
                    margin-right: 8px;
                }

                .notify-time {
                    font-size: 12px;
                    color: #999;
                }
            }

            .notify-title {
                font-size: 16px;
                font-weight: 600;
                color: #333;
                margin-bottom: 8px;
            }

            .notify-content {
                font-size: 14px;
                color: #666;
                line-height: 1.6;
                margin-bottom: 8px;
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 3;
                overflow: hidden;
            }

            .notify-link {
                margin-top: 8px;
            }

            .unread-dot {
                position: absolute;
                top: 16px;
                right: 16px;
                width: 8px;
                height: 8px;
                background: #f56c6c;
                border-radius: 50%;
            }
        }
    }

    .load-more {
        padding: 16px;
        text-align: center;
        border-top: 1px solid #f0f0f0;
    }
}
</style>
