<template>
  <div class="base-content" :class="{ 'support-mode': props.mode === 'support' }">
      <div v-if="props.mode !== 'support'" class="left">
          <div class="search-box">
              <img src="@/assets/images/搜索 icon@2x.png" alt="" class="search-icon">
              <input 
                  type="text" 
                  placeholder="搜索30天内的联系人"
                  v-model="searchKeyword"
                  @input="handleSearch">
          </div>
          <div class="tags-container">
              <div class="tags">
                  <div class="tag" :class="{ active: activeTag === 'all' }" @click="switchTag('all')"><span>全部</span></div>
                  <div class="tag unread" :class="{ active: activeTag === 'unread' }" @click="switchTag('unread')">
                      <span>未读</span>
                      <span v-if="unreadCount > 0">[{{ unreadCount > 99 ? '99+' : unreadCount }}]</span>
                  </div>
                  <div class="tag" :class="{ active: activeTag === 'new_greeting' }" @click="switchTag('new_greeting')"><span>新招呼</span></div>
                  <div class="tag" :class="{ active: activeTag === 'communicating' }" @click="switchTag('communicating')"><span>沟通中</span></div>
                  <div class="tag"><img src="@/assets/images/更多_icon@2x.png" class="more"></div>
              </div>
              <button 
                  class="refresh-btn" 
                  @click="refreshAll" 
                  :disabled="loading"
                  :class="{ 'loading': loading }">
                  <span v-if="loading" class="refresh-icon spinning">⟳</span>
                  <span v-else class="refresh-icon">🔄</span>
                  <span class="refresh-text">{{ loading ? '刷新中...' : '刷新' }}</span>
              </button>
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
          <!-- 消息显示区域 -->
          <div class="messages-container" ref="messagesContainer">
              <!-- 加载更多历史消息的指示器 -->
              <div v-if="pagination.isLoadingMore" class="loading-more">
                  <div class="loading-spinner"></div>
                  <span>加载历史消息中...</span>
              </div>
              
              <!-- 对方正在输入提示 -->
              <div v-if="isTyping" class="typing-indicator">
                  <div class="typing-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                  </div>
                  <span class="typing-text">对方正在输入...</span>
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
                      <div class="message-avatar">
                          <img :src="message.isOwn ? getCurrentUserAvatar() : getUserAvatar(message)" 
                               :alt="message.isOwn ? getCurrentUserName() : getUserName(message)">
                      </div>
                      <div class="message-content">
                          <div class="message-header" v-if="!message.isOwn">
                              <span class="message-username">{{ getUserName(message) }}</span>
                          </div>
                          <!-- 简历消息特殊显示 -->
                          <div v-if="message.isResumeMessage && message.resumeData" class="resume-message">
                              <!-- 情况1: 对方请求我的简历（待处理）- 仅当是 REQUEST 类型消息时显示 -->
                              <div v-if="!message.isOwn && message.isRequestMessage && message.requestStatus === 'PENDING'" class="resume-card">
                                  <div class="resume-card-header">
                                      <div class="resume-icon-box">
                                          <svg viewBox="0 0 24 24" fill="currentColor" class="resume-svg-icon">
                                              <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20M9,13V11H15V13H9M9,17V15H13V17H9"/>
                                          </svg>
                                      </div>
                                      <div class="resume-text">
                                          对方想要获取您的简历，是否同意？
                                      </div>
                                  </div>
                                  <div class="resume-actions">
                                      <button class="resume-btn reject" @click="handleRejectResumeRequest(message)">拒绝</button>
                                      <button class="resume-btn accept" @click="handleAcceptResumeRequest(message)">同意</button>
                                  </div>
                              </div>
                              <!-- 情况2: 已有简历数据（对方已提供简历，contentType 为 resume/RESUME） -->
                              <div v-else-if="!message.isRequestMessage && (message.resumeData.resumeUrl || message.resumeData.resumeId)" class="resume-provided-card">
                                  <div class="resume-provided-header">
                                      <div class="resume-icon-wrapper">
                                          <svg viewBox="0 0 24 24" fill="currentColor" class="resume-icon-svg">
                                              <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20M12,12A2,2 0 0,0 10,14A2,2 0 0,0 12,16A2,2 0 0,0 14,14A2,2 0 0,0 12,12M16,19H8V18C8,16.67 10.67,16 12,16C13.33,16 16,16.67 16,18V19Z"/>
                                          </svg>
                                      </div>
                                      <div class="resume-info">
                                          <div class="resume-title">附件简历</div>
                                          <div class="resume-name">{{ message.resumeData.resumeName || '简历文件' }}</div>
                                      </div>
                                  </div>
                                  <button 
                                      v-if="message.resumeData.resumeId && message.resumeData.userId"
                                      class="resume-view-button"
                                      @click.stop="viewResume(message.resumeData.userId, message.resumeData.resumeId)">
                                      查看
                                  </button>
                                  <a
                                      v-else-if="message.resumeData.resumeUrl"
                                      :href="message.resumeData.resumeUrl"
                                      target="_blank"
                                      class="resume-view-button"
                                      @click.stop>
                                      查看
                                  </a>
                              </div>
                              <!-- 情况3: 自己发送的简历请求 -->
                              <div v-else-if="message.isOwn" class="resume-sent-text">
                                  📄 已向对方发送简历请求
                              </div>
                              <!-- 情况4: 请求已被处理 -->
                              <div v-else class="resume-status-text">
                                  📄 {{ message.requestStatus === 'ACCEPTED' ? '简历请求已同意' : (message.requestStatus === 'REJECTED' ? '简历请求已拒绝' : '简历请求') }}
                              </div>
                          </div>

                          <!-- 普通文本消息 -->
                          <div v-else class="message-text" :style="{
                              fontStyle: message.isSystemMessage ? 'normal' : 'normal',
                              fontSize: message.isSystemMessage ? '13px' : '15px',
                              whiteSpace: 'pre-wrap',
                              lineHeight: message.isSystemMessage ? '1.6' : '1.5'
                          }">{{ message.content }}</div>

                          <!-- 请求消息的操作按钮（仅对方发送的待处理请求显示） -->
                          <div v-if="message.isRequestMessage && !message.isOwn && message.requestStatus === 'PENDING'"
                               class="request-actions"
                               :style="{ marginTop: '12px', display: 'flex', gap: '8px', justifyContent: 'center' }">
                              <button
                                  class="request-btn confirm-btn"
                                  @click="handleConfirmRequest(message)"
                                  :style="{
                                      padding: '6px 16px',
                                      background: '#4CAF50',
                                      color: 'white',
                                      border: 'none',
                                      borderRadius: '4px',
                                      cursor: 'pointer',
                                      fontSize: '13px',
                                      fontWeight: '500'
                                  }">
                                  ✓ 确认
                              </button>
                              <button
                                  class="request-btn reject-btn"
                                  @click="handleRejectRequest(message)"
                                  :style="{
                                      padding: '6px 16px',
                                      background: '#f44336',
                                      color: 'white',
                                      border: 'none',
                                      borderRadius: '4px',
                                      cursor: 'pointer',
                                      fontSize: '13px',
                                      fontWeight: '500'
                                  }">
                                  ✗ 拒绝
                              </button>
                          </div>

                          <div class="message-time"
                               :style="{ 
                                   textAlign: message.isSystemMessage ? 'center' : (message.isOwn ? 'right' : 'left'),
                                   color: message.isSystemMessage ? 'rgba(255, 255, 255, 0.8)' : (message.isOwn ? 'rgba(255, 255, 255, 0.9)' : 'inherit'),
                                   fontSize: '11px',
                                   marginTop: '6px'
                               }">{{ formatMessageTime(message.timestamp) }}</div>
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
          
          <!-- 工具栏 -->
          <div class="toolbar">
              <div style="display:flex; align-items: center;">
<!--                  <div style="display:flex; align-items: center; position: relative;">-->
<!--                      <img class="mr" src="@/assets/images/icon1.png" style="width: 24px; height: 24px; cursor: pointer;" title="图片" />-->
<!--                      <img class="mr" src="@/assets/images/icon2.png" style="width: 24px; height: 24px; cursor: pointer;" title="文件" />-->
<!--                      <img class="mr" src="@/assets/images/icon3.png" style="width: 24px; height: 24px; cursor: pointer;" title="表情"/>-->

<!--                  </div>-->
                  <div v-if="isHR" style="display:flex; align-items: center; margin-left: 15px;">
                      <div class="btn mr" @click="handleRequestResume" title="向对方请求简历">求简历</div>
                      <div class="btn mr" @click="handleRequestPhone" title="向对方请求手机号">换电话</div>
                      <div class="btn mr" @click="handleRequestWechat" title="向对方请求微信号">接微信</div>
                      <div class="btn mr" @click="handleInterviewInvitation" title="发送面试邀请">约面试</div>
                  </div>
              </div>
              <div v-if="isHR">
                  <div class="btn" @click="handleMarkUnsuitable" title="标记该候选人不合适">不合适</div>
              </div>
          </div>

          <!-- 输入框 -->
          <textarea
              v-model="content"
              class="txtarea"
              placeholder="输入消息内容..."
              @keydown="handleKeydown">
          </textarea>

          <!-- 发送区域 -->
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
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import { chatAPI } from '@/apis/chat';
import { getResumeByUserIdAndResumeId } from '@/apis/user';
import { useUserStore } from '@/stores/user';
import { ElMessage, ElMessageBox } from 'element-plus';
import stompClient from '@/utils/stompClient';
import { wsConfig } from '@/config';
import { customerServiceAPI } from '@/apis/customerService';
import { logger } from '@/utils/logger';

const userStore = useUserStore();

// Props定义
const props = defineProps({
  mode: {
    type: String,
    default: 'user', // 'user' 或 'support'
  },
  conversationId: {
    type: String,
    default: null,
  },
  isHRMode: {
    type: Boolean,
    default: false, // 用户端默认 false，企业端传 true
  },
});

// Emits定义
const emit = defineEmits(['sessionClosed']);

// 响应式数据
const content = ref('');
const selectUser = ref(0);
const conversations = ref([]);
const currentUser = ref(null);
const unreadCount = ref(0);
const loading = ref(false);
const searchKeyword = ref('');
const activeTag = ref('all'); // 当前激活的标签：all, unread, new_greeting, communicating

// WebSocket相关数据
const isWebSocketConnected = ref(false);
const currentConversation = ref(null);
const messages = ref([]);
const isTyping = ref(false); // 对方是否正在输入
const typingTimer = ref(null); // 输入状态定时器
const onlineUsers = ref(new Set()); // 在线用户ID集合

// 消息容器引用
const messagesContainer = ref(null);

// 表情选择器
const showEmojiPicker = ref(false);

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

// 判断当前用户是否是 HR（招聘者）
// 通过 props.isHRMode 控制，企业端传 true，用户端传 false
const isHR = computed(() => {
  // 只在开发环境输出调试日志
  if (import.meta.env.DEV) {
    console.log('🔍 [isHR 判断]', {
      isHRMode: props.isHRMode,
      roles: userStore.roles
    });
  }
  
  return props.isHRMode;
});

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
  logger.error('聊天', '获取用户信息失败', error);
  logger.error('聊天', '错误详情', error.response?.data);
  ElMessage.error('获取用户信息失败: ' + (error.message || '未知错误'));
} finally {
  loading.value = false;
}
};

// 获取会话列表
const getConversations = async (status = 'all') => {
// 客服模式下不需要获取会话列表
if (props.mode === 'support') {
  return;
}

// 尝试从不同位置获取用户ID
const userId = currentUser.value?.user?.id;
               
if (!userId) {
  return;
}

try {
  loading.value = true;
  const response = await chatAPI.getConversations(userId, status);
  conversations.value = response.data || [];
  
  logger.group('获取会话列表');
  logger.info('聊天', '会话总数', conversations.value.length);
  logger.info('聊天', '会话未读数量', conversations.value.map(c => ({
    conversationId: c.conversationId,
    未读数: c.currentUserUnreadCount
  })));
  
  // 打印每个会话的 currentUserUnreadCount 详情
  console.log('📊 [未读数量详情]');
  conversations.value.forEach((conv, index) => {
    console.log(`会话${index + 1}:`, {
      conversationId: conv.conversationId,
      otherNickname: conv.otherNickname,
      currentUserUnreadCount: conv.currentUserUnreadCount,
      原始数据: conv
    });
  });
  
  // 在线用户状态将在 WebSocket 连接成功后获取
  logger.info('聊天', '会话列表加载完成，在线状态将通过 WebSocket 更新');
  logger.groupEnd();
  
  // 过滤掉客服对话（只在客服工作台显示）
  conversations.value = conversations.value.filter(conv => {
    return conv.conversationType !== 'CUSTOMER_SERVICE';
  });

  // 处理会话数据，确保每个会话都有必要的显示字段
  conversations.value = conversations.value.map(conv => {
    // 判断显示信息：优先显示公司+职位，如果没有则只显示昵称
    let displayInfo = '';
    if (conv.otherCompanyName && conv.otherHrTitle) {
      displayInfo = `${conv.otherCompanyName} | ${conv.otherHrTitle}`;
    } else if (conv.otherCompanyName) {
      displayInfo = conv.otherCompanyName;
    } else if (conv.otherHrTitle) {
      displayInfo = conv.otherHrTitle;
    }
    
    // 检查对方是否在线
    const isOnline = onlineUsers.value.has(String(conv.otherUserId));
    
    return {
      ...conv,
      id: conv.conversationId,
      userName: conv.otherNickname || `用户${conv.otherUserId}`,
      company: conv.otherCompanyName || '',
      position: conv.otherHrTitle || '',
      displayInfo: displayInfo, // 用于显示的组合信息
      lastMessage: conv.lastMessageContent || '暂无消息',
      lastMessageTime: conv.lastMessageTime || '--',
      unreadCount: conv.currentUserUnreadCount || 0,
      avatar: conv.otherAvatar || 'https://foruda.gitee.com/avatar/1677158053675527853/8997850_smmcat_1647827708.png!avatar200',
      isOnline: isOnline, // 在线状态
      applicationId: conv.applicationId // 保留申请ID，用于约面试等功能
    };
  });
  
} catch (error) {
  logger.error('聊天', '获取会话列表失败', error);
  ElMessage.error('获取会话列表失败: ' + (error.message || '未知错误'));
} finally {
  loading.value = false;
}
};

// 获取未读消息数量（带防抖机制，确保至少间隔3分钟）
let lastUnreadCountCallTime = 0; // 上次调用时间戳
const MIN_CALL_INTERVAL = 3 * 60 * 1000 + 10000; // 最小调用间隔：3分10秒（大于3分钟）

const getUnreadCount = async () => {
  // 检查距离上次调用的时间间隔
  const now = Date.now();
  const timeSinceLastCall = now - lastUnreadCountCallTime;
  
  if (timeSinceLastCall < MIN_CALL_INTERVAL) {
    const remainingTime = Math.ceil((MIN_CALL_INTERVAL - timeSinceLastCall) / 1000);
    logger.debug('聊天', `未读消息数量调用过于频繁，距离上次调用仅 ${Math.ceil(timeSinceLastCall / 1000)} 秒，还需等待 ${remainingTime} 秒`);
    return;
  }

  try {
    lastUnreadCountCallTime = now;
    const response = await chatAPI.getUnreadCount();
    unreadCount.value = response.data || 0;
    
    // 发送全局事件通知Universal组件更新未读消息数量
    const event = new CustomEvent('unreadCountUpdate', {
      detail: { count: unreadCount.value }
    });
    window.dispatchEvent(event);
    logger.debug('聊天', '发送全局未读数量事件', unreadCount.value);
  } catch (error) {
    logger.error('聊天', '获取未读消息数量失败', error);
  }
};

// 发送消息
const sendMessage = async () => {
if (!content.value.trim()) {
  ElMessage.warning('请输入消息内容');
  return;
}

// 客服模式下使用 currentConversation，普通模式下使用 conversations
let conversation;
if (props.mode === 'support') {
  if (!currentConversation.value) {
    ElMessage.warning('请选择聊天对象');
    return;
  }
  conversation = currentConversation.value;
} else {
if (!conversations.value[selectUser.value]) {
  ElMessage.warning('请选择聊天对象');
  return;
  }
  conversation = conversations.value[selectUser.value];
}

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
   // ElMessage.success('消息发送成功');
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
    logger.warn('聊天', 'WebSocket发送失败，使用备用方式');
   // ElMessage.warning('WebSocket连接异常，消息已保存到本地');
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
    logger.debug('聊天', '消息已添加到本地列表（备用方式）', newMessage);
    
    // 滚动到底部显示最新消息
    scrollToBottom();
    
    // 清空输入框
    content.value = '';
    
    // 更新本地会话列表
    conversation.lastMessage = messageData.content;
    conversation.lastMessageTime = new Date().toISOString();
  }
  
} catch (error) {
  logger.error('聊天', '发送消息失败', error);
  //ElMessage.error('发送消息失败: ' + (error.message || '未知错误'));
} finally {
  loading.value = false;
}
};

// 获取聊天历史记录
const getChatHistory = async (conversationId, page = 1, size = 30, isLoadMore = false) => {
if (!conversationId) {
  logger.warn('聊天', '会话ID为空，跳过获取历史记录');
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
      logger.warn('聊天', '未知的响应数据格式', response.data);
      logger.debug('聊天', '完整响应结构', JSON.stringify(response.data, null, 2));
    }
  } else {
    logger.warn('聊天', '响应数据为空', response);
  }
  
  // 更新分页状态
  pagination.value.currentPage = currentPage;
  pagination.value.totalPages = totalPages;
  pagination.value.totalCount = totalCount;
  pagination.value.hasMore = hasMore;
  
  // 处理消息列表
  if (messageList.length > 0) {
    const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
    logger.debug('聊天', '当前用户ID', currentUserId);
    
    // 按时间戳排序（确保消息按时间顺序显示）
    messageList.sort((a, b) => {
      const timeA = new Date(a.timestamp || 0).getTime();
      const timeB = new Date(b.timestamp || 0).getTime();
      return timeA - timeB;
    });
    
    const processedMessages = messageList.map((msg, index) => {
      // 优先使用后端返回的 isOwn，如果没有则自己计算
      const isOwn = msg.isOwn !== undefined
        ? msg.isOwn
        : String(msg.sendId) === String(currentUserId);
      
      // 检查是否是请求类型的消息
      const isRequestMessage = msg.contentType === 'REQUEST' ||
                              msg.messageType === 'REQUEST' ||
                              (msg.requestType && ['REQUEST_PHONE', 'REQUEST_WECHAT', 'REQUEST_INTERVIEW', 'REQUEST_RESUME', 'EXCHANGE_PHONE', 'EXCHANGE_WECHAT'].includes(msg.requestType));

      // 尝试解析 content 中的 JSON（如果是简历消息）
      let parsedContent = null;
      if (msg.content && typeof msg.content === 'string' && msg.content.startsWith('{')) {
        try {
          parsedContent = JSON.parse(msg.content);
        } catch (e) {
          // 不是有效的 JSON，忽略
        }
      }

      // 检查是否是简历类型的消息
      const isResumeMessage = msg.contentType === 'RESUME' ||
                             msg.messageType === 'RESUME' ||
                             msg.type === 'resume' ||
                             parsedContent?.type === 'resume' ||
                             (msg.resumeUrl || msg.resumeData || msg.resumeId || parsedContent?.resumeId);

      // 构建简历数据
      let resumeData = null;
      let displayContent = msg.content;
      if (isResumeMessage) {
        const data = parsedContent || msg;
        logger.group('简历消息', true);
        logger.debug('聊天', '原始消息', msg);
        logger.debug('聊天', '解析后的内容', parsedContent);
        logger.debug('聊天', '合并后的数据', data);
        logger.debug('聊天', '所有字段', Object.keys(data));
        logger.groupEnd();

        resumeData = msg.resumeData || {
          resumeUrl: data.resumeUrl || data.url || data.link,
          resumeName: data.resumeName || data.nickname || data.name,
          resumeId: data.resumeId || data.id,
          userName: data.userName || data.nickname || data.name,
          avatar: data.avatar,
          userId: data.userId
        };
        // 如果是简历消息，设置友好的显示内容
        if (!msg.content || msg.content.startsWith('{')) {
          displayContent = `📄 ${data.nickname || data.resumeName || '对方'}的简历`;
        }
      }
      
      return {
        ...msg,
        content: displayContent,
        isOwn: isOwn,
        isRequestMessage: isRequestMessage,
        isResumeMessage: isResumeMessage,
        resumeData: resumeData,
        requestStatus: msg.requestStatus || msg.status || 'PENDING',
        requestType: msg.requestType || msg.subType,
        // 确保时间戳格式正确
        timestamp: msg.timestamp || new Date().toISOString(),
        // 确保有唯一ID
        id: msg.id || `msg_${Date.now()}_${index}`
      };
    });
    
    // 过滤掉与简历消息重复的 CONFIRM 消息（如 "已提供简历：xxx"）
    // 因为简历卡片已经显示了相同的信息
    const resumeMessageIds = new Set(
      processedMessages
        .filter(m => m.isResumeMessage && m.resumeData?.resumeId)
        .map(m => m.replyToId)
        .filter(Boolean)
    );
    
    const filteredMessages = processedMessages.filter(msg => {
      // 如果是 CONFIRM 类型且内容包含"已提供简历"，检查是否有对应的简历消息
      if (msg.contentType === 'CONFIRM' && msg.content?.includes('已提供简历')) {
        // 检查是否存在同一个 replyToId 的简历消息
        const hasResumeMessage = processedMessages.some(
          m => m.isResumeMessage && m.replyToId === msg.replyToId && m.id !== msg.id
        );
        if (hasResumeMessage) {
          return false; // 过滤掉重复的确认消息
        }
      }
      return true;
    });
    
    // 调试：统计消息的 sendId 分布
    console.log('📝 [消息统计]');
    logger.debug('聊天', '当前用户ID', currentUserId);
    console.log('消息总数:', filteredMessages.length);
    console.log('消息sendId分布:', filteredMessages.map(m => ({
      id: m.id,
      sendId: m.sendId,
      recvId: m.recvId,
      isOwn: m.isOwn,
      content: m.content?.substring(0, 15) + '...'
    })));
    
    if (isLoadMore) {
      // 加载更多时，将新消息添加到现有消息列表的开头
      messages.value = [...filteredMessages, ...messages.value];
      logger.info('聊天', `加载了 ${filteredMessages.length} 条历史消息，当前总消息数: ${messages.value.length}`);
    } else {
      // 首次加载时，直接设置消息列表
      messages.value = filteredMessages;
      // 滚动到底部显示最新消息
      scrollToBottom();
    }
    
    // 提示用户加载状态
    if (isLoadMore) {
      ElMessage.success(`加载了 ${messageList.length} 条历史消息`);
    } else if (hasMore) {
      logger.info('聊天', `还有更多消息 (${totalCount - messageList.length} 条未加载)`);
      ElMessage.info(`已加载 ${messageList.length}/${totalCount} 条消息，滚动到顶部可加载更多`);
    }
  } else {
    if (!isLoadMore) {
      logger.info('聊天', '没有找到消息记录');
      messages.value = [];
    } else {
      logger.info('聊天', '没有更多历史消息');
      ElMessage.info('没有更多历史消息了');
    }
  }
  
} catch (error) {
  logger.error('聊天', '获取聊天历史记录失败', error);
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
logger.debug('聊天', '发送未读消息数量更新事件', unreadCount.value);
};

// 标记消息为已读（使用WebSocket）
const markMessagesAsRead = async (conversationId, messageIds = []) => {
try {
  // 检查 WebSocket 连接状态
  if (!isWebSocketConnected.value || !stompClient.isConnected) {
    logger.warn('聊天', 'WebSocket未连接，无法发送已读标记');
    return;
  }
  
  // 获取当前用户ID
  const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
  
  // 查找当前会话信息
  const conversation = conversations.value.find(conv => conv.conversationId === conversationId);
  
  if (!conversation) {
    logger.warn('聊天', '找不到会话信息');
    return;
  }
  
  // 确定消息发送者ID（对方的ID）
  let senderId;
  if (String(conversation.user1Id) === String(currentUserId)) {
    senderId = String(conversation.user2Id);
  } else {
    senderId = String(conversation.user1Id);
  }
  
  // 检查是否是自己和自己的会话
  if (String(conversation.user1Id) === String(conversation.user2Id)) {
    logger.warn('聊天', '自己和自己的会话，跳过标记已读');
    return;
  }
  
  // 如果messageIds为空，收集所有未读消息ID
  let idsToMark = messageIds;
  if (!messageIds || messageIds.length === 0) {
    // 获取所有对方发送的未读消息ID
    const unreadMessages = messages.value.filter(msg => !msg.isOwn && !msg.isRead);
    
    idsToMark = unreadMessages
      .map(msg => msg.id)
      .filter(id => id);
  }
  
  // 如果有消息需要标记
  if (idsToMark && idsToMark.length > 0) {
    logger.groupEnd();
    console.log('📤 [发送已读标记]');
    console.log('会话ID:', conversationId);
    console.log('发送者ID:', senderId);
    console.log('消息ID列表:', idsToMark);
    
    // 使用 WebSocket 发送已读状态
    const result = stompClient.markAsRead(conversationId, senderId, idsToMark);
    console.log('发送结果:', result ? '成功' : '失败');
    logger.groupEnd();
    
    // 本地更新消息已读状态
    if (Array.isArray(idsToMark)) {
      messages.value.forEach(msg => {
        if (idsToMark.includes(msg.id)) {
          msg.isRead = true;
        }
      });
    }
  }
} catch (error) {
  logger.error('聊天', '标记消息已读失败', error);
}
};

// 选择会话
const selectConversation = async (index) => {
selectUser.value = index;

// 取消上一个会话的输入状态订阅
if (currentConversation.value) {
  stompClient.unsubscribeTypingStatus(currentConversation.value.conversationId);
}

currentConversation.value = conversations.value[index];

// 清空当前会话的未读数量
if (currentConversation.value) {
  logger.group('选择会话');
  logger.debug('聊天', '会话ID', currentConversation.value.conversationId);
  logger.debug('聊天', '选择前未读数', currentConversation.value.unreadCount);
  
  // 重置输入状态
  isTyping.value = false;
  
  currentConversation.value.unreadCount = 0;
  // 重新计算总未读数量
  updateUnreadCount();
  
  // 先获取聊天历史记录
  await getChatHistory(currentConversation.value.conversationId, 1, 30);
  
  // 获取完历史记录后，标记消息已读
  await markMessagesAsRead(currentConversation.value.conversationId);
  
  // 订阅当前会话的输入状态
  stompClient.subscribeTypingStatus(currentConversation.value.conversationId);
  
  logger.groupEnd();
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
const switchTag = async (tag) => {
logger.debug('聊天', '切换到标签', tag);
activeTag.value = tag;

// 根据标签重新获取会话列表
await getConversations(tag);
};

const closeFn = () => {
  // 关闭聊天抽屉的逻辑
  logger.debug('聊天', '关闭聊天抽屉');
}

// 检查WebSocket服务是否可用
const checkWebSocketService = async () => {
try {
  const response = await fetch(wsConfig.fullUrl, {
    method: 'GET',
    mode: 'no-cors'
  });
  logger.debug('聊天', 'WebSocket服务检查完成');
  return true;
} catch (error) {
  logger.error('聊天', 'WebSocket服务不可用', error);
 // ElMessage.error('WebSocket服务不可用，请确保后端服务正在运行');
  return false;
}
};

// 初始化WebSocket连接
const initWebSocket = async () => {
const userId = currentUser.value?.user?.id || userStore.userInfo?.id;
const token = userStore.getToken();

if (!userId || !token) {
  logger.warn('聊天', '用户ID或Token不存在，跳过WebSocket连接');
  return;
}

logger.info('聊天', '初始化WebSocket连接，用户ID', userId);

// 先检查WebSocket服务是否可用
const serviceAvailable = await checkWebSocketService();
if (!serviceAvailable) {
  return;
}

// 设置WebSocket回调
stompClient.setOnConnectCallback(async () => {
  console.log('WebSocket连接成功');
  isWebSocketConnected.value = true;
 // ElMessage.success('聊天连接已建立');
  
  // WebSocket 连接成功后，获取当前在线用户列表
  console.log('✅ [在线状态] WebSocket 已连接，获取在线用户列表...');
  
  try {
    // 获取在线用户列表（后端返回用户ID数组）
    const onlineRes = await chatAPI.getOnlineUsers();
    const onlineUserIds = onlineRes.data || [];
    
    logger.debug('聊天', 'API返回的在线用户ID列表', onlineUserIds);
    
    // 将在线用户ID添加到Set中
    if (onlineUserIds.length > 0) {
      onlineUserIds.forEach(id => {
        onlineUsers.value.add(String(id));
      });
      logger.debug('聊天', '当前在线用户数量', onlineUsers.value.size);
      logger.debug('聊天', '在线用户ID列表', Array.from(onlineUsers.value));
      
      // 更新会话列表的在线状态
      conversations.value = conversations.value.map(conv => {
        const isOnline = onlineUsers.value.has(String(conv.otherUserId));
        if (isOnline) {
          logger.debug('聊天', `用户 ${conv.otherUserId} (${conv.userName}) 在线`);
        }
        return { ...conv, isOnline };
      });
    } else {
      logger.debug('聊天', '当前没有在线用户');
    }
  } catch (error) {
    logger.warn('聊天', '获取在线用户列表失败', error);
  }
});

stompClient.setOnDisconnectCallback(() => {
  logger.warn('聊天', 'WebSocket连接断开');
  isWebSocketConnected.value = false;
  // ElMessage.warning('聊天连接已断开');
});

stompClient.setOnErrorCallback((error) => {
  logger.error('聊天', 'WebSocket连接错误', error);
  isWebSocketConnected.value = false;
 // ElMessage.error('聊天连接出现错误，请检查后端服务是否运行');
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
  logger.debug('聊天', '收到消息', message);
  
  // 检查消息类型
  if (message.type === 'alone') {
    // 这是私聊消息，直接使用消息数据
    const messageData = message;
    
    // 验证消息数据完整性（简历消息可能没有 content）
    if (!messageData.conversationId) {
      return;
    }
    
    // 如果是简历消息但没有 content，设置默认内容
    if (messageData.type === 'resume' && !messageData.content) {
      messageData.content = `📄 ${messageData.nickname || '对方'}的简历`;
    }

    // 添加到消息列表
    const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
    // 优先使用后端返回的 isOwn，如果没有则自己计算
    const isOwn = messageData.isOwn !== undefined
      ? messageData.isOwn
      : String(messageData.sendId) === String(currentUserId);
    
    const existingMessage = messages.value.find(msg => 
      msg.content === messageData.content && 
      String(msg.sendId) === String(messageData.sendId) && // 转换为字符串比较
      msg.conversationId === messageData.conversationId &&
      Math.abs(new Date(msg.timestamp).getTime() - new Date(messageData.timestamp).getTime()) < 3000 // 3秒内认为是重复
    );
    
    if (existingMessage) {
      return;
    }
    
    // 检查是否是请求类型的消息
    const isRequestMessage = messageData.contentType === 'REQUEST' ||
                            messageData.messageType === 'REQUEST' ||
                            (messageData.requestType && ['REQUEST_PHONE', 'REQUEST_WECHAT', 'REQUEST_INTERVIEW', 'REQUEST_RESUME', 'EXCHANGE_PHONE', 'EXCHANGE_WECHAT'].includes(messageData.requestType));

    // 尝试解析 content 中的 JSON（如果是简历消息）
    let parsedContent = null;
    if (messageData.content && typeof messageData.content === 'string' && messageData.content.startsWith('{')) {
      try {
        parsedContent = JSON.parse(messageData.content);
      } catch (e) {
        // 不是有效的 JSON，忽略
      }
    }

    // 检查是否是简历类型的消息
    const isResumeMessage = messageData.contentType === 'RESUME' ||
                           messageData.messageType === 'RESUME' ||
                           messageData.type === 'resume' ||
                           parsedContent?.type === 'resume' ||
                           (messageData.resumeUrl || messageData.resumeData || messageData.resumeId || parsedContent?.resumeId);

    // 构建简历数据
    let resumeData = null;
    if (isResumeMessage) {
      const data = parsedContent || messageData;
      resumeData = messageData.resumeData || {
        resumeUrl: data.resumeUrl,
        resumeName: data.resumeName || data.nickname,
        resumeId: data.resumeId,
        userName: data.userName || data.nickname,
        avatar: data.avatar,
        userId: data.userId
      };
      // 如果是简历消息，设置友好的显示内容
      if (!messageData.content || messageData.content.startsWith('{')) {
        messageData.content = `📄 ${data.nickname || data.resumeName || '对方'}的简历`;
      }
    }
    
    const newMessage = {
      ...messageData,
      id: messageData.id || Date.now() + Math.random(),
      isOwn: isOwn,
      isRequestMessage: isRequestMessage,
      isResumeMessage: isResumeMessage,
      resumeData: resumeData,
      requestStatus: messageData.requestStatus || messageData.status || 'PENDING',
      requestType: messageData.requestType || messageData.subType,
      timestamp: messageData.timestamp || new Date().toISOString()
    };
    
    logger.group('处理消息', true);
    logger.debug('聊天', '消息信息', {
      isRequestMessage,
      contentType: messageData.contentType,
      messageType: messageData.messageType,
      requestType: messageData.requestType,
      requestStatus: newMessage.requestStatus,
      isOwn,
      content: messageData.content
    });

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
    logger.info('聊天', '用户上线', message.userId);
    
    // 添加到在线用户集合
    onlineUsers.value.add(String(message.userId));
    logger.debug('聊天', '当前在线用户列表', Array.from(onlineUsers.value));
    
    // 更新所有会话的在线状态
    conversations.value = conversations.value.map(conv => {
      if (String(conv.otherUserId) === String(message.userId  )) {
        logger.debug('聊天', '更新会话在线状态', conv.conversationId, '-> 在线');
        return { ...conv, isOnline: true };
      }
      return conv;
    });
    
    // 触发 computed 重新计算
    updateTotalUnreadCount();
    
  } else if (message.type === 'offline') {
    // 这是用户下线通知
    logger.info('聊天', '用户下线', message.userId);
    
    // 从在线用户集合中移除
    onlineUsers.value.delete(String(message.userId));
    logger.debug('聊天', '当前在线用户列表', Array.from(onlineUsers.value));
    
    // 更新所有会话的离线状态
    conversations.value = conversations.value.map(conv => {
      if (String(conv.otherUserId) === String(message.userId)) {
        logger.debug('聊天', '更新会话离线状态', conv.conversationId, '-> 离线');
        return { ...conv, isOnline: false };
      }
      return conv;
    });
    
    // 触发 computed 重新计算
    updateTotalUnreadCount();
  } else if (message.type === 'typing') {
    // 这是输入状态通知
    logger.debug('聊天', '输入状态通知', message);
    
    // 只处理当前会话的输入状态
    if (currentConversation.value && message.conversationId === currentConversation.value.conversationId) {
      // 检查是否是对方在输入（不是自己）
      const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
      if (String(message.userId) !== String(currentUserId)) {
        isTyping.value = message.isTyping;
        logger.debug('聊天', '对方正在输入状态', message.isTyping);
        
        // 如果对方正在输入，3秒后自动隐藏提示
        if (message.isTyping) {
          if (typingTimer.value) {
            clearTimeout(typingTimer.value);
          }
          typingTimer.value = setTimeout(() => {
            isTyping.value = false;
          }, 3000);
        }
      }
    }
  } else if (message.type === 'read') {
    // 这是消息已读通知
    logger.groupEnd();
    console.log('📥 [收到已读通知]');
    console.log('完整消息:', message);
    console.log('会话ID:', message.conversationId);
    console.log('消息ID列表:', message.messageIds);
    console.log('未读数量:', message.unreadCount);
    
    // 更新本地消息的已读状态
    if (message.messageIds) {
      const readIds = message.messageIds.split(',').map(id => parseInt(id)).filter(id => !isNaN(id));
      
      messages.value.forEach(msg => {
        if (readIds.includes(msg.id)) {
          msg.isRead = true;
        }
      });
    } else {
      // 如果没有指定消息ID列表，表示标记整个会话为已读
      messages.value.forEach(msg => {
        if (!msg.isOwn && !msg.isRead) {
          msg.isRead = true;
        }
      });
    }
    
    // 更新会话列表中的未读数量（使用后端返回的实际未读数量）
    if (message.conversationId) {
      const conv = conversations.value.find(c => c.conversationId === message.conversationId);
      if (conv) {
        const oldUnreadCount = conv.unreadCount;
        // 优先使用后端返回的实际未读数量，如果没有则使用计算值
        if (message.unreadCount !== undefined && message.unreadCount !== null) {
          conv.unreadCount = message.unreadCount;
        } else {
          // 降级方案：如果没有提供未读数量，则根据消息ID数量计算
          const readCount = message.messageIds ? message.messageIds.split(',').length : 0;
          conv.unreadCount = Math.max(0, (conv.unreadCount || 0) - readCount);
        }
        logger.debug('聊天', '未读数量变化', `${oldUnreadCount} → ${conv.unreadCount}`);
        updateUnreadCount();
      }
    }
    
    logger.groupEnd();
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
  } else if (message.type === 'request') {
    // 这是请求消息（简历、手机号、微信、面试）
    logger.info('聊天', '收到请求消息', message);

    const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
    const isOwn = String(message.sendId) === String(currentUserId);

    // 构建请求消息内容
    let requestContent = '';
    const requestTypeMap = {
      'REQUEST_RESUME': '📄 请求简历',
      'REQUEST_PHONE': '📱 请求手机号',
      'REQUEST_WECHAT': '💬 请求微信号',
      'REQUEST_INTERVIEW': '📅 邀请面试',
      'EXCHANGE_PHONE': '🔄 交换手机号',
      'EXCHANGE_WECHAT': '🔄 交换微信号'
    };

    requestContent = requestTypeMap[message.requestType] || '收到请求';
    if (message.requestNote) {
      requestContent += '\n说明：' + message.requestNote;
    }
    if (message.suggestedTime) {
      requestContent += '\n建议时间：' + message.suggestedTime;
    }
    if (message.interviewLocation) {
      requestContent += '\n面试地点：' + message.interviewLocation;
    }

    const requestMessage = {
      ...message,
      id: message.id || Date.now() + Math.random(),
      content: requestContent,
      isOwn: isOwn,
      isRequestMessage: true,
      requestStatus: message.requestStatus || 'PENDING',
      timestamp: message.timestamp || new Date().toISOString()
    };

    messages.value.push(requestMessage);
    scrollToBottom();

  } else if (message.type === 'request_confirmed' || message.type === 'request_rejected') {
    // 请求被确认或拒绝
    logger.info('聊天', '请求响应', message);

    const statusText = message.type === 'request_confirmed' ? '✅ 已确认' : '❌ 已拒绝';
    let responseContent = statusText;

    if (message.providedInfo) {
      responseContent += '\n提供的信息：' + message.providedInfo;
    }
    if (message.note) {
      responseContent += '\n备注：' + message.note;
    }
    if (message.rejectReason) {
      responseContent += '\n拒绝原因：' + message.rejectReason;
    }

    const currentUserId = currentUser.value?.user?.id || userStore.userInfo?.id;
    const isOwn = String(message.sendId) === String(currentUserId);

    const responseMessage = {
      ...message,
      id: message.id || Date.now() + Math.random(),
      content: responseContent,
      isOwn: isOwn,
      isSystemMessage: true,
      timestamp: message.timestamp || new Date().toISOString()
    };

    messages.value.push(responseMessage);
    scrollToBottom();

  } else if (message.type === 'error') {
    // 这是错误消息
    logger.error('聊天', '聊天错误通知', message);
  //  ElMessage.error(`聊天错误: ${message.message || '未知错误'}`);
  } else {
    logger.warn('聊天', '其他类型消息', message.type, message);
    logger.warn('聊天', '未知消息类型，跳过处理');
  }
  
} catch (error) {
  logger.error('聊天', '处理消息失败', error);
}
};

// 表情选择器方法
const toggleEmojiPicker = () => {
  showEmojiPicker.value = !showEmojiPicker.value;
};

const onSelectEmoji = (emoji) => {
  content.value += emoji.code;
  showEmojiPicker.value = false;
};

// 输入状态发送定时器
let inputTimer = null;
let isInputting = false;

const handleKeydown = (e) => {
// Enter键发送消息
if (e.key === 'Enter' && !e.ctrlKey) {
  e.preventDefault();
  sendMessage();
  
  // 发送消息后停止输入状态
  sendTypingStatus(false);
  isInputting = false;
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
    logger.debug('聊天', '内容', content)
  // 重新设置光标位置到换行符后面
  setTimeout(() => {
    e.target.selectionStart = e.target.selectionEnd = start + 1;
  }, 0);
}

// 发送正在输入状态（防抖处理）
if (!isInputting && currentConversation.value) {
  sendTypingStatus(true);
  isInputting = true;
}

// 清除之前的定时器
if (inputTimer) {
  clearTimeout(inputTimer);
}

// 3秒后自动发送停止输入状态
inputTimer = setTimeout(() => {
  sendTypingStatus(false);
  isInputting = false;
}, 3000);
}

// 发送输入状态
const sendTypingStatus = (isTyping) => {
if (!currentConversation.value) return;

try {
  stompClient.sendTypingStatus(currentConversation.value.conversationId, isTyping);
  console.log('发送输入状态:', isTyping);
} catch (error) {
  console.error('发送输入状态失败:', error);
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

// 格式化面试时间
const formatInterviewTime = (timeString) => {
if (!timeString) return '待定';
const date = new Date(timeString);
return date.toLocaleString('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false
});
};

// ==================== 新增：聊天请求功能 ====================

// 请求简历
const handleRequestResume = async () => {
  if (!currentConversation.value) {
    ElMessage.warning('请先选择一个会话');
    return;
  }

  try {
    await ElMessageBox.prompt('请输入请求说明（可选）', '请求简历', {
      confirmButtonText: '发送',
      cancelButtonText: '取消',
      inputPlaceholder: '例如：想了解您的详细工作经历'
    }).then(async ({ value }) => {
      loading.value = true;
      console.log('📤 [请求简历] 发送HTTP请求...');
      const response = await chatAPI.requestResume(
        currentConversation.value.conversationId,
        value || ''
      );
      console.log('📤 [请求简历] HTTP响应:', response);

      if (response.code === 200) {
        ElMessage.success('简历请求已发送');
        
        // 添加消息到本地聊天列表
        const newMessage = {
          id: Date.now() + Math.random(),
          content: `📄 已向对方发送简历请求${value ? '\n说明：' + value : ''}`,
          isOwn: true,
          timestamp: new Date().toISOString(),
          conversationId: currentConversation.value.conversationId
        };
        messages.value.push(newMessage);
        scrollToBottom();
      }
    });
  } catch (error) {
    if (error !== 'cancel') {
      console.error('请求简历失败:', error);
      ElMessage.error('请求简历失败: ' + (error.message || '未知错误'));
    }
  } finally {
    loading.value = false;
  }
};

// 请求手机号
const handleRequestPhone = async () => {
  if (!currentConversation.value) {
    ElMessage.warning('请先选择一个会话');
    return;
  }

  try {
    await ElMessageBox.prompt('请输入请求说明（可选）', '请求手机号', {
      confirmButtonText: '发送',
      cancelButtonText: '取消',
      inputPlaceholder: '例如：方便后续电话沟通'
    }).then(async ({ value }) => {
      loading.value = true;
      console.log('📤 [请求手机号] 发送HTTP请求...');
      const response = await chatAPI.requestPhone(
        currentConversation.value.conversationId,
        value || ''
      );
      console.log('📤 [请求手机号] HTTP响应:', response);

      if (response.code === 200) {
        ElMessage.success('手机号请求已发送');
        
        const newMessage = {
          id: Date.now() + Math.random(),
          content: `📱 已向对方发送手机号请求${value ? '\n说明：' + value : ''}`,
          isOwn: true,
          timestamp: new Date().toISOString(),
          conversationId: currentConversation.value.conversationId
        };
        messages.value.push(newMessage);
        scrollToBottom();
      }
    });
  } catch (error) {
    if (error !== 'cancel') {
      console.error('请求手机号失败:', error);
      ElMessage.error('请求手机号失败: ' + (error.message || '未知错误'));
    }
  } finally {
    loading.value = false;
  }
};

// 请求微信
const handleRequestWechat = async () => {
  if (!currentConversation.value) {
    ElMessage.warning('请先选择一个会话');
    return;
  }

  try {
    await ElMessageBox.prompt('请输入请求说明（可选）', '请求微信号', {
      confirmButtonText: '发送',
      cancelButtonText: '取消',
      inputPlaceholder: '例如：方便微信沟通'
    }).then(async ({ value }) => {
      loading.value = true;
      console.log('📤 [请求微信] 发送HTTP请求...');
      const response = await chatAPI.requestWechat(
        currentConversation.value.conversationId,
        value || ''
      );
      console.log('📤 [请求微信] HTTP响应:', response);

      if (response.code === 200) {
        ElMessage.success('微信号请求已发送');
        
        const newMessage = {
          id: Date.now() + Math.random(),
          content: `💬 已向对方发送微信号请求${value ? '\n说明：' + value : ''}`,
          isOwn: true,
          timestamp: new Date().toISOString(),
          conversationId: currentConversation.value.conversationId
        };
        messages.value.push(newMessage);
        scrollToBottom();
      }
    });
  } catch (error) {
    if (error !== 'cancel') {
      console.error('请求微信号失败:', error);
      ElMessage.error('请求微信号失败: ' + (error.message || '未知错误'));
    }
  } finally {
    loading.value = false;
  }
};

// 处理面试邀请
const handleInterviewInvitation = async () => {
try {
  // 检查是否选择了会话
  if (!currentConversation.value) {
    ElMessage.warning('请先选择一个会话');
    return;
  }
  
  const conversationId = currentConversation.value.conversationId;
  
  if (!conversationId) {
    ElMessage.warning('会话信息异常，无法发送面试邀请');
    return;
  }
  
  // 确认发送面试邀请
  await ElMessageBox.confirm(
    '确定要向该候选人发送面试邀请吗？',
    '发送面试邀请',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'info',
    }
  );
  
  loading.value = true;
  
  // 调用面试邀请接口（使用 conversationId）
  const response = await chatAPI.requestInterview(conversationId);
  
  if (response.code === 200 || response.data) {
    ElMessage.success('面试邀请已发送');
    
    // 获取面试详情数据
    const interviewData = response.data || {};
    
    // 构建详细的面试邀请消息
    let messageContent = '📅 面试邀请已发送\n';
    
    if (interviewData.interviewTime) {
      messageContent += `\n⏰ 面试时间：${formatInterviewTime(interviewData.interviewTime)}`;
    }
    
    if (interviewData.interviewLocation) {
      messageContent += `\n📍 面试地点：${interviewData.interviewLocation}`;
    }
    
    if (interviewData.interviewType) {
      messageContent += `\n📋 面试类型：${interviewData.interviewType}`;
    }
    
    if (interviewData.interviewerName) {
      messageContent += `\n👤 面试官：${interviewData.interviewerName}`;
      if (interviewData.interviewerTitle) {
        messageContent += ` (${interviewData.interviewerTitle})`;
      }
    }
    
    if (interviewData.contactPhone) {
      messageContent += `\n📞 联系电话：${interviewData.contactPhone}`;
    }
    
    if (interviewData.contactEmail) {
      messageContent += `\n📧 联系邮箱：${interviewData.contactEmail}`;
    }
    
    if (interviewData.duration && interviewData.duration > 0) {
      messageContent += `\n⏱️ 预计时长：${interviewData.duration}分钟`;
    }
    
    if (interviewData.requiredMaterials) {
      messageContent += `\n📎 需要准备：${interviewData.requiredMaterials}`;
    }
    
    if (interviewData.interviewNotes) {
      messageContent += `\n💡 备注：${interviewData.interviewNotes}`;
    }
    
    if (interviewData.allowReschedule) {
      messageContent += `\n\n✅ 如时间不合适，可申请调整`;
    }
    
    // 在聊天中添加系统消息
    const systemMessage = {
      id: Date.now() + Math.random(),
      content: messageContent,
      contentType: 'system',
      isOwn: false,
      isSystemMessage: true,
      timestamp: new Date().toISOString(),
      conversationId: currentConversation.value.conversationId,
      interviewData: interviewData // 保存原始数据，以备后用
    };
    
    messages.value.push(systemMessage);
    scrollToBottom();
    
    // 更新会话列表中的最后消息
    const conversationIndex = conversations.value.findIndex(
      conv => conv.conversationId === currentConversation.value.conversationId
    );
    
    if (conversationIndex !== -1) {
      conversations.value[conversationIndex].lastMessage = '已发送面试邀请';
      conversations.value[conversationIndex].lastMessageTime = new Date().toISOString();
    }
  } else {
    ElMessage.error(response.message || '发送面试邀请失败');
  }
  
} catch (error) {
  if (error !== 'cancel') {
    console.error('发送面试邀请失败:', error);
    ElMessage.error('发送面试邀请失败: ' + (error.message || '未知错误'));
  }
} finally {
  loading.value = false;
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

// 查看简历（通过 userId 和 resumeId 获取简历详情，然后打开附件）
const viewResume = async (userId, resumeId) => {
  if (!userId || !resumeId) {
    ElMessage.warning('简历信息不完整');
    return;
  }

  try {
    loading.value = true;
    // 调用 API 获取简历详情
    const response = await getResumeByUserIdAndResumeId(userId, resumeId);
    if (response.code === 0 && response.data) {
      const resumeData = response.data;
      // 从 attachments 中获取第一个附件的 fileUrl
      if (resumeData.attachments && resumeData.attachments.length > 0) {
        const fileUrl = resumeData.attachments[0].fileUrl;
        if (fileUrl) {
          // 在新窗口打开简历文件
          window.open(fileUrl, '_blank');
        } else {
          ElMessage.warning('简历附件链接不存在');
        }
      } else {
        ElMessage.warning('该简历暂无附件');
      }
    } else {
      ElMessage.error(response.message || '获取简历详情失败');
    }
  } catch (error) {
    console.error('获取简历详情失败:', error);
    ElMessage.error('获取简历详情失败');
  } finally {
    loading.value = false;
  }
};

// 同意简历请求
const handleAcceptResumeRequest = async (message) => {
  console.log('同意简历请求:', message);
  try {
    loading.value = true;
    // TODO: 调用后端接口同意简历请求
    // const response = await chatAPI.acceptResumeRequest(message.id);
    ElMessage.success('已同意简历请求');

    // 更新消息状态
    const msgIndex = messages.value.findIndex(m => m.id === message.id);
    if (msgIndex !== -1) {
      messages.value[msgIndex].requestStatus = 'ACCEPTED';
    }
  } catch (error) {
    console.error('同意简历请求失败:', error);
    ElMessage.error('操作失败');
  } finally {
    loading.value = false;
  }
};

// 拒绝简历请求
const handleRejectResumeRequest = async (message) => {
  console.log('拒绝简历请求:', message);
  try {
    loading.value = true;
    // TODO: 调用后端接口拒绝简历请求
    // const response = await chatAPI.rejectResumeRequest(message.id);
    ElMessage.success('已拒绝简历请求');

    // 更新消息状态
    const msgIndex = messages.value.findIndex(m => m.id === message.id);
    if (msgIndex !== -1) {
      messages.value[msgIndex].requestStatus = 'REJECTED';
    }
  } catch (error) {
    console.error('拒绝简历请求失败:', error);
    ElMessage.error('操作失败');
  } finally {
    loading.value = false;
  }
};

// 确认请求
const handleConfirmRequest = async (message) => {
  console.log('确认请求:', message);

  try {
    let providedInfo = '';
    let note = '';

    // 根据请求类型处理
    if (message.requestType === 'REQUEST_INTERVIEW') {
      // 面试请求需要提供面试时间
      const result = await ElMessageBox.prompt(
        '请输入您确认的面试时间',
        '确认面试',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          inputPlaceholder: '例如：2024-01-15 14:00',
          inputValue: message.suggestedTime || ''
        }
      );
      providedInfo = result.value;
    } else if (message.requestType === 'REQUEST_RESUME') {
      // 简历请求可以选择提供简历ID或使用默认简历
      const result = await ElMessageBox.prompt(
        '请输入简历ID（可选，留空使用默认简历）',
        '确认提供简历',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          inputPlaceholder: '留空使用默认简历'
        }
      );
      providedInfo = result.value || '';
    } else {
      // 手机号、微信号等由系统自动获取
      await ElMessageBox.confirm(
        '确认提供您的信息吗？',
        '确认请求',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'info'
        }
      );
    }

    loading.value = true;

    const response = await chatAPI.confirmRequest(
      message.id,
      message.requestType,
      providedInfo,
      note
    );

    if (response.code === 200) {
      ElMessage.success('已确认请求');

      // 更新本地消息状态
      const msgIndex = messages.value.findIndex(m => m.id === message.id);
      if (msgIndex !== -1) {
        messages.value[msgIndex].requestStatus = 'CONFIRMED';
      }

      // 根据响应数据构建确认消息
      // 后端应该返回简历链接、手机号、微信号等具体信息
      let confirmContent = '';
      let confirmMessageData = {};

      if (message.requestType === 'REQUEST_RESUME') {
        // 简历确认消息应该包含简历信息
        if (response.data && response.data.resumeUrl) {
          confirmContent = '已提供简历';
          confirmMessageData = {
            id: Date.now() + Math.random(),
            contentType: 'RESUME', // 简历类型消息
            isOwn: true,
            isResumeMessage: true,
            resumeData: response.data, // 包含 resumeUrl, resumeName, resumeId 等
            timestamp: new Date().toISOString(),
            conversationId: currentConversation.value.conversationId
          };
        } else {
          confirmContent = '✅ 已确认提供简历';
        }
      } else if (message.requestType === 'REQUEST_PHONE') {
        confirmContent = `✅ 已提供手机号${response.data?.phone ? '：' + response.data.phone : ''}`;
      } else if (message.requestType === 'REQUEST_WECHAT') {
        confirmContent = `✅ 已提供微信号${response.data?.wechat ? '：' + response.data.wechat : ''}`;
      } else if (message.requestType === 'REQUEST_INTERVIEW') {
        confirmContent = `✅ 已确认面试时间：${providedInfo}`;
      } else {
        confirmContent = '✅ 已确认对方的请求';
      }

      // 添加确认消息
      const confirmMessage = confirmMessageData.contentType === 'RESUME' ? {
        ...confirmMessageData,
        content: confirmContent
      } : {
        id: Date.now() + Math.random(),
        content: confirmContent,
        contentType: 'system',
        isOwn: true,
        isSystemMessage: true,
        timestamp: new Date().toISOString(),
        conversationId: currentConversation.value.conversationId
      };

      messages.value.push(confirmMessage);
      scrollToBottom();

      console.log('✅ [确认请求成功]', {
        requestType: message.requestType,
        response: response.data,
        confirmMessage
      });
    }

  } catch (error) {
    if (error !== 'cancel') {
      console.error('确认请求失败:', error);
      ElMessage.error('确认请求失败: ' + (error.message || '未知错误'));
    }
  } finally {
    loading.value = false;
  }
};

// 拒绝请求
const handleRejectRequest = async (message) => {
  console.log('拒绝请求:', message);

  try {
    const result = await ElMessageBox.prompt(
      '请输入拒绝原因（可选）',
      '拒绝请求',
      {
        confirmButtonText: '确认拒绝',
        cancelButtonText: '取消',
        inputPlaceholder: '例如：暂时不方便提供'
      }
    );

    loading.value = true;

    const response = await chatAPI.rejectRequest(
      message.id,
      message.requestType,
      result.value || ''
    );

    if (response.code === 200) {
      ElMessage.success('已拒绝请求');

      // 更新本地消息状态
      const msgIndex = messages.value.findIndex(m => m.id === message.id);
      if (msgIndex !== -1) {
        messages.value[msgIndex].requestStatus = 'REJECTED';
      }

      // 添加拒绝消息
      const rejectMessage = {
        id: Date.now() + Math.random(),
        content: `❌ 已拒绝对方的请求${result.value ? '\n原因：' + result.value : ''}`,
        contentType: 'system',
        isOwn: true,
        isSystemMessage: true,
        timestamp: new Date().toISOString(),
        conversationId: currentConversation.value.conversationId
      };
      messages.value.push(rejectMessage);
      scrollToBottom();
    }

  } catch (error) {
    if (error !== 'cancel') {
      console.error('拒绝请求失败:', error);
      ElMessage.error('拒绝请求失败: ' + (error.message || '未知错误'));
    }
  } finally {
    loading.value = false;
  }
};

// [调试功能] 模拟接收请求消息
const simulateRequestMessage = () => {
  if (!currentConversation.value) {
    ElMessage.warning('请先选择一个会话');
    return;
  }

  // 模拟一个来自对方的请求简历消息
  const mockRequestMessage = {
    id: Date.now() + Math.random(),
    content: '请求获取您的简历：1',
    contentType: 'REQUEST',
    requestType: 'REQUEST_RESUME',
    requestStatus: 'PENDING',
    sendId: currentConversation.value.otherUserId || currentConversation.value.user2Id, // 对方的ID
    recvId: currentUser.value?.user?.id || userStore.userInfo?.id,
    conversationId: currentConversation.value.conversationId,
    timestamp: new Date().toISOString(),
    isOwn: false,
    isRequestMessage: true,
    requestNote: '想了解您的详细工作经历'
  };

  console.log('🧪 [测试] 模拟请求消息:', mockRequestMessage);
  messages.value.push(mockRequestMessage);
  scrollToBottom();
  ElMessage.info('已添加测试请求消息（对方发送）');
};

// 标记不合适
const handleMarkUnsuitable = async () => {
  if (!currentConversation.value) {
    ElMessage.warning('请先选择一个会话');
    return;
  }

  try {
    await ElMessageBox.confirm(
      '确定标记该候选人为不合适吗？此操作不可撤销。',
      '标记不合适',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    );

    // TODO: 调用标记不合适的接口（如果后端有提供）
    ElMessage.success('已标记为不合适');

  } catch (error) {
    if (error !== 'cancel') {
      console.error('标记不合适失败:', error);
    }
  }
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
  await getConversations(activeTag.value);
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

// 监听 conversationId 变化（客服模式）
watch(() => props.conversationId, async (newConversationId) => {
  if (props.mode === 'support' && newConversationId) {
    console.log('🔍 [UserChat] 客服模式，conversationId 变化:', newConversationId);
    try {
      // 获取会话信息
      const res = await customerServiceAPI.getSessionByConversationId(newConversationId);
      if (res.code === 200 && res.data) {
        const sessionData = res.data;
        // 构造 currentConversation 对象
        currentConversation.value = {
          conversationId: sessionData.conversationId,
          id: sessionData.conversationId,
          user1Id: sessionData.userId?.toString(), // 用户ID
          user2Id: sessionData.staffUserId?.toString(), // 客服用户ID
        };
        // 加载聊天历史
        await getChatHistory(newConversationId, 1, 30);
      } else {
        ElMessage.error(res.message || '获取会话信息失败');
        currentConversation.value = null;
        messages.value = [];
      }
    } catch (error) {
      console.error('获取会话信息失败:', error);
      ElMessage.error('获取会话信息失败');
      currentConversation.value = null;
      messages.value = [];
    }
  }
}, { immediate: true });

// 组件挂载时初始化数据
onMounted(async () => {
// 检查是否已登录
if (checkLoginStatus()) {
  await getCurrentUser();

  // 客服模式下，只加载指定会话的消息
  if (props.mode === 'support') {
    if (props.conversationId) {
      // conversationId 通过 watch 监听处理
      console.log('🔍 [UserChat] 客服模式，等待 conversationId 加载');
    }
  } else {
    // 普通用户模式，加载会话列表
  await getConversations();
  await getUnreadCount();
  }

  await initWebSocket();
} else {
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

  // 客服模式下，隐藏左侧面板，右侧占满
  &.support-mode {
    .left {
      display: none;
    }
    .right {
      flex: 1;
      width: 100%;
    }
  }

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

      .tags-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 23px;
          margin-bottom: 10px;
          gap: 12px;
      }

      .tags {
          display: flex;
          align-items: center;
          flex-wrap: nowrap;
          gap: 10px;
          flex: 1;

          .tag {
              position: relative;
              display: inline-flex;
              align-items: center;
              white-space: nowrap;
              height: 30px;
              padding: 4px 10px;
              background: #f0f0f0;
              border-radius: 4px;
              cursor: pointer;
              transition: background-color 0.2s ease;

              &:hover {
                  background: #e0e0e0;
              }
              
              &.active {
                  background: linear-gradient(90deg, #b58542, #dfbd81 100%);
                  color: white;
                  
                  span {
                      color: white;
                  }
              }

              img.more {
                  width: 20px;
                  height: 20px;
              }

              span {
                  font-size: 14px;
                  line-height: 1;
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

      .refresh-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.3s ease;
          white-space: nowrap;
          flex-shrink: 0;

          &:hover:not(:disabled) {
              background: #0056b3;
          }

          &:disabled {
              opacity: 0.6;
              cursor: not-allowed;
          }

          .refresh-icon {
              display: inline-block;
              font-size: 16px;
              line-height: 1;

              &.spinning {
                  animation: spin 1s linear infinite;
              }
          }

          .refresh-text {
              font-size: 14px;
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
      position: relative;

      .messages-container {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 20px;
          background: #f5f5f5;
          min-height: 0; /* 防止flex子元素溢出 */

          /* 美化滚动条 */
          &::-webkit-scrollbar {
              width: 6px;
          }

          &::-webkit-scrollbar-track {
              background: #f1f1f1;
              border-radius: 3px;
          }

          &::-webkit-scrollbar-thumb {
              background: #c1c1c1;
              border-radius: 3px;

              &:hover {
                  background: #a8a8a8;
              }
          }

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
          
          .typing-indicator {
              display: flex;
              align-items: center;
              gap: 8px;
              padding: 10px 20px;
              margin-bottom: 10px;
              color: #999;
              font-size: 13px;
              
              .typing-dots {
                  display: flex;
                  gap: 4px;
                  
                  span {
                      width: 6px;
                      height: 6px;
                      background-color: #999;
                      border-radius: 50%;
                      animation: typing-bounce 1.4s infinite ease-in-out both;
                      
                      &:nth-child(1) {
                          animation-delay: -0.32s;
                      }
                      
                      &:nth-child(2) {
                          animation-delay: -0.16s;
                      }
                  }
              }
              
              .typing-text {
                  font-style: italic;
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
                  display: flex !important;
                  margin-bottom: 20px;
                  align-items: flex-start;
                  gap: 12px;
                  width: 100%;
                  flex-direction: row !important; /* 默认左边 */
              }
              
              .message-item.own {
                  flex-direction: row-reverse !important; /* 自己的消息：右边 */
                  justify-content: flex-start;
                  margin-left: auto; /* 让整个消息靠右 */
              }
              
              .message-item.own .message-content {
                  background: linear-gradient(90deg, #b58542, #dfbd81 100%) !important;
                  color: white !important;
                  border-radius: 12px 12px 0px 12px !important; /* 右下角尖角 */
              }
              
              .message-item.own .message-time {
                  text-align: right;
                  color: rgba(255, 255, 255, 0.9) !important;
              }
              
              .message-item:not(.own) {
                  flex-direction: row !important;
                  justify-content: flex-start;
              }
              
              .message-item:not(.own) .message-content {
                  background: white !important;
                  color: #333 !important;
                  border-radius: 12px 12px 12px 0px !important; /* 左下角尖角 */
              }
              
              .message-avatar {
                  width: 40px;
                  height: 40px;
                  border-radius: 50%;
                  overflow: hidden;
                  flex-shrink: 0;
                  border: 2px solid #f0f0f0;
                  
                  img {
                      width: 100%;
                      height: 100%;
                      object-fit: cover;
                  }
              }
              
              .message-content {
                  max-width: 60%;
                  padding: 10px 14px;
                  box-shadow: 0 2px 4px rgba(0,0,0,0.08);
                  word-break: break-all;
                  overflow-wrap: break-word;

                  .message-header {
                      margin-bottom: 6px;
                      
                      .message-username {
                          font-size: 12px;
                          color: #666;
                          font-weight: 600;
                      }
                  }
                  
                  .message-text {
                      font-size: 15px;
                      line-height: 1.5;
                      word-break: break-all;
                      overflow-wrap: break-word;
                      white-space: pre-wrap;
                  }
                  
                  .resume-message {
                      padding: 0;

                      .resume-card {
                          display: flex;
                          flex-direction: column;
                          gap: 12px;
                          padding: 16px;
                          background: #f5f5f5;
                          border-radius: 12px;
                          min-width: 240px;

                          .resume-card-header {
                              display: flex;
                              align-items: flex-start;
                              gap: 12px;

                              .resume-icon-box {
                                  width: 44px;
                                  height: 44px;
                                  background: linear-gradient(135deg, #c9a86c, #b58542);
                                  border-radius: 8px;
                                  display: flex;
                                  align-items: center;
                                  justify-content: center;
                                  flex-shrink: 0;

                                  .resume-svg-icon {
                                      width: 24px;
                                      height: 24px;
                                      color: white;
                                  }
                              }

                              .resume-text {
                                  font-size: 14px;
                                  line-height: 1.6;
                                  color: #333;
                                  flex: 1;
                              }
                          }

                          .resume-actions {
                              display: flex;
                              gap: 12px;

                              .resume-btn {
                                  flex: 1;
                                  height: 40px;
                                  border-radius: 8px;
                                  font-size: 14px;
                                  font-weight: 500;
                                  cursor: pointer;
                                  transition: all 0.2s;
                                  border: none;

                                  &.reject {
                                      background: #fff;
                                      color: #666;
                                      border: 1px solid #e0e0e0;

                                      &:hover {
                                          background: #f5f5f5;
                                      }
                                  }

                                  &.accept {
                                      background: linear-gradient(90deg, #e8dcc8, #d4c4a8);
                                      color: #333;

                                      &:hover {
                                          opacity: 0.9;
                                      }
                                  }
                              }
                          }

                          .resume-view-btn {
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              padding: 8px 16px;
                              background: linear-gradient(90deg, #b58542, #dfbd81);
                              color: white;
                              border-radius: 6px;
                              text-decoration: none;
                              font-size: 14px;
                              font-weight: 500;
                              transition: all 0.3s;

                              &:hover {
                                  opacity: 0.9;
                                  transform: translateY(-1px);
                                  box-shadow: 0 2px 8px rgba(181, 133, 66, 0.3);
                              }

                              &:active {
                                  transform: translateY(0);
                              }
                          }
                      }

                      .resume-download-btn {
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          padding: 8px 16px;
                          background: linear-gradient(90deg, #b58542, #dfbd81);
                          color: white;
                          border-radius: 6px;
                          text-decoration: none;
                          font-size: 14px;
                          font-weight: 500;
                          transition: all 0.3s;
                          align-self: flex-start;

                          &:hover {
                              opacity: 0.9;
                              transform: translateY(-1px);
                              box-shadow: 0 2px 8px rgba(181, 133, 66, 0.3);
                          }

                          &:active {
                              transform: translateY(0);
                          }

                          span {
                              display: flex;
                              align-items: center;
                              gap: 4px;
                          }
                      }

                      /* 已提供简历卡片样式 - 按设计图 */
                      .resume-provided-card {
                          display: flex;
                          flex-direction: column;
                          background: #fff;
                          border-radius: 8px;
                          overflow: hidden;
                          min-width: 240px;
                          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

                          .resume-provided-header {
                              display: flex;
                              align-items: center;
                              padding: 12px;
                              gap: 10px;

                              .resume-icon-wrapper {
                                  width: 46px;
                                  height: 46px;
                                  background: linear-gradient(135deg, #c9a86c, #b58542);
                                  border-radius: 6px;
                                  display: flex;
                                  align-items: center;
                                  justify-content: center;
                                  flex-shrink: 0;

                                  .resume-icon-svg {
                                      width: 26px;
                                      height: 26px;
                                      color: white;
                                  }
                              }

                              .resume-info {
                                  display: flex;
                                  flex-direction: column;
                                  gap: 2px;

                                  .resume-title {
                                      font-size: 14px;
                                      color: #333;
                                      font-weight: 400;
                                  }

                                  .resume-name {
                                      font-size: 14px;
                                      color: #333;
                                      font-weight: 400;
                                  }
                              }
                          }

                          .resume-view-button {
                              display: flex;
                              align-items: center;
                              justify-content: center;
                              height: 40px;
                              background: rgba(200, 180, 150, 0.3);
                              color: #666;
                              font-size: 14px;
                              border: none;
                              cursor: pointer;
                              text-decoration: none;
                              transition: all 0.2s;

                              &:hover {
                                  background: rgba(200, 180, 150, 0.5);
                              }
                          }
                      }
                  }

                  .request-actions {
                      margin-top: 12px;
                      display: flex;
                      gap: 8px;
                      justify-content: center;

                      .request-btn {
                          padding: 6px 16px;
                          border: none;
                          border-radius: 4px;
                          cursor: pointer;
                          font-size: 13px;
                          font-weight: 500;
                          transition: all 0.3s;

                          &:hover {
                              opacity: 0.9;
                              transform: translateY(-1px);
                              box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
                          }

                          &:active {
                              transform: translateY(0);
                          }

                          &.confirm-btn {
                              background: #4CAF50;
                              color: white;

                              &:hover {
                                  background: #45a049;
                              }
                          }

                          &.reject-btn {
                              background: #f44336;
                              color: white;

                              &:hover {
                                  background: #da190b;
                              }
                          }
                      }
                  }

                  .message-time {
                      font-size: 11px;
                      margin-top: 6px;
                      color: #999;
                  }
              }
          }
      }

      .toolbar{
          width: 100%;
          height: 56px;
          font-size: 14px;
          background: #fff;
          border-top: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          flex-shrink: 0;
          z-index: 10;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

          .emoji-wrapper {
              position: relative;
              display: inline-block;
          }

          .btn{
              min-width: 70px;
              height: 30px;
              line-height: 30px;
              text-align: center;
              border: 1px solid #e0e0e0;
              border-radius: 4px;
              cursor: pointer;
              transition: all 0.3s;
              background: #fff;
              font-size: 13px;
              padding: 0 12px;
              white-space: nowrap;

              &:hover {
                  background: #f5f5f5;
                  border-color: #b58542;
                  color: #b58542;
              }

              &:active {
                  transform: scale(0.98);
              }
          }
          .mr{
              margin-right: 12px;
          }
      }

      .txtarea{
          width: 100%;
          height: 100px;
          border: none;
          outline: none;
          background-color: #fff;
          padding: 15px 20px;
          resize: none;
          flex-shrink: 0;
          font-size: 14px;
          line-height: 1.6;
          font-family: inherit;

          &::placeholder {
              color: #999;
          }

          &:focus {
              background-color: #fafafa;
          }
      }

      .sendd{
          width: 100%;
          height: 56px;
          background: #fff;
          border-top: 1px solid #e0e0e0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          font-size: 13px;
          flex-shrink: 0;
          box-shadow: 0 -1px 3px rgba(0, 0, 0, 0.05);
      }
      .send{
          width: 76px;
          height: 32px;
          margin-left: 10px;
          border-radius: 4px;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: linear-gradient(to right, #B58542, #DFBD81);
          cursor: pointer;
          transition: all 0.3s;
          font-weight: 500;

          &:hover {
              opacity: 0.9;
              transform: translateY(-1px);
              box-shadow: 0 2px 8px rgba(181, 133, 66, 0.3);
          }

          &:active {
              transform: translateY(0);
          }

          &:disabled {
              opacity: 0.6;
              cursor: not-allowed;
          }
      }
  }
}

// 旋转动画
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

// 输入状态跳动动画
@keyframes typing-bounce {
  0%, 80%, 100% {
      transform: scale(0);
      opacity: 0.5;
  }
  40% {
      transform: scale(1);
      opacity: 1;
  }
}
</style>