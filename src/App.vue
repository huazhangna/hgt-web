<template>
  <div class="base-content">
    <el-config-provider :locale="zhCn">
      <ChatDrawer v-model="chatRef" :isHRMode="isEnterpriseMode"></ChatDrawer>
      <CustormerDrawer v-model="CustormerCtx"></CustormerDrawer>
      <RouterView></RouterView>
    </el-config-provider>
  </div>
</template>

<script setup>
import { ref, provide, onMounted, onUnmounted, computed } from 'vue';
import { ElConfigProvider } from 'element-plus';
import { useRoute } from 'vue-router';

import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { useUserStore } from './stores/user';
import { GetUserDetailAPI } from './apis/user';
import { chatAPI } from './apis/chat';
import ChatDrawer from '@/views/Other/Chat/ChatDrawer.vue';
import CustormerDrawer from './views/Other/Feedback/Custormer/CustormerDrawer.vue';
const userStore = useUserStore()
const route = useRoute()

// 判断是否是企业端（路由以 /compsystem 开头）
const isEnterpriseMode = computed(() => {
  return route.path.startsWith('/compsystem')
})

if (userStore.getToken()) {
  GetUserDetailAPI().then((res) => {
  //  console.log('App.vue - 获取用户信息:', res);
    // 后端返回的数据结构: { user: {...}, roles: [...], permissions: [...] }
    // 需要正确合并数据，保留 roles 和 permissions
    if (res.data) {
      // 安全地合并用户信息，避免 userInfo 为 null 时的展开错误
      const currentUserInfo = userStore.userInfo || {}
      userStore.setInfo({ 
        ...currentUserInfo, 
        ...res.data.user,
        roles: res.data.roles || [],
        permissions: res.data.permissions || []
      })
      // console.log('App.vue - 用户信息已更新:', {
      //   userInfo: userStore.userInfo,
      //   roles: userStore.roles,
      //   permissions: userStore.permissions
      // })
    }
  }).catch((error) => {
    console.error('App.vue - 获取用户信息失败:', error)
  })
}
// 全局状态
const totalUnreadCount = ref(0);
const chatRef = ref(false);
const currentConversationId = ref('');
let unreadCountInterval = null; // 定时器引用，用于清理
let lastUnreadCountCallTime = 0; // 上次调用时间戳
const MIN_CALL_INTERVAL = 3 * 60 * 1000 + 10000; // 最小调用间隔：3分10秒（大于3分钟）

// 获取未读消息数量（带防抖机制，确保至少间隔3分钟）
const getUnreadCount = async () => {
  if (!userStore.userInfo) {
    totalUnreadCount.value = 0;
    return;
  }

  // 检查距离上次调用的时间间隔
  const now = Date.now();
  const timeSinceLastCall = now - lastUnreadCountCallTime;
  
  if (timeSinceLastCall < MIN_CALL_INTERVAL) {
    const remainingTime = Math.ceil((MIN_CALL_INTERVAL - timeSinceLastCall) / 1000);
    console.log(`全局 - 未读消息数量调用过于频繁，距离上次调用仅 ${Math.ceil(timeSinceLastCall / 1000)} 秒，还需等待 ${remainingTime} 秒`);
    return;
  }

  try {
    lastUnreadCountCallTime = now;
    const response = await chatAPI.getUnreadCount();
    totalUnreadCount.value = response.data || 0;
    console.log('全局 - 获取未读消息数量:', totalUnreadCount.value);
  } catch (error) {
    console.error('全局 - 获取未读消息数量失败:', error);
    totalUnreadCount.value = 0;
  }
};

// 处理全局未读消息数量更新事件（来自WebSocket推送）
const handleUnreadCountUpdate = (event) => {
  console.log('App.vue - 收到未读消息数量更新事件:', event.detail);
  totalUnreadCount.value = event.detail.count || 0;
};

// 打开聊天抽屉
const openChat = () => {
  console.log('点击消息按钮，打开聊天抽屉');
  // chatRef.value = true;
};

// 与指定HR发起聊天
const chatWithHr = async (userId) => {
  console.log("hrIdd", userId)
  if (!userStore.userInfo || !userId) return;

  try {
    const res = await chatAPI.getOrCreateConversation(
      userStore.userInfo.id,
      userId
    );
    currentConversationId.value = res.data.conversationId; // 假设接口返回会话ID
    openChat();
    console.log("创建/获取会话成功", res);
  } catch (err) {
    console.error("创建/获取会话失败", err);
  }
};

// 企业端与指定用户发起聊天
const chatWithUser = async (targetUserId, options = {}) => {
  console.log("企业端发起聊天，目标用户ID:", targetUserId)
  
  // 如果传入了 options，使用 options 中的 userId1 和 userId2
  let userId1 = options.userId1 || userStore.userInfo?.id;
  let userId2 = options.userId2 || targetUserId;
  
  if (!userId1 || !userId2) {
    console.error("缺少必要的用户ID参数");
    return;
  }

  try {
    console.log("创建会话参数 - userId1:", userId1, "userId2:", userId2);
    const res = await chatAPI.getOrCreateConversation(userId1, userId2);
    currentConversationId.value = res.data.conversationId;
    openChat();
    console.log("创建/获取会话成功", res);
  } catch (err) {
    console.error("创建/获取会话失败", err);
  }
};

//获取会话列表
const getConversationsList = async (userId) => {
  console.log('userId', userId)
  const res = await chatAPI.getConversations(userId)
  console.log("会话列表", res)
}

// 初始化时获取未读消息
onMounted(() => {
  // 初始化时获取一次未读消息数量
  getUnreadCount();
  
  // 监听全局未读消息数量更新事件（来自WebSocket推送）
  window.addEventListener('unreadCountUpdate', handleUnreadCountUpdate);
  
  // 设置兜底定时器：每3分10秒刷新一次（主要依赖WebSocket推送，这只是兜底机制）
  // 如果WebSocket连接正常，这个定时器基本不会被触发
  // 调用频率已优化为大于3分钟一次
  unreadCountInterval = setInterval(() => {
    console.log('App.vue - 定时器兜底刷新未读消息数量');
    getUnreadCount();
  }, MIN_CALL_INTERVAL); // 3分10秒（大于3分钟）
});

// 组件卸载时清理定时器和事件监听
onUnmounted(() => {
  if (unreadCountInterval) {
    clearInterval(unreadCountInterval);
    unreadCountInterval = null;
  }
  window.removeEventListener('unreadCountUpdate', handleUnreadCountUpdate);
});
// 提供给子组件的方法和状态
provide('chat', {
  openChat,
  chatWithHr,
  chatWithUser,
  getConversationsList,
  totalUnreadCount
});

const CustormerCtx = ref(false)
const openCustormer = () => {
  CustormerCtx.value = true
}

// 客服面板
provide('custormer', {
  CustormerCtx,
  openCustormer
})
</script>

<style lang="scss" scoped>
.base-content {
  box-sizing: border-box;
  width: 100vw;
  height: 100vh;
  overflow: auto;

  .base-router {
    width: 100%;
    height: 100%;
  }
}

.base-content::-webkit-scrollbar {
  display: none;
}
</style>