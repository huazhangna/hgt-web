<template>
  <div class="support-chat-container">
    <!-- 没有选中会话时的提示 -->
    <div v-if="!currentSession" class="no-session-placeholder">
      <el-empty description="请从左侧选择一个会话开始服务" :image-size="120">
        <template #image>
          <el-icon :size="120" style="color: #c0c4cc;">
            <ChatLineRound />
          </el-icon>
        </template>
      </el-empty>
    </div>

    <!-- 有会话时的聊天界面 -->
    <template v-else>
      <!-- 消息列表区域 -->
      <div class="messages-container" ref="messagesContainer">
        <div v-if="loadingMessages" class="loading-messages">
          <el-skeleton :rows="5" animated />
        </div>
        
        <div v-else-if="messages.length === 0" class="empty-messages">
          <el-empty description="暂无消息，开始对话吧" :image-size="100" />
        </div>
        
        <div v-else class="messages-list">
        <div
          v-for="(message, index) in messages"
          :key="message.id || index"
          class="message-item"
          :class="{ own: message.isOwn }"
        >
          <!-- 时间分隔线 -->
          <div v-if="shouldShowTimeDivider(index)" class="time-divider">
            {{ formatMessageTime(message.timestamp) }}
          </div>
          
          <div class="message-wrapper">
            <!-- 头像 -->
            <el-avatar
              :size="36"
              :src="message.isOwn ? getCurrentUserAvatar() : getUserAvatar()"
              class="message-avatar"
            >
              {{ message.isOwn ? getCurrentUserName().charAt(0) : getUserName().charAt(0) }}
            </el-avatar>
            
            <!-- 消息内容 -->
            <div class="message-content" :class="{ own: message.isOwn }">
              <div v-if="!message.isOwn" class="message-username">
                {{ getUserName() }}
              </div>
              <div class="message-text" v-html="formatMessageContent(message.content)"></div>
              <div class="message-time">
                {{ formatMessageTime(message.timestamp) }}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      <!-- 输入区域 -->
      <div class="input-area">
      <!-- 快捷回复栏 -->
      <div v-if="quickReplies.length > 0" class="quick-reply-bar">
        <el-button
          v-for="(reply, index) in quickReplies"
          :key="index"
          size="small"
          type="info"
          plain
          @click="insertQuickReply(reply.content)"
        >
          {{ reply.label }}
        </el-button>
        <el-button
          size="small"
          type="text"
          @click="showQuickReplyManager = true"
        >
          <el-icon><Setting /></el-icon>
          管理
        </el-button>
      </div>

      <!-- 输入框和操作按钮 -->
      <div class="input-wrapper">
        <el-input
          v-model="messageContent"
          type="textarea"
          :rows="3"
          placeholder="输入消息内容，按 Enter 发送，Ctrl+Enter 换行"
          @keydown="handleKeydown"
          :disabled="sending || !currentSession"
          resize="none"
          class="message-input"
        />
        <div class="input-actions">
          <div class="input-hint">
            <span v-if="!currentSession">请先选择一个会话</span>
            <span v-else>{{ messageContent.length }}/1000</span>
          </div>
          <el-button
            type="primary"
            :loading="sending"
            :disabled="!messageContent.trim() || !currentSession"
            @click="sendMessage"
          >
            <el-icon><Promotion /></el-icon>
            发送
          </el-button>
        </div>
      </div>
      </div>
    </template>

    <!-- 快捷回复管理对话框 -->
    <el-dialog v-model="showQuickReplyManager" title="管理快捷回复" width="600px">
      <div class="quick-reply-manager">
        <el-button type="primary" @click="addQuickReply" style="margin-bottom: 16px;">
          <el-icon><Plus /></el-icon>
          添加快捷回复
        </el-button>
        <el-table :data="quickReplies" border>
          <el-table-column prop="label" label="标签" width="150" />
          <el-table-column prop="content" label="内容" />
          <el-table-column label="操作" width="120">
            <template #default="{ $index }">
              <el-button type="text" @click="editQuickReply($index)">编辑</el-button>
              <el-button type="text" danger @click="deleteQuickReply($index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <template #footer>
        <el-button @click="showQuickReplyManager = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 添加快捷回复对话框 -->
    <el-dialog
      v-model="showAddQuickReplyDialog"
      :title="editingQuickReplyIndex !== null ? '编辑快捷回复' : '添加快捷回复'"
      width="500px"
    >
      <el-form :model="quickReplyForm" label-width="80px">
        <el-form-item label="标签">
          <el-input v-model="quickReplyForm.label" placeholder="请输入标签" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input
            v-model="quickReplyForm.content"
            type="textarea"
            :rows="4"
            placeholder="请输入回复内容"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddQuickReplyDialog = false">取消</el-button>
        <el-button type="primary" @click="saveQuickReply">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Promotion, Setting, Plus, ChatLineRound } from '@element-plus/icons-vue'
import { chatAPI } from '@/apis/chat'
import { useUserStore } from '@/stores/user'
import stompClient from '@/utils/stompClient'
import http from '@/utils/http'

const props = defineProps({
  currentSession: {
    type: Object,
    default: null
  },
  quickReplies: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['message-sent', 'quick-reply-updated'])

const userStore = useUserStore()

// 响应式数据
const messages = ref([])
const messageContent = ref('')
const sending = ref(false)
const loadingMessages = ref(false)
const messagesContainer = ref(null)

// 快捷回复相关
const showQuickReplyManager = ref(false)
const showAddQuickReplyDialog = ref(false)
const editingQuickReplyIndex = ref(null)
const quickReplyForm = ref({
  label: '',
  content: ''
})

// 加载消息
const loadMessages = async (conversationId) => {
  if (!conversationId) return

  try {
    loadingMessages.value = true
    const res = await chatAPI.getChatHistory(conversationId, 1, 50)
    if (res.code === 200 && res.data) {
      const currentUserId = userStore.userInfo?.id?.toString()
      messages.value = (res.data.records || []).map(msg => ({
        ...msg,
        isOwn: String(msg.sendId) === String(currentUserId),
        timestamp: msg.timestamp || msg.createTime || new Date().toISOString()
      }))
      
      // 滚动到底部
      nextTick(() => {
        scrollToBottom()
      })
    }
  } catch (error) {
    console.error('加载消息失败:', error)
    ElMessage.error('加载消息失败')
  } finally {
    loadingMessages.value = false
  }
}

// 监听会话变化，重新加载消息（必须在 loadMessages 定义之后）
watch(() => props.currentSession, async (newSession) => {
  if (newSession && newSession.conversationId) {
    await loadMessages(newSession.conversationId)
  } else {
    messages.value = []
  }
}, { immediate: true })

// 发送消息
const sendMessage = async () => {
  if (!messageContent.value.trim() || !props.currentSession) {
    return
  }

  try {
    sending.value = true
    const conversationId = props.currentSession.conversationId
    const currentUserId = userStore.userInfo?.id?.toString()
    const recvId = props.currentSession.userId?.toString()

    const messageData = {
      content: messageContent.value.trim(),
      recvId: recvId,
      contentType: 'text',
      conversationId: conversationId
    }

    // 先检查WebSocket连接状态
    if (!stompClient.isConnected) {
      console.log('🔍 [客服聊天] WebSocket未连接，尝试连接...')
      const userId = userStore.userInfo?.id?.toString()
      const token = userStore.getToken()
      
      if (userId && token) {
        // 尝试连接WebSocket
        stompClient.connect(userId, token)
        
        // 等待连接完成（最多等待3秒）
        let connected = false
        await new Promise((resolve) => {
          const checkConnection = setInterval(() => {
            if (stompClient.isConnected) {
              connected = true
              clearInterval(checkConnection)
              resolve()
            }
          }, 100)
          
          setTimeout(() => {
            clearInterval(checkConnection)
            resolve()
          }, 3000)
        })
        
        if (!connected) {
          console.warn('🔍 [客服聊天] WebSocket连接超时，使用HTTP方式发送')
          // WebSocket连接失败，使用HTTP方式发送
          try {
            // 使用客服专用的HTTP接口发送消息
            const res = await http.post('/customerservice/chat/send', messageData)
            if (res.code === 200 && res.data) {
              // 消息发送成功，添加到消息列表
              const newMessage = {
                ...messageData,
                id: res.data.id || Date.now() + Math.random(),
                sendId: currentUserId,
                isOwn: true,
                timestamp: res.data.timestamp || new Date().toISOString(),
                isRead: false
              }
              messages.value.push(newMessage)
              messageContent.value = ''
              scrollToBottom()
              emit('message-sent', newMessage)
              return
            } else {
              ElMessage.error(res.message || '发送失败')
              return
            }
          } catch (httpError) {
            console.error('🔍 [客服聊天] HTTP发送消息失败:', httpError)
            ElMessage.error('发送失败，请检查网络连接')
            return
          }
        }
      } else {
        ElMessage.error('用户信息不完整，无法发送消息')
        return
      }
    }

    // 使用WebSocket发送消息
    const success = stompClient.sendPrivateMessage(conversationId, messageData)
    if (success) {
      // 立即添加到消息列表
      const newMessage = {
        ...messageData,
        id: Date.now() + Math.random(),
        sendId: currentUserId,
        isOwn: true,
        timestamp: new Date().toISOString(),
        isRead: false
      }
      messages.value.push(newMessage)
      messageContent.value = ''
      scrollToBottom()
      
      // 触发事件
      emit('message-sent', newMessage)
    } else {
      // WebSocket发送失败，尝试使用HTTP方式
      console.warn('🔍 [客服聊天] WebSocket发送失败，尝试使用HTTP方式')
      try {
        // 使用客服专用的HTTP接口发送消息
        const res = await http.post('/customerservice/chat/send', messageData)
        if (res.code === 200 && res.data) {
          // 检查消息是否已经在列表中（可能WebSocket发送成功但返回false）
          let sentMessage = null
          const lastMessage = messages.value[messages.value.length - 1]
          if (lastMessage && lastMessage.isOwn && lastMessage.content === messageData.content) {
            // 消息已在列表中，更新ID和时间戳
            lastMessage.id = res.data.id || lastMessage.id
            lastMessage.timestamp = res.data.timestamp || lastMessage.timestamp
            sentMessage = lastMessage
          } else {
            // 消息不在列表中，添加新消息
            const newMessage = {
              ...messageData,
              id: res.data.id || Date.now() + Math.random(),
              sendId: currentUserId,
              isOwn: true,
              timestamp: res.data.timestamp || new Date().toISOString(),
              isRead: false
            }
            messages.value.push(newMessage)
            sentMessage = newMessage
            scrollToBottom()
          }
          // 清空输入框
          messageContent.value = ''
          // 触发事件
          if (sentMessage) {
            emit('message-sent', sentMessage)
          }
          ElMessage.success('消息已发送')
        } else {
          ElMessage.error(res.message || '发送失败')
        }
      } catch (httpError) {
        console.error('🔍 [客服聊天] HTTP发送消息失败:', httpError)
      ElMessage.error('发送失败，请检查网络连接')
      }
    }
  } catch (error) {
    console.error('🔍 [客服聊天] 发送消息失败:', error)
    ElMessage.error('发送消息失败: ' + (error.message || '未知错误'))
  } finally {
    sending.value = false
  }
}

// 处理键盘事件
const handleKeydown = (e) => {
  if (e.key === 'Enter' && !e.ctrlKey && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
}

// 处理接收到的消息（可以被父组件调用，也可以被WebSocket回调调用）
const handleIncomingMessage = (messageData) => {
  try {
    console.log('🔍 [客服聊天] handleIncomingMessage 被调用:', {
      conversationId: messageData.conversationId,
      currentConversationId: props.currentSession?.conversationId,
      sendId: messageData.sendId,
      content: messageData.content?.substring(0, 50)
    })
    
    // 如果当前有选中的会话，且消息属于该会话
    if (props.currentSession && messageData.conversationId === props.currentSession.conversationId) {
      const currentUserId = userStore.userInfo?.id?.toString()
      const isOwn = String(messageData.sendId) === String(currentUserId)
      
      // 检查是否已存在（去重）
      const existingMessage = messages.value.find(msg => 
        msg.id === messageData.id ||
        (msg.content === messageData.content && 
         String(msg.sendId) === String(messageData.sendId) &&
         msg.conversationId === messageData.conversationId &&
         Math.abs(new Date(msg.timestamp).getTime() - new Date(messageData.timestamp).getTime()) < 3000)
      )
      
      if (existingMessage) {
        console.log('🔍 [客服聊天] 消息已存在，跳过')
        return
      }
      
      const newMessage = {
        ...messageData,
        id: messageData.id || Date.now() + Math.random(),
        isOwn: isOwn,
        timestamp: messageData.timestamp || new Date().toISOString()
      }
      
      console.log('🔍 [客服聊天] 添加新消息到列表')
      messages.value.push(newMessage)
      scrollToBottom()
      
      // 如果是对方发送的消息，自动标记为已读
      if (!isOwn) {
        chatAPI.markMessagesAsRead(props.currentSession.conversationId, [newMessage.id])
          .catch(err => console.error('🔍 [客服聊天] 标记已读失败:', err))
      }
    } else {
      console.log('🔍 [客服聊天] 消息不属于当前会话，跳过')
    }
  } catch (error) {
    console.error('🔍 [客服聊天] 处理消息失败:', error)
  }
}

// WebSocket消息处理（保留用于直接接收WebSocket消息）
const handleWebSocketMessage = (message) => {
  try {
    console.log('🔍 [客服聊天] 收到WebSocket消息:', message)
    
    // 检查消息类型
    if (message.type === 'alone') {
      handleIncomingMessage(message)
    } else {
      console.log('🔍 [客服聊天] 未知消息类型:', message.type)
    }
  } catch (error) {
    console.error('🔍 [客服聊天] 处理WebSocket消息失败:', error)
  }
}

// 暴露方法供父组件调用（必须在函数定义之后）
defineExpose({
  handleIncomingMessage
})

// 滚动到底部
const scrollToBottom = () => {
  if (messagesContainer.value) {
    nextTick(() => {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    })
  }
}

// 格式化消息内容（支持换行等）
const formatMessageContent = (content) => {
  if (!content) return ''
  // 转义HTML，防止XSS
  const div = document.createElement('div')
  div.textContent = content
  const escaped = div.innerHTML
  // 将换行符转换为<br>
  return escaped.replace(/\n/g, '<br>')
}

// 格式化消息时间
const formatMessageTime = (timestamp) => {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now - date
  
  // 今天
  if (diff < 24 * 60 * 60 * 1000 && date.getDate() === now.getDate()) {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }
  
  // 昨天
  if (diff < 48 * 60 * 60 * 1000 && date.getDate() === now.getDate() - 1) {
    return `昨天 ${date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`
  }
  
  // 更早
  return date.toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
}

// 判断是否显示时间分隔线
const shouldShowTimeDivider = (index) => {
  if (index === 0) return true
  
  const currentMessage = messages.value[index]
  const previousMessage = messages.value[index - 1]
  
  if (!currentMessage || !previousMessage) return false
  
  const currentTime = new Date(currentMessage.timestamp).getTime()
  const previousTime = new Date(previousMessage.timestamp).getTime()
  
  // 如果两条消息间隔超过5分钟，显示时间分隔线
  return (currentTime - previousTime) > 5 * 60 * 1000
}

// 获取用户信息
const getUserName = () => {
  if (!props.currentSession) return '用户'
  return props.currentSession.userNickname || `用户${props.currentSession.userId}`
}

const getUserAvatar = () => {
  if (!props.currentSession) return ''
  return props.currentSession.userAvatar || ''
}

const getCurrentUserName = () => {
  return userStore.userInfo?.nickname || userStore.userInfo?.username || '客服'
}

const getCurrentUserAvatar = () => {
  return userStore.userInfo?.avatar || ''
}

// 快捷回复相关
const insertQuickReply = (content) => {
  messageContent.value = content
}

const addQuickReply = () => {
  editingQuickReplyIndex.value = null
  quickReplyForm.value = { label: '', content: '' }
  showAddQuickReplyDialog.value = true
}

const editQuickReply = (index) => {
  editingQuickReplyIndex.value = index
  quickReplyForm.value = { ...props.quickReplies[index] }
  showAddQuickReplyDialog.value = true
}

const deleteQuickReply = (index) => {
  ElMessageBox.confirm('确定要删除这条快捷回复吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const updated = [...props.quickReplies]
    updated.splice(index, 1)
    emit('quick-reply-updated', updated)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const saveQuickReply = () => {
  if (!quickReplyForm.value.label || !quickReplyForm.value.content) {
    ElMessage.warning('请填写完整信息')
    return
  }

  const updated = [...props.quickReplies]
  if (editingQuickReplyIndex.value !== null) {
    // 编辑
    updated[editingQuickReplyIndex.value] = { ...quickReplyForm.value }
  } else {
    // 新增
    updated.push({ ...quickReplyForm.value })
  }

  emit('quick-reply-updated', updated)
  showAddQuickReplyDialog.value = false
  ElMessage.success(editingQuickReplyIndex.value !== null ? '编辑成功' : '添加成功')
}

onMounted(() => {
  console.log('🔍 [客服聊天] 组件挂载')
  // 注意：WebSocket回调由父组件 index.vue 统一管理
  // 消息通过 handleIncomingMessage 方法接收（由父组件调用）
  
  // 同时设置自己的回调作为备用（如果父组件没有设置）
  // 但优先使用父组件通过 ref 调用的方式
  if (stompClient.isConnected) {
    // 创建一个包装函数，同时调用自己的处理函数
    const originalCallback = stompClient.onMessageCallback
    stompClient.setOnMessageCallback((message) => {
      // 先调用原始回调（如果有）
      if (originalCallback) {
        originalCallback(message)
      }
      // 再调用自己的处理函数
      handleWebSocketMessage(message)
    })
    console.log('🔍 [客服聊天] 已设置备用WebSocket回调')
  }
})

onUnmounted(() => {
  console.log('🔍 [客服聊天] 组件卸载')
  // 清理工作由父组件统一管理
})
</script>

<style lang="scss" scoped>
.support-chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 100%;
  background: #f0f2f5;
  position: relative;
  overflow: hidden;

  .no-session-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    background: #fafafa;
  }

  .messages-container {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 20px;
    background: linear-gradient(to bottom, #f5f7fa 0%, #f0f2f5 100%);
    scroll-behavior: smooth;
    min-height: 0; // 重要：允许flex子元素缩小
    
    &::-webkit-scrollbar {
      width: 6px;
    }
    
    &::-webkit-scrollbar-track {
      background: transparent;
    }
    
    &::-webkit-scrollbar-thumb {
      background: #c0c4cc;
      border-radius: 3px;
      
      &:hover {
        background: #a0a4a8;
      }
    }

    .loading-messages,
    .empty-messages {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
    }

    .messages-list {
      .message-item {
        margin-bottom: 16px;

        .time-divider {
          text-align: center;
          color: #909399;
          font-size: 12px;
          margin: 16px 0;
          position: relative;

          &::before,
          &::after {
            content: '';
            position: absolute;
            top: 50%;
            width: 30%;
            height: 1px;
            background: #e4e7ed;
          }

          &::before {
            left: 0;
          }

          &::after {
            right: 0;
          }
        }

        .message-wrapper {
          display: flex;
          gap: 12px;
          align-items: flex-start;

          &.own {
            flex-direction: row-reverse;
          }

          .message-avatar {
            flex-shrink: 0;
          }

          .message-content {
            max-width: 65%;
            background: white;
            padding: 12px 16px;
            border-radius: 16px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            position: relative;
            transition: all 0.2s;

            &:hover {
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }

            &.own {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              
              &::before {
                content: '';
                position: absolute;
                right: -8px;
                top: 12px;
                width: 0;
                height: 0;
                border: 8px solid transparent;
                border-left-color: #764ba2;
              }
            }
            
            &:not(.own)::before {
              content: '';
              position: absolute;
              left: -8px;
              top: 12px;
              width: 0;
              height: 0;
              border: 8px solid transparent;
              border-right-color: white;
            }

            .message-username {
              font-size: 12px;
              color: #909399;
              margin-bottom: 4px;
            }

            &.own .message-username {
              color: rgba(255, 255, 255, 0.8);
            }

            .message-text {
              white-space: pre-wrap;
              word-break: break-word;
              line-height: 1.5;
              font-size: 14px;
            }

            .message-time {
              font-size: 11px;
              color: #909399;
              margin-top: 6px;
              text-align: right;
            }

            &.own .message-time {
              color: rgba(255, 255, 255, 0.8);
            }
          }
        }

        &.own .message-wrapper {
          flex-direction: row-reverse;
        }
      }
    }
  }

  .input-area {
    padding: 16px 20px;
    padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px)); // 适配底部安全区域
    background: white;
    border-top: 1px solid #e4e7ed;
    flex-shrink: 0;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
    position: relative;
    z-index: 10;

    .quick-reply-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 12px;
      padding: 8px;
      background: #f5f7fa;
      border-radius: 4px;
    }

    .input-wrapper {
      .message-input {
        margin-bottom: 8px;
      }

      .input-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .input-hint {
          font-size: 12px;
          color: #909399;
        }
      }
    }
  }
}

.quick-reply-manager {
  .el-table {
    margin-top: 16px;
  }
}

// 移动端适配
@media (max-width: 768px) {
  .support-chat-container {
    .messages-container {
      padding: 12px;

      .messages-list {
        .message-item {
          margin-bottom: 12px;

          .message-wrapper {
            gap: 8px;

            .message-avatar {
              :deep(.el-avatar) {
                width: 36px !important;
                height: 36px !important;
              }
            }

            .message-content {
              max-width: 75%;
              padding: 10px 12px;
              border-radius: 12px;
              font-size: 13px;

              .message-username {
                font-size: 11px;
                margin-bottom: 3px;
              }

              .message-text {
                font-size: 13px;
                line-height: 1.4;
              }

              .message-time {
                font-size: 10px;
                margin-top: 4px;
              }
            }
          }
        }
      }
    }

    .input-area {
      padding: 12px 16px;

      .quick-reply-bar {
        gap: 6px;
        margin-bottom: 10px;
        padding: 6px;

        .el-button {
          font-size: 11px;
          padding: 4px 8px;
        }
      }

      .input-wrapper {
        .message-input {
          margin-bottom: 6px;
        }

        .input-actions {
          .input-hint {
            font-size: 11px;
          }
        }
      }
    }
  }
}

// 超小屏幕适配（小于 480px）
@media (max-width: 480px) {
  .support-chat-container {
    .messages-container {
      padding: 10px;
      padding-bottom: 70px; // 为输入框留出空间

      .messages-list {
        .message-item {
          .message-wrapper {
            .message-content {
              max-width: 80%;
              padding: 8px 10px;
              font-size: 12px;
            }
          }
        }
      }
    }

    .input-area {
      padding: 10px 12px;
      padding-bottom: calc(10px + env(safe-area-inset-bottom, 0px));

      .quick-reply-bar {
        margin-bottom: 8px;
        max-height: 50px;
        
        .el-button {
          font-size: 10px;
          padding: 3px 6px;
        }
      }
      
      .input-wrapper {
        .message-input {
          :deep(.el-textarea__inner) {
            font-size: 16px; // 防止iOS自动缩放
            min-height: 50px !important;
            max-height: 100px;
          }
        }
        
        .input-actions {
          .el-button {
            padding: 6px 12px;
            font-size: 13px;
            min-width: 50px;
          }
        }
      }
    }
  }
}

// 横屏模式适配
@media (max-width: 768px) and (orientation: landscape) {
  .support-chat-container {
    .input-area {
      padding: 8px 12px;
      padding-bottom: calc(8px + env(safe-area-inset-bottom, 0px));
      
      .input-wrapper {
        .message-input {
          :deep(.el-textarea__inner) {
            min-height: 40px !important;
            max-height: 80px;
          }
        }
      }
    }
  }
}
</style>

