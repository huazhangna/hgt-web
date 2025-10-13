<template>
    <div class="base-content">
        <div class="left">
            <div class="search-box">
                <img src="@/assets/images/搜索 icon@2x.png" alt="" class="search-icon">
                <input 
                    type="text" 
                    placeholder="搜索30天内的联系人"
                    v-model="searchKeyword"
                    @input="handleSearch">
            </div>
            <div class="tags">
                <div class="tag" @click="switchTag('all')"><span>全部</span></div>
                <div class="tag unread" @click="switchTag('unread')">
                    <span>未读</span>
                    <span v-if="unreadCount > 0">[{{ unreadCount > 99 ? '99+' : unreadCount }}]</span>
                </div>
                <div class="tag" @click="switchTag('new')"><span>新招呼</span></div>
                <div class="tag" @click="switchTag('chatting')"><span>沟通中</span></div>
                <div class="tag"><img src="@/assets/images/更多_icon@2x.png" class="more"></div>
                  <div style="text-align: center; margin-bottom: 10px;">
                      <button @click="refreshAll" 
                              :disabled="loading"
                              style="padding: 8px 16px; background: #007bff; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; transition: all 0.3s ease; margin-right: 8px;"
                              :style="{ 
                                opacity: loading ? 0.6 : 1, 
                                cursor: loading ? 'not-allowed' : 'pointer'
                              }">
                          <span v-if="loading" style="animation: spin 1s linear infinite;">⟳</span>
                          <span v-else>🔄</span>
                          <span style="margin-left: 4px;">{{ loading ? '刷新中...' : '刷新' }}</span>
                      </button>
                  </div>
            </div>
            <div class="users-box">
                <div v-if="loading" class="loading">加载中...</div>
                <UserItem 
                    v-for="(item, index) in filteredConversations" 
                    :key="item.id || index"
                    :select="selectUser == index" 
                    :conversation="item"
                    @click="selectConversation(index)">
                </UserItem>
                <div v-if="!loading && filteredConversations.length === 0" class="empty">
                    暂无聊天记录
                </div>
            </div>
        </div>
        <div class="right">
            <div class="toolbar">
                <div style="display:flex">
                    <div  style="display:flex">
                        <img class="mr" src="@/assets/images/icon1.png" />
                        <img class="mr" src="@/assets/images/icon2.png" />
                        <img class="mr" src="@/assets/images/icon3.png" />
                        <img class="mr" src="@/assets/images/icon4.png" />
                    </div>
                    <div style="display:flex">
                        <div class="btn mr">求简历</div>
                        <div class="btn mr">换电话</div>
                        <div class="btn mr">接微信</div>
                        <div class="btn">约面试</div>                        
                    </div>

                </div>
                <div>
                    <div class="btn">不合适</div>
                </div>
            </div>
            
            <!-- 消息显示区域 -->
            <div class="messages-container" ref="messagesContainer">
                <!-- 加载更多历史消息的指示器 -->
                <div v-if="pagination.isLoadingMore" class="loading-more">
                    <div class="loading-spinner"></div>
                    <span>加载历史消息中...</span>
                </div>
                
                <div v-if="loading" class="loading">加载消息中...</div>
                <div v-else-if="messages.length === 0" class="empty-messages">
                    暂无消息记录
                </div>
                <div v-else class="messages-list">
                    <div 
                        v-for="message in displayMessages" 
                        :key="message.id"
                        class="message-item"
                        :class="{ 'own': message.isOwn }">
                        <div class="message-avatar" v-if="!message.isOwn">
                            <img :src="getUserAvatar(message)" :alt="getUserName(message)">
                        </div>
                        <div class="message-content">
                            <div class="message-header" v-if="!message.isOwn">
                                <span class="message-username">{{ getUserName(message) }}</span>
                            </div>
                            <div class="message-text">{{ message.content }}</div>
                            <div class="message-time">{{ formatMessageTime(message.timestamp) }}</div>
                        </div>
                        <div class="message-avatar" v-if="message.isOwn">
                            <img :src="getCurrentUserAvatar()" :alt="getCurrentUserName()">
                        </div>
                    </div>
                </div>
                
                <!-- 分页信息显示 -->
                <div v-if="messages.length > 0 && pagination.totalCount > 0" class="pagination-info">
                    <span>已加载 {{ messages.length }}/{{ pagination.totalCount }} 条消息</span>
                    <span v-if="pagination.hasMore" class="load-more-hint">↑ 滚动到顶部加载更多</span>
                    <span v-else class="no-more-hint">已加载全部消息</span>
                </div>
            </div>
            
            <textarea 
                v-model="content"
                rows="8" 
                class="txtarea"
                @keydown="handleKeydown">
            </textarea>
            <div class="sendd">
                <div></div>
                <div style="display:flex; align-items: center;">
                    <div style="color: #666666;">
                        按Enter键发送，按Ctrl+Enter键换行
                    </div>
                    <div class="send" @click="sendMessage" :disabled="loading">发送</div>                    
                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
import UserItem from './components/UserItem.vue';
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { chatAPI } from '@/apis/chat';
import { useUserStore } from '@/stores/user';
import { ElMessage } from 'element-plus';
import stompClient from '@/utils/stompClient';
import { wsConfig } from '@/config';
const userStore = useUserStore();

// 响应式数据
const content = ref('');
const selectUser = ref(0);
const conversations = ref([]);
const currentUser = ref(null);
const unreadCount = ref(0);
const loading = ref(false);
const searchKeyword = ref('');

// WebSocket相关数据
const isWebSocketConnected = ref(false);
const currentConversation = ref(null);
const messages = ref([]);
const isTyping = ref(false);

// 消息容器引用
const messagesContainer = ref(null);

// 分页相关数据
const pagination = ref({
  currentPage: 1,
  pageSize: 30,
  totalPages: 1,
  totalCount: 0,
  hasMore: true,
  isLoadingMore: false
});

// 性能优化：限制显示的消息数量
const MAX_DISPLAY_MESSAGES = 100; // 最多显示100条消息
const DISPLAY_BUFFER = 20; // 缓冲区，当超过120条时开始清理

// 计算属性
const filteredConversations = computed(() => {
  if (!searchKeyword.value) return conversations.value;
  return conversations.value.filter(conv => 
    conv.userName?.includes(searchKeyword.value) ||
    conv.lastMessage?.includes(searchKeyword.value)
  );
});

// 性能优化：限制显示的消息数量
const displayMessages = computed(() => {
  if (messages.value.length <= MAX_DISPLAY_MESSAGES) {
    return messages.value;
  }
  
  // 如果消息数量超过限制，只显示最新的消息
  return messages.value.slice(-MAX_DISPLAY_MESSAGES);
});

// 检查是否需要清理旧消息
const shouldCleanupMessages = computed(() => {
  return messages.value.length > MAX_DISPLAY_MESSAGES + DISPLAY_BUFFER;
});

// 获取当前用户信息
const getCurrentUser = async () => {
  try {
    loading.value = true;
    const response = await chatAPI.getCurrentUser();
    currentUser.value = response.data;
  } catch (error) {
    console.error('获取用户信息失败:', error);
    console.error('错误详情:', error.response?.data);
    ElMessage.error('获取用户信息失败: ' + (error.message || '未知错误'));
  } finally {
    loading.value = false;
  }
};

// 获取会话列表
const getConversations = async () => {
  // 尝试从不同位置获取用户ID
  const userId = currentUser.value?.user?.id;
                 
  if (!userId) {
    console.log('没有用户ID，跳过获取会话列表');
    return;
  }
  
  try {
    loading.value = true;
    const response = await chatAPI.getConversations(userId);
    conversations.value = response.data || [];
    
    // 处理会话数据，确保每个会话都有必要的显示字段
    conversations.value = conversations.value.map(conv => ({
      ...conv,
      id: conv.conversationId,
      userName: conv.otherUsername || `用户${conv.user2Id}`,
      company: conv.otherCompanyName || '未知公司',
      position: conv.otherHrTitle || '未知职位',
      lastMessage: conv.lastMessageContent || '暂无消息',
      lastMessageTime: conv.lastMessageTime || '--',
      unreadCount: conv.unreadCountUser1 || 0,
      avatar: conv.user2Avatar || ''
    }));
    
  } catch (error) {
    console.error('获取会话列表失败:', error);
    ElMessage.error('获取会话列表失败: ' + (error.message || '未知错误'));
  } finally {
    loading.value = false;
  }
};

// 获取未读消息数量
const getUnreadCount = async () => {
  try {
    const response = await chatAPI.getUnreadCount();
    unreadCount.value = response.data || 0;
    
    // 发送全局事件通知Universal组件更新未读消息数量
    const event = new CustomEvent('unreadCountUpdate', {
      detail: { count: unreadCount.value }
    });
    window.dispatchEvent(event);
    console.log('UserChat - getUnreadCount发送全局事件:', unreadCount.value);
  } catch (error) {
    console.error('获取未读消息数量失败:', error);
  }
};

// 发送消息
const sendMessage = async () => {
  if (!content.value.trim()) {
    ElMessage.warning('请输入消息内容');
    return;
  }
  
  if (!conversations.value[selectUser.value]) {
    ElMessage.warning('请选择聊天对象');
    return;
  }
  
  const conversation = conversations.value[selectUser.value];
  
  try {
    loading.value = true;
    
    // 使用STOMP WebSocket发送消息
    const userId = currentUser.value?.user?.id || userStore.userInfo?.id;
    
    // 确定接收者ID - 应该是会话中的另一个用户
    let recvId;
    if (conversation.user1Id === userId) {
      recvId = conversation.user2Id;
    } else if (conversation.user2Id === userId) {
      recvId = conversation.user1Id;
    } else {
      // 如果都不匹配，使用user2Id作为默认值
      recvId = conversation.user2Id;
    }
    
    const messageData = {
      content: content.value,
      recvId: recvId,
      contentType: 'text',
      conversationId: conversation.conversationId
    };
    const success = stompClient.sendPrivateMessage(conversation.conversationId, messageData);
    if (success) {
      ElMessage.success('消息发送成功');
      // 立即将消息添加到本地消息列表
      const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
      const newMessage = {
        ...messageData,
        id: Date.now() + Math.random(),
        sendId: currentUserId, // 添加发送者ID
        isOwn: true, // 自己发送的消息
        timestamp: new Date().toISOString() // 添加时间戳
      };
      
      messages.value.push(newMessage);
      
      // 性能优化：清理旧消息
      cleanupOldMessages();
      
      // 滚动到底部显示最新消息
      scrollToBottom();
      
      // 清空输入框
      content.value = '';
      
      // 更新本地会话列表
      conversation.lastMessage = messageData.content;
      conversation.lastMessageTime = new Date().toISOString();
      // 不需要重新获取会话列表，直接更新本地数据即可
    } else {
      console.log('WebSocket发送失败，使用备用方式');
      ElMessage.warning('WebSocket连接异常，消息已保存到本地');
      // 即使WebSocket发送失败，也将消息添加到本地列表
      const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
      const newMessage = {
        ...messageData,
        id: Date.now() + Math.random(),
        sendId: currentUserId, // 添加发送者ID
        isOwn: true, // 自己发送的消息
        timestamp: new Date().toISOString() // 添加时间戳
      };
      
      messages.value.push(newMessage);
      console.log('消息已添加到本地列表（备用方式）:', newMessage);
      
      // 滚动到底部显示最新消息
      scrollToBottom();
      
      // 清空输入框
      content.value = '';
      
      // 更新本地会话列表
      conversation.lastMessage = messageData.content;
      conversation.lastMessageTime = new Date().toISOString();
    }
    
  } catch (error) {
    console.error('发送消息失败:', error);
    ElMessage.error('发送消息失败: ' + (error.message || '未知错误'));
  } finally {
    loading.value = false;
  }
};

// 获取聊天历史记录
const getChatHistory = async (conversationId, page = 1, size = 30, isLoadMore = false) => {
  if (!conversationId) {
    console.warn('会话ID为空，跳过获取历史记录');
    messages.value = [];
    return;
  }

  try {
    if (isLoadMore) {
      pagination.value.isLoadingMore = true;
    } else {
      loading.value = true;
      // 重置分页状态
      pagination.value = {
        currentPage: 1,
        pageSize: size,
        totalPages: 1,
        totalCount: 0,
        hasMore: true,
        isLoadingMore: false
      };
    }
    
    const response = await chatAPI.getChatHistory(conversationId, page, size);
    // 处理不同的响应格式
    let messageList = [];
    let totalCount = 0;
    let currentPage = 1;
    let totalPages = 1;
    let hasMore = false;
    
    if (response && response.data) {
      if (response.data.records && Array.isArray(response.data.records)) {
        // 分页格式: { data: { records: [...], total: 1, current: 1, pages: 1 } }
        messageList = response.data.records;
        totalCount = response.data.total || 0;
        currentPage = response.data.current || page;
        totalPages = response.data.pages || 1;
        hasMore = currentPage < totalPages;
      } else if (Array.isArray(response.data)) {
        // 直接数组格式: { data: [...] }
        messageList = response.data;
        totalCount = messageList.length;
        currentPage = 1;
        totalPages = 1;
        hasMore = false;
      } else {
        console.warn('未知的响应数据格式:', response.data);
        console.log('完整响应结构:', JSON.stringify(response.data, null, 2));
      }
    } else {
      console.warn('响应数据为空:', response);
    }
    
    // 更新分页状态
    pagination.value.currentPage = currentPage;
    pagination.value.totalPages = totalPages;
    pagination.value.totalCount = totalCount;
    pagination.value.hasMore = hasMore;
    
    // 处理消息列表
    if (messageList.length > 0) {
      const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
      console.log('当前用户ID:', currentUserId);
      
      // 按时间戳排序（确保消息按时间顺序显示）
      messageList.sort((a, b) => {
        const timeA = new Date(a.timestamp || 0).getTime();
        const timeB = new Date(b.timestamp || 0).getTime();
        return timeA - timeB;
      });
      
      const processedMessages = messageList.map((msg, index) => {
        const isOwn = String(msg.sendId) === String(currentUserId);
        return {
          ...msg,
          isOwn: isOwn,
          // 确保时间戳格式正确
          timestamp: msg.timestamp || new Date().toISOString(),
          // 确保有唯一ID
          id: msg.id || `msg_${Date.now()}_${index}`
        };
      });
      
      if (isLoadMore) {
        // 加载更多时，将新消息添加到现有消息列表的开头
        messages.value = [...processedMessages, ...messages.value];
        console.log(`加载了 ${messageList.length} 条历史消息，当前总消息数: ${messages.value.length}`);
      } else {
        // 首次加载时，直接设置消息列表
        messages.value = processedMessages;
        // 滚动到底部显示最新消息
        scrollToBottom();
      }
      
      // 提示用户加载状态
      if (isLoadMore) {
        ElMessage.success(`加载了 ${messageList.length} 条历史消息`);
      } else if (hasMore) {
        console.log(`还有更多消息 (${totalCount - messageList.length} 条未加载)`);
        ElMessage.info(`已加载 ${messageList.length}/${totalCount} 条消息，滚动到顶部可加载更多`);
      }
    } else {
      if (!isLoadMore) {
        console.log('没有找到消息记录');
        messages.value = [];
      } else {
        console.log('没有更多历史消息');
        ElMessage.info('没有更多历史消息了');
      }
    }
    
  } catch (error) {
    console.error('获取聊天历史记录失败:', error);
    ElMessage.error('获取聊天历史记录失败: ' + (error.message || '未知错误'));
    if (!isLoadMore) {
      messages.value = [];
    }
  } finally {
    loading.value = false;
    pagination.value.isLoadingMore = false;
  }
};

// 统一计算未读数量
const updateUnreadCount = () => {
  unreadCount.value = conversations.value.reduce((total, conv) => total + (conv.unreadCount || 0), 0);
  
  // 发送全局事件通知Universal组件更新未读消息数量
  const event = new CustomEvent('unreadCountUpdate', {
    detail: { count: unreadCount.value }
  });
  window.dispatchEvent(event);
  console.log('UserChat - 发送未读消息数量更新事件:', unreadCount.value);
};

// 标记消息为已读
const markMessagesAsRead = async (conversationId, messageIds = []) => {
  try {
    // 调用后端API标记消息已读
    // 如果messageIds为空数组，表示标记整个会话为已读
    await chatAPI.markMessagesAsRead(conversationId, messageIds);
  } catch (error) {
    console.error('标记消息已读失败:', error);
  }
};

// 选择会话
const selectConversation = async (index) => {
  selectUser.value = index;
  currentConversation.value = conversations.value[index];
  
  // 清空当前会话的未读数量
  if (currentConversation.value) {
    currentConversation.value.unreadCount = 0;
    // 重新计算总未读数量
    updateUnreadCount();
    
    // 通知后端消息已读
    await markMessagesAsRead(currentConversation.value.conversationId);
    
    // 获取聊天历史记录（增加每页数量）
    await getChatHistory(currentConversation.value.conversationId, 1, 30);
  }
  
};

// 加载更多消息
const loadMoreMessages = async () => {
  if (!currentConversation.value) {
    ElMessage.warning('请先选择一个会话');
    return;
  }
  
  if (!pagination.value.hasMore) {
    ElMessage.info('没有更多历史消息了');
    return;
  }
  
  if (pagination.value.isLoadingMore) {
    console.log('正在加载中，跳过重复请求');
    return;
  }
  
  const nextPage = pagination.value.currentPage + 1;
  
  await getChatHistory(
    currentConversation.value.conversationId, 
    nextPage, 
    pagination.value.pageSize, 
    true // isLoadMore = true
  );
};

// 搜索功能
const handleSearch = () => {
  // 搜索逻辑已在computed中实现
  
};

// 标签切换
const switchTag = (tag) => {
  console.log('切换到标签:', tag);
  // 根据标签筛选会话
  // 这里可以根据实际需求实现
  
};

const closeFn = () => {
    // 关闭聊天抽屉的逻辑
    console.log('关闭聊天抽屉');
}

// 检查WebSocket服务是否可用
const checkWebSocketService = async () => {
  try {
    const response = await fetch(wsConfig.fullUrl, {
      method: 'GET',
      mode: 'no-cors'
    });
    console.log('WebSocket服务检查完成');
    return true;
  } catch (error) {
    console.error('WebSocket服务不可用:', error);
    ElMessage.error('WebSocket服务不可用，请确保后端服务正在运行');
    return false;
  }
};

// 初始化WebSocket连接
const initWebSocket = async () => {
  const userId = currentUser.value?.user?.id || userStore.userInfo?.id;
  const token = userStore.getToken();
  
  if (!userId || !token) {
    console.log('用户ID或Token不存在，跳过WebSocket连接');
    return;
  }
  
  console.log('初始化WebSocket连接，用户ID:', userId);
  
  // 先检查WebSocket服务是否可用
  const serviceAvailable = await checkWebSocketService();
  if (!serviceAvailable) {
    return;
  }
  
  // 设置WebSocket回调
  stompClient.setOnConnectCallback(() => {
    console.log('WebSocket连接成功');
    isWebSocketConnected.value = true;
    ElMessage.success('聊天连接已建立');
  });
  
  stompClient.setOnDisconnectCallback(() => {
    console.log('WebSocket连接断开');
    isWebSocketConnected.value = false;
    ElMessage.warning('聊天连接已断开');
  });
  
  stompClient.setOnErrorCallback((error) => {
    console.error('WebSocket连接错误:', error);
    isWebSocketConnected.value = false;
    ElMessage.error('聊天连接出现错误，请检查后端服务是否运行');
  });
  
  stompClient.setOnMessageCallback((message) => {
    handleNewMessage(message);
  });
  
  // 连接WebSocket
  stompClient.connect(userId, token);
  
  // 检查连接状态并同步
  setTimeout(() => {
    if (stompClient.isConnected) {
      isWebSocketConnected.value = true;
    } else {
      isWebSocketConnected.value = false;
      // 可以在这里添加重连逻辑 限制次数5次
      // if (stompClient.reconnectAttempts < 5) {
      //   stompClient.connect(userId, token);
      // } else {
      //   ElMessage.error('WebSocket连接失败，请检查后端服务是否运行');
      // }
    }
  }, 2000);
};

// 处理新消息
const handleNewMessage = (message) => {
  try {
    // 检查消息类型
    if (message.type === 'alone') {
      // 这是私聊消息，直接使用消息数据
      const messageData = message;
      
      // 验证消息数据完整性
      if (!messageData.content || !messageData.conversationId) {
        return;
      }
      
      // 添加到消息列表
      const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
      const isOwn = String(messageData.sendId) === String(currentUserId);
      
      const existingMessage = messages.value.find(msg => 
        msg.content === messageData.content && 
        String(msg.sendId) === String(messageData.sendId) && // 转换为字符串比较
        msg.conversationId === messageData.conversationId &&
        Math.abs(new Date(msg.timestamp).getTime() - new Date(messageData.timestamp).getTime()) < 3000 // 3秒内认为是重复
      );
      
      if (existingMessage) {
        return;
      }
      
      const newMessage = {
        ...messageData,
        id: messageData.id || Date.now() + Math.random(),
        isOwn: isOwn,
        timestamp: messageData.timestamp || new Date().toISOString()
      };
      
      messages.value.push(newMessage);
      
      // 性能优化：清理旧消息
      cleanupOldMessages();
      
      // 更新会话列表中的最后消息
      const conversationIndex = conversations.value.findIndex(
        conv => conv.conversationId === messageData.conversationId
      );
      
      if (conversationIndex !== -1) {
        conversations.value[conversationIndex].lastMessage = messageData.content;
        conversations.value[conversationIndex].lastMessageTime = messageData.timestamp || new Date().toISOString();
        
        // 只有不是自己发送的消息才增加未读数量
        const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
        if (String(messageData.sendId) !== String(currentUserId)) {
          conversations.value[conversationIndex].unreadCount = (conversations.value[conversationIndex].unreadCount || 0) + 1;
        }
      }
      
      // 更新总未读数量
      updateUnreadCount();
      
      // 滚动到底部显示最新消息
      scrollToBottom();
      
    } else if (message.type === 'online') {
      // 这是用户上线通知
      console.log('用户上线通知:', message.userId);
      console.log('用户状态更新: 在线');
      // 可以在这里更新用户在线状态
      ElMessage.success(`用户 ${message.userId} 已上线`);
    } else if (message.type === 'offline') {
      // 这是用户下线通知
      console.log('用户下线通知:', message.userId);
      console.log('用户状态更新: 离线');
      // 可以在这里更新用户离线状态
      ElMessage.info(`用户 ${message.userId} 已下线`);
    } else if (message.type === 'typing') {
      // 这是输入状态通知
      console.log('输入状态通知:', message);
      console.log('用户正在输入:', message.userId);
      // 可以在这里显示"对方正在输入..."提示
    } else if (message.type === 'read') {
      // 这是消息已读通知
      console.log('消息已读通知:', message);
      console.log('消息已读:', message.messageId);
      // 可以在这里更新消息已读状态
    } else if (message.type === 'unread') {
      // 这是未读数量通知
      console.log('未读数量通知:', message);
      console.log('未读数量:', message.count);
      
      // 更新总未读数量
      unreadCount.value = message.count || 0;
      console.log('未读数量已更新:', unreadCount.value);
      
      // 发送全局事件通知Universal组件更新未读消息数量
      const event = new CustomEvent('unreadCountUpdate', {
        detail: { count: unreadCount.value }
      });
      window.dispatchEvent(event);
      console.log('UserChat - 未读消息数量变化，发送全局事件:', unreadCount.value);
    } else {
      console.log('其他类型消息:', message.type, message);
      console.log('未知消息类型，跳过处理');
    }
    
  } catch (error) {
    console.error('处理消息失败:', error);
  }
};

const handleKeydown = (e) => {
  // Enter键发送消息
  if (e.key === 'Enter' && !e.ctrlKey) {
    e.preventDefault();
    sendMessage();
    return;
  }
  
  // Ctrl+Enter 实现换行
  if (e.ctrlKey && e.key === 'Enter') {
    e.preventDefault(); // 阻止默认行为
    
    // 获取光标位置
    const start = e.target.selectionStart;
    const end = e.target.selectionEnd;
    
    // 在光标位置插入换行符
    content.value = 
      content.value.substring(0, start) + 
      '\n' + 
      content.value.substring(end);
      console.log("contt", content)
    // 重新设置光标位置到换行符后面
    setTimeout(() => {
      e.target.selectionStart = e.target.selectionEnd = start + 1;
    }, 0);
  } 
}


// 滚动到底部
const scrollToBottom = () => {
  if (messagesContainer.value) {
    setTimeout(() => {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }, 100);
  }
};

// 防抖处理
let scrollTimer = null;

// 滚动监听处理（带防抖）
const handleScroll = (event) => {
  // 清除之前的定时器
  if (scrollTimer) {
    clearTimeout(scrollTimer);
  }
  
  // 设置新的定时器，防抖处理
  scrollTimer = setTimeout(() => {
    const container = event.target;
    const scrollTop = container.scrollTop;
    const scrollHeight = container.scrollHeight;
    const clientHeight = container.clientHeight;
    
    // 当滚动到顶部附近时（距离顶部小于50px），加载更多历史消息
    if (scrollTop < 50 && pagination.value.hasMore && !pagination.value.isLoadingMore) {
      console.log('滚动到顶部，触发加载更多历史消息');
      loadMoreMessages();
    }
  }, 100); // 100ms防抖
};

// 设置滚动监听
const setupScrollListener = () => {
  if (messagesContainer.value) {
    messagesContainer.value.addEventListener('scroll', handleScroll);
    console.log('已设置滚动监听');
  }
};

// 移除滚动监听
const removeScrollListener = () => {
  if (messagesContainer.value) {
    messagesContainer.value.removeEventListener('scroll', handleScroll);
    console.log('已移除滚动监听');
  }
};

// 清理旧消息（性能优化）
const cleanupOldMessages = () => {
  if (shouldCleanupMessages.value) {
    const oldLength = messages.value.length;
    // 保留最新的消息，清理旧消息
    messages.value = messages.value.slice(-MAX_DISPLAY_MESSAGES);
    console.log(`性能优化：清理了 ${oldLength - messages.value.length} 条旧消息`);
  }
};

// 获取用户头像
const getUserAvatar = (message) => {
  // 从会话列表中查找对应用户的头像
  const conversation = conversations.value.find(conv => conv.conversationId === message.conversationId);
  return conversation?.avatar || 'https://foruda.gitee.com/avatar/1677158053675527853/8997850_smmcat_1647827708.png!avatar200';
};

// 获取用户名
const getUserName = (message) => {
  // 从会话列表中查找对应用户的名称
  const conversation = conversations.value.find(conv => conv.conversationId === message.conversationId);
  return conversation?.userName || `用户${message.sendId}`;
};

// 获取当前用户头像
const getCurrentUserAvatar = () => {
  return currentUser.value?.user?.avatar || userStore.userInfo?.avatar || 'https://foruda.gitee.com/avatar/1677158053675527853/8997850_smmcat_1647827708.png!avatar200';
};

// 获取当前用户名
const getCurrentUserName = () => {
  return currentUser.value?.user?.nickname || currentUser.value?.user?.username || userStore.userInfo?.nickname || userStore.userInfo?.username || '我';
};

// 格式化消息时间
const formatMessageTime = (timeString) => {
  if (!timeString) return '--';
  
  const date = new Date(timeString);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  // 如果是今天
  if (diffDays === 0) {
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: false 
    });
  }
  
  // 如果是昨天
  if (diffDays === 1) {
    return '昨天 ' + date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: false 
    });
  }
  
  // 超过一天显示具体日期
  return date.toLocaleDateString('zh-CN', { 
    month: '2-digit', 
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
};

// 重连WebSocket（保留，供内部调用）
const reconnectWebSocket = () => {
  console.log('=== 重连WebSocket ===');
  
  const userId = currentUser.value?.user?.id || userStore.userInfo?.id;
  const token = userStore.getToken();
  
  if (!userId || !token) {
    ElMessage.error('用户信息或Token缺失，无法重连');
    return;
  }
  
  console.log('开始重连WebSocket，用户ID:', userId);
  
  // 先断开现有连接
  if (stompClient.isConnected) {
    console.log('断开现有连接...');
    stompClient.disconnect();
  }
  
  // 重置连接状态
  isWebSocketConnected.value = false;
  
  // 重新初始化连接
  setTimeout(() => {
    initWebSocket();
    ElMessage.info('正在重新连接WebSocket...');
  }, 1000);
};

// 检查登录状态
const checkLoginStatus = () => {
  const token = userStore.getToken();
  const userInfo = userStore.userInfo;
  return token && userInfo;
};

// 综合刷新功能：刷新数据 + 重新连接WebSocket
const refreshAll = async () => {
  
  if (!checkLoginStatus()) {
    ElMessage.warning('请先登录');
    return;
  }
  
  try {
    // 1. 刷新用户数据
    await getCurrentUser();
    await getConversations();
    await getUnreadCount();
    
    // 2. 断开现有WebSocket连接
    if (stompClient.isConnected) {
      stompClient.disconnect();
    }
    isWebSocketConnected.value = false;
    
    // 3. 重新初始化WebSocket连接
    console.log('3. 重新初始化WebSocket连接...');
    await initWebSocket();
    
    // 4. 等待连接建立
    setTimeout(() => {
      console.log('4. 检查连接状态...');
      console.log('- Vue组件连接状态:', isWebSocketConnected.value);
      console.log('- stompClient连接状态:', stompClient.isConnected);
      
      if (isWebSocketConnected.value && stompClient.isConnected) {
        ElMessage.success('刷新完成：数据已更新，WebSocket已重连');
      } else {
        ElMessage.warning('刷新完成：数据已更新，但WebSocket连接可能有问题');
      }
    }, 2000);
    
  } catch (error) {
    console.error('刷新过程中出现错误:', error);
    ElMessage.error('刷新失败: ' + (error.message || '未知错误'));
  }
};

// 组件挂载时初始化数据
onMounted(async () => {
  // 检查是否已登录
  if (checkLoginStatus()) {
    console.log('用户已登录，开始获取数据...');
    await getCurrentUser();
    await getConversations();
    await getUnreadCount();
    
    // 初始化WebSocket连接
    initWebSocket();
  } else {
    console.log('用户未登录，请先登录');
    ElMessage.warning('请先登录后再使用聊天功能');
  }
  
  // 设置滚动监听
  setTimeout(() => {
    setupScrollListener();
  }, 1000);
});

// 组件卸载时清理
onUnmounted(() => {
  console.log('组件卸载，清理资源...');
  removeScrollListener();
});

</script>

<style lang="scss" scoped>
.base-content {
    display: flex;
    width: 100%;
    height: 100%;


    .left {
        flex: 1;
        display: flex;
        height: 100%;
        flex-shrink: 0;
        flex-direction: column;
        background-color: #fff;

        .search-box {
            position: relative;
            display: flex;
            padding: 24px;

            img.search-icon {
                position: absolute;
                width: 20px;
                height: 20px;
                left: 40px;
                top: 50%;
                transform: translateY(-50%);
            }

            input[type="text"] {
                box-sizing: border-box;
                font-size: 14px;
                width: 100%;
                height: 45px;
                padding: 12px;
                padding-left: 48px;
                border: none;
                outline: none;
                border-radius: 4px;
                background: #f7f8fa;
            }
        }

        .tags {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 0 23px;



            .tag {
                position: relative;
                display: flex;
                height: 30px;
                padding: 4px 10px;
                background: #f0f0f0;
                border-radius: 4px;

                img.more {
                    width: 20px;
                    height: 20px;
                }

                span {
                    font-size: 16px;
                }

                &.unread::after {
                    position: absolute;
                    display: block;
                    content: '';
                    top: -2px;
                    right: -2px;
                    height: 8px;
                    width: 8px;
                    background-color: #FF383C;
                    border-radius: 50%;
                }
            }
        }

        .users-box {
            flex: 1;
            width: 100%;
            display: flex;
            flex-direction: column;
            overflow: auto;
            flex-shrink: 0;
            gap: 12px;
            padding: 26px 12px;

            .loading, .empty {
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100px;
                color: #999;
                font-size: 14px;
            }
        }
    }

    .right {
        flex: 2;
        flex-shrink: 0;
        height: 100%;
        background: #f7f8fa;
        display: flex;
        flex-direction: column;

        .messages-container {
            flex: 1;
            overflow-y: auto;
            padding: 10px;
            margin-bottom: 120px; /* 为输入框留出空间 */
            
            .loading, .empty-messages {
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100px;
                color: #999;
                font-size: 14px;
            }
            
            .loading-more {
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 10px;
                color: #666;
                font-size: 12px;
                gap: 8px;
                
                .loading-spinner {
                    width: 16px;
                    height: 16px;
                    border: 2px solid #f3f3f3;
                    border-top: 2px solid #007bff;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
            }
            
            .pagination-info {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 8px;
                font-size: 12px;
                color: #999;
                border-top: 1px solid #eee;
                margin-top: 10px;
                
                .load-more-hint {
                    color: #007bff;
                    margin-top: 4px;
                }
                
                .no-more-hint {
                    color: #28a745;
                    margin-top: 4px;
                }
            }
            
            .messages-list {
                display: flex;
                flex-direction: column;
                gap: 10px;
                
                .message-item {
                    display: flex;
                    margin-bottom: 15px;
                    align-items: flex-start;
                    gap: 8px;
                    
                    &.own {
                        flex-direction: row-reverse;
                        
                        .message-content {
                          background: linear-gradient(90deg,#b58542, #dfbd81 100%);
                            color: white;
                        }
                    }
                    
                    &:not(.own) {
                        flex-direction: row;
                        
                        .message-content {
                            background: white;
                            color: #333;
                        }
                    }
                    
                    .message-avatar {
                        width: 32px;
                        height: 32px;
                        border-radius: 50%;
                        overflow: hidden;
                        flex-shrink: 0;
                        
                        img {
                            width: 100%;
                            height: 100%;
                            object-fit: cover;
                        }
                    }
                    
                    .message-content {
                        max-width: 70%;
                        padding: 8px 12px;
                        border-radius: 8px 0px 8px 8px;
                        /*border-radius: 8px;*/
                        box-shadow: 0 1px 2px rgba(0,0,0,0.1);
                        
                        .message-header {
                            margin-bottom: 4px;
                            
                            .message-username {
                                font-size: 12px;
                                color: #666;
                                font-weight: 500;
                            }
                        }
                        
                        .message-text {
                            font-size: 14px;
                            line-height: 1.4;
                            word-wrap: break-word;
                        }
                        
                        .message-time {
                            font-size: 12px;
                            opacity: 0.7;
                            margin-top: 4px;
                        }
                    }
                }
            }
        }

        .txtarea{
            position: absolute;
            border: none;
            width: 100%;
            bottom: 40px;
            outline: none;
            background-color: #f7f8fa;
            padding: 0 15px;
        }
        .toolbar{
            width: 68%;
            height: 40px;
            
            font-size: 16px;
            position: absolute;
            bottom: 180px;
            box-shadow: #f0f0f0 5px 5px 30px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 35px 0 15px;

            .btn{
                width: 80px;
                height: 24px;
                text-align: center;
                border: 1px solid #e0e0e0;
                border-radius: 4px;
                box-shadow: 0px 1px 0px 0px rgba(0,0,0,0.10); 
            }
            .mr{
                margin-right: 10px;
            }
        }
        .sendd{
            width: 65%;
            position: absolute;
            bottom: 20px;
            display: flex;
            justify-content: space-between;
            font-size: 14px;
        }
        .send{
            width: 76px;
            height: 32px;
            margin-left: 7px;
            border-radius: 4px;
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            background-image: linear-gradient(to right, #B58542, #DFBD81);
        }
    }
}

// 旋转动画
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
</style>