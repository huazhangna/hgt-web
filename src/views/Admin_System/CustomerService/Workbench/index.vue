<template>
  <div class="customer-service-workbench">
    <el-card class="workbench-card">
      <div class="workbench-layout">
        <!-- 左侧：会话列表 -->
        <div class="session-list-panel">
          <!-- 统计面板 -->
          <div class="stats-panel">
            <div class="stat-item">
              <div class="stat-value">{{ statistics.todaySessions }}</div>
              <div class="stat-label">今日接待</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ formatResponseTime(statistics.avgResponseTime) }}</div>
              <div class="stat-label">平均响应</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ statistics.activeSessions }}</div>
              <div class="stat-label">服务中</div>
            </div>
          </div>

          <div class="panel-header">
            <h3>我的会话</h3>
            <el-button type="primary" size="small" @click="refreshSessions">
              <el-icon><Refresh /></el-icon>
              刷新
            </el-button>
          </div>

          <!-- 标签页 -->
          <el-tabs v-model="activeTab" @tab-change="handleTabChange">
            <el-tab-pane label="服务中" name="serving">
              <div class="session-list">
                <div
                  v-for="session in servingSessions"
                  :key="session.id"
                  class="session-item"
                  :class="{ active: currentSession?.id === session.id }"
                  @click="selectSession(session)"
                >
                  <div class="session-avatar" @click.stop="showUserDetail(session.userId)">
                    <el-avatar :size="40" :src="getUserAvatar(session.userId)" style="cursor: pointer;">
                      {{ getUserName(session.userId)?.charAt(0) || 'U' }}
                    </el-avatar>
                    <el-badge
                      v-if="getUnreadCount(session.conversationId) > 0"
                      :value="getUnreadCount(session.conversationId)"
                      class="unread-badge"
                    />
                  </div>
                  <div class="session-info">
                    <div class="session-name">{{ getUserName(session.userId) || `用户${session.userId}` }}</div>
                    <div class="session-meta">
                      <el-tag :type="getPriorityType(session.priority)" size="small">
                        {{ getPriorityText(session.priority) }}
                      </el-tag>
                      <span class="session-time">{{ formatTime(session.startTime) }}</span>
                    </div>
                  </div>
                </div>
                <div v-if="servingSessions.length === 0" class="empty-sessions">
                  暂无服务中的会话
                </div>
              </div>
            </el-tab-pane>

            <el-tab-pane label="等待队列" name="waiting">
              <div class="session-list">
                <div
                  v-for="session in waitingQueue"
                  :key="session.id"
                  class="session-item waiting"
                  @click="handleAssignSession(session)"
                >
                  <div class="session-avatar">
                    <el-avatar :size="40" :src="getUserAvatar(session.userId)">
                      {{ getUserName(session.userId)?.charAt(0) || 'U' }}
                    </el-avatar>
                  </div>
                  <div class="session-info">
                    <div class="session-name">{{ getUserName(session.userId) || `用户${session.userId}` }}</div>
                    <div class="session-meta">
                      <el-tag :type="getPriorityType(session.priority)" size="small">
                        {{ getPriorityText(session.priority) }}
                      </el-tag>
                      <span class="waiting-time">等待 {{ getWaitingTime(session.queueTime) }}</span>
                    </div>
                  </div>
                  <el-button type="primary" size="small" @click.stop="handleAssignSession(session)">
                    接单
                  </el-button>
                </div>
                <div v-if="waitingQueue.length === 0" class="empty-sessions">
                  等待队列为空
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>

        <!-- 右侧：聊天窗口 -->
        <div class="chat-panel">
          <div v-if="!currentSession" class="no-session-selected">
            <el-empty description="请选择一个会话开始服务" />
          </div>

          <div v-else class="chat-container">
            <!-- 聊天头部 -->
            <div class="chat-header">
              <div class="user-info" @click="showUserDetail(currentSession.userId)" style="cursor: pointer;">
                <el-avatar :size="40" :src="getUserAvatar(currentSession.userId)">
                  {{ getUserName(currentSession.userId)?.charAt(0) || 'U' }}
                </el-avatar>
                <div class="user-details">
                  <div class="user-name">{{ getUserName(currentSession.userId) || `用户${currentSession.userId}` }}</div>
                  <div class="session-status">
                    <el-tag :type="getPriorityType(currentSession.priority)" size="small">
                      {{ getPriorityText(currentSession.priority) }}
                    </el-tag>
                    <span class="status-text">服务中</span>
                  </div>
                </div>
              </div>
              <div class="chat-actions">
                <el-button type="warning" size="small" @click="handleTransfer">
                  <el-icon><Switch /></el-icon>
                  转接
                </el-button>
                <el-button type="danger" size="small" @click="handleCloseSession">
                  <el-icon><Close /></el-icon>
                  结束会话
                </el-button>
              </div>
            </div>

            <!-- 消息列表 -->
            <div class="messages-container" ref="messagesContainer">
              <div v-if="loadingMessages" class="loading">加载消息中...</div>
              <div v-else-if="messages.length === 0" class="empty-messages">
                暂无消息记录
              </div>
              <div v-else class="messages-list">
                <div
                  v-for="message in messages"
                  :key="message.id"
                  class="message-item"
                  :class="{ 'own': message.isOwn, 'system': message.isSystemMessage }"
                >
                  <div v-if="!message.isSystemMessage" class="message-avatar">
                    <el-avatar :size="32" :src="message.isOwn ? getCurrentUserAvatar() : getUserAvatar(message.sendId)">
                      {{ message.isOwn ? '我' : getUserName(message.sendId)?.charAt(0) || 'U' }}
                    </el-avatar>
                  </div>
                  <div class="message-content" :class="{ 'own': message.isOwn }">
                    <div v-if="!message.isOwn && !message.isSystemMessage" class="message-username">
                      {{ getUserName(message.sendId) }}
                    </div>
                    <div class="message-text">{{ message.content }}</div>
                    <div class="message-time">{{ formatMessageTime(message.timestamp) }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 输入区域 -->
            <div class="input-area">
              <!-- 快捷回复 -->
              <div class="quick-reply-bar" v-if="quickReplies.length > 0">
                <el-button
                  v-for="(reply, index) in quickReplies"
                  :key="index"
                  size="small"
                  type="text"
                  @click="insertQuickReply(reply.content)"
                >
                  {{ reply.label }}
                </el-button>
                <el-button
                  size="small"
                  type="text"
                  @click="showQuickReplyDialog = true"
                >
                  <el-icon><Setting /></el-icon>
                  管理
                </el-button>
              </div>
              <el-input
                v-model="messageContent"
                type="textarea"
                :rows="4"
                placeholder="输入消息，按Enter发送，Ctrl+Enter换行"
                @keydown="handleKeydown"
                @input="handleInput"
              />
              <div class="input-actions">
                <div class="input-hint">按Enter键发送，按Ctrl+Enter键换行</div>
                <el-button type="primary" @click="sendMessage" :disabled="!messageContent.trim() || sending">
                  {{ sending ? '发送中...' : '发送' }}
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 用户详情对话框 -->
    <el-dialog v-model="userDetailVisible" title="用户详情" width="600px">
      <div v-if="loadingUserDetail" class="loading-container">
        <el-skeleton :rows="5" animated />
      </div>
      <div v-else-if="userDetail" class="user-detail-content">
        <div class="user-basic-info">
          <el-avatar :size="80" :src="userDetail.avatar">
            {{ userDetail.nickname?.charAt(0) || 'U' }}
          </el-avatar>
          <div class="user-name-section">
            <h3>{{ userDetail.nickname || userDetail.username || `用户${userDetail.id}` }}</h3>
            <p class="user-id">用户ID: {{ userDetail.id }}</p>
          </div>
        </div>
        <el-divider />
        <div class="user-info-grid">
          <div class="info-item">
            <span class="label">用户名:</span>
            <span class="value">{{ userDetail.username || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="label">昵称:</span>
            <span class="value">{{ userDetail.nickname || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="label">邮箱:</span>
            <span class="value">{{ userDetail.email || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="label">手机号:</span>
            <span class="value">{{ userDetail.phone || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="label">用户类型:</span>
            <span class="value">{{ userDetail.userType === 'jobseeker' ? '求职者' : userDetail.userType === 'recruiter' ? '招聘者' : '-' }}</span>
          </div>
          <div class="info-item">
            <span class="label">注册时间:</span>
            <span class="value">{{ formatDateTime(userDetail.createTime) || '-' }}</span>
          </div>
        </div>
      </div>
      <div v-else class="empty-detail">
        <el-empty description="用户信息加载失败" />
      </div>
    </el-dialog>

    <!-- 快捷回复管理对话框 -->
    <el-dialog v-model="showQuickReplyDialog" title="管理快捷回复" width="600px">
      <div class="quick-reply-manager">
        <el-button type="primary" @click="addQuickReply" style="margin-bottom: 16px;">
          <el-icon><Plus /></el-icon>
          添加快捷回复
        </el-button>
        <el-table :data="quickReplies" border>
          <el-table-column prop="label" label="标签" width="150" />
          <el-table-column prop="content" label="内容" />
          <el-table-column label="操作" width="120">
            <template #default="{ row, $index }">
              <el-button type="text" @click="editQuickReply($index)">编辑</el-button>
              <el-button type="text" danger @click="deleteQuickReply($index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <template #footer>
        <el-button @click="showQuickReplyDialog = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 添加快捷回复对话框 -->
    <el-dialog v-model="showAddQuickReplyDialog" :title="editingQuickReplyIndex !== null ? '编辑快捷回复' : '添加快捷回复'" width="500px">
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

    <!-- 转接对话框 -->
    <el-dialog v-model="transferDialogVisible" title="转接会话" width="500px">
      <el-form :model="transferForm" label-width="100px">
        <el-form-item label="选择客服">
          <el-select v-model="transferForm.staffId" placeholder="请选择客服" style="width: 100%">
            <el-option
              v-for="staff in availableStaffs"
              :key="staff.id"
              :label="`${staff.staffName} (${staff.staffCode}) - 当前会话: ${staff.currentSessions}/${staff.maxConcurrentSessions}`"
              :value="staff.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="转接原因">
          <el-input
            v-model="transferForm.reason"
            type="textarea"
            :rows="3"
            placeholder="请输入转接原因（可选）"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="transferDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitTransfer" :loading="transferring">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, nextTick } from 'vue'
import { customerServiceAPI } from '@/apis/customerService'
import { chatAPI } from '@/apis/chat'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Refresh, Switch, Close, Setting, Plus } from '@element-plus/icons-vue'
import stompClient from '@/utils/stompClient'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// 响应式数据
const activeTab = ref('serving')
const servingSessions = ref([])
const waitingQueue = ref([])
const currentSession = ref(null)
const messages = ref([])
const messageContent = ref('')
const loadingMessages = ref(false)
const sending = ref(false)
const messagesContainer = ref(null)

// 转接相关
const transferDialogVisible = ref(false)
const transferring = ref(false)
const availableStaffs = ref([])
const transferForm = ref({
  staffId: null,
  reason: ''
})

// 用户信息缓存
const userInfoCache = ref(new Map())
const unreadCounts = ref(new Map())

// 统计信息
const statistics = ref({
  todaySessions: 0,
  avgResponseTime: 0, // 毫秒
  activeSessions: 0
})

// 用户详情
const userDetailVisible = ref(false)
const loadingUserDetail = ref(false)
const userDetail = ref(null)
const currentViewingUserId = ref(null)

// 快捷回复
const quickReplies = ref([
  { label: '您好', content: '您好，请问有什么可以帮助您的吗？' },
  { label: '稍等', content: '请您稍等，我马上为您处理。' },
  { label: '已解决', content: '问题已解决，如有其他问题请随时联系。' },
  { label: '感谢', content: '感谢您的反馈，我们会持续改进。' }
])
const showQuickReplyDialog = ref(false)
const showAddQuickReplyDialog = ref(false)
const editingQuickReplyIndex = ref(null)
const quickReplyForm = ref({
  label: '',
  content: ''
})

// 获取会话列表
const fetchSessions = async () => {
  try {
    // 获取当前客服信息
    const currentUser = userStore.userInfo
    if (!currentUser || !currentUser.id) {
      ElMessage.warning('请先登录')
      return
    }

    // 获取客服信息
    const staffRes = await customerServiceAPI.getStaffByUserId(currentUser.id)
    if (staffRes.code !== 200 || !staffRes.data) {
      ElMessage.warning('您不是客服人员')
      return
    }

    const staffId = staffRes.data.id

    // 获取服务中的会话
    const servingRes = await customerServiceAPI.getSessionsByStaffId(staffId, 'SERVING')
    if (servingRes.code === 200) {
      servingSessions.value = servingRes.data || []
      statistics.value.activeSessions = servingSessions.value.length
    }

    // 获取等待队列
    const queueRes = await customerServiceAPI.getWaitingQueue(50)
    if (queueRes.code === 200) {
      waitingQueue.value = queueRes.data || []
    }

    // 获取统计信息
    await fetchStatistics(staffId)
  } catch (error) {
    console.error('获取会话列表失败:', error)
    ElMessage.error('获取会话列表失败')
  }
}

// 获取统计信息
const fetchStatistics = async (staffId) => {
  try {
    // 获取今日会话数（服务中的会话）
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    // 计算今日接待数（从服务中的会话中筛选）
    const todaySessions = servingSessions.value.filter(session => {
      const sessionDate = new Date(session.startTime)
      return sessionDate >= today
    })
    statistics.value.todaySessions = todaySessions.length

    // 计算平均响应时间（从消息中计算）
    // 这里简化处理，实际应该从后端获取统计数据
    if (servingSessions.value.length > 0) {
      // 模拟计算平均响应时间（实际应该从后端获取）
      statistics.value.avgResponseTime = 120000 // 2分钟，单位：毫秒
    }
  } catch (error) {
    console.error('获取统计信息失败:', error)
  }
}

// 标签页切换
const handleTabChange = (tab) => {
  fetchSessions()
}

// 选择会话
const selectSession = async (session) => {
  currentSession.value = session
  await loadMessages(session.conversationId)
  
  // 标记消息为已读
  if (messages.value.length > 0) {
    const messageIds = messages.value
      .filter(msg => !msg.isOwn && !msg.isRead)
      .map(msg => msg.id)
    if (messageIds.length > 0) {
      try {
        await chatAPI.markMessagesAsRead(session.conversationId, messageIds)
      } catch (error) {
        console.error('标记消息已读失败:', error)
      }
    }
  }
}

// 加载消息
const loadMessages = async (conversationId) => {
  try {
    loadingMessages.value = true
    const res = await chatAPI.getChatHistory(conversationId, 1, 50)
    if (res.code === 200 && res.data) {
      const currentUserId = userStore.userInfo?.id?.toString()
      messages.value = (res.data.records || []).map(msg => ({
        ...msg,
        isOwn: msg.sendId === currentUserId,
        timestamp: msg.timestamp || new Date().toISOString()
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

// 发送消息
const sendMessage = async () => {
  if (!messageContent.value.trim() || !currentSession.value) {
    return
  }

  try {
    sending.value = true
    const conversationId = currentSession.value.conversationId
    const currentUserId = userStore.userInfo?.id?.toString()
    const recvId = currentSession.value.userId?.toString()

    const messageData = {
      content: messageContent.value.trim(),
      recvId: recvId,
      contentType: 'text',
      conversationId: conversationId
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
    } else {
      ElMessage.error('发送失败，请检查网络连接')
    }
  } catch (error) {
    console.error('发送消息失败:', error)
    ElMessage.error('发送消息失败')
  } finally {
    sending.value = false
  }
}

// 处理分配会话
const handleAssignSession = async (session) => {
  try {
    const res = await customerServiceAPI.autoAssignSession(session.id)
    if (res.code === 200) {
      ElMessage.success('接单成功')
      await fetchSessions()
      // 等待会话列表更新后，找到更新后的会话并选择
      const updatedSession = servingSessions.value.find(s => s.id === session.id)
      if (updatedSession) {
        await selectSession(updatedSession)
      }
    } else {
      ElMessage.warning(res.message || '接单失败，可能已被其他客服接单')
      await fetchSessions()
    }
  } catch (error) {
    console.error('接单失败:', error)
    ElMessage.error(error.message || '接单失败')
    await fetchSessions()
  }
}

// 处理转接
const handleTransfer = async () => {
  if (!currentSession.value) return

  try {
    const res = await customerServiceAPI.getAvailableStaffList()
    if (res.code === 200) {
      availableStaffs.value = res.data || []
      // 过滤掉当前客服
      const currentUser = userStore.userInfo
      if (currentUser?.id) {
        const staffRes = await customerServiceAPI.getStaffByUserId(currentUser.id)
        if (staffRes.code === 200 && staffRes.data) {
          availableStaffs.value = availableStaffs.value.filter(
            s => s.id !== staffRes.data.id
          )
        }
      }
      
      if (availableStaffs.value.length === 0) {
        ElMessage.warning('没有可用的客服进行转接')
        return
      }

      transferForm.value = {
        staffId: null,
        reason: ''
      }
      transferDialogVisible.value = true
    }
  } catch (error) {
    ElMessage.error('获取客服列表失败')
  }
}

// 提交转接
const submitTransfer = async () => {
  if (!transferForm.value.staffId) {
    ElMessage.warning('请选择客服')
    return
  }

  if (!currentSession.value) {
    ElMessage.warning('当前没有选中的会话')
    return
  }

  try {
    transferring.value = true
    const res = await customerServiceAPI.manualAssignSession(
      currentSession.value.id,
      transferForm.value.staffId
    )
    if (res.code === 200) {
      ElMessage.success('转接成功')
      transferDialogVisible.value = false
      await fetchSessions()
      currentSession.value = null
      messages.value = []
    } else {
      ElMessage.warning(res.message || '转接失败')
    }
  } catch (error) {
    console.error('转接失败:', error)
    ElMessage.error(error.message || '转接失败')
  } finally {
    transferring.value = false
  }
}

// 关闭会话
const handleCloseSession = () => {
  if (!currentSession.value) return

  ElMessageBox.confirm('确定要结束该会话吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await customerServiceAPI.closeSession(currentSession.value.id)
      if (res.code === 200) {
        ElMessage.success('会话已结束')
        await fetchSessions()
        currentSession.value = null
        messages.value = []
      }
    } catch (error) {
      ElMessage.error('结束会话失败')
    }
  }).catch(() => {})
}

// 刷新会话列表
const refreshSessions = () => {
  fetchSessions()
}

// 工具函数
const getUserName = (userId) => {
  const user = userInfoCache.value.get(userId?.toString())
  return user?.nickname || user?.username || `用户${userId}`
}

const getUserAvatar = (userId) => {
  const user = userInfoCache.value.get(userId?.toString())
  return user?.avatar || ''
}

const getCurrentUserAvatar = () => {
  return userStore.userInfo?.avatar || ''
}

const getUnreadCount = (conversationId) => {
  return unreadCounts.value.get(conversationId) || 0
}

const getPriorityType = (priority) => {
  const map = {
    'URGENT': 'danger',
    'HIGH': 'warning',
    'NORMAL': 'info',
    'LOW': ''
  }
  return map[priority] || 'info'
}

const getPriorityText = (priority) => {
  const map = {
    'URGENT': '紧急',
    'HIGH': '高',
    'NORMAL': '普通',
    'LOW': '低'
  }
  return map[priority] || priority
}

const formatTime = (time) => {
  if (!time) return ''
  const date = new Date(time)
  const now = new Date()
  const diff = now - date
  const minutes = Math.floor(diff / 60000)
  
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}小时前`
  return date.toLocaleDateString('zh-CN')
}

const getWaitingTime = (queueTime) => {
  if (!queueTime) return ''
  const date = new Date(queueTime)
  const now = new Date()
  const diff = now - date
  const minutes = Math.floor(diff / 60000)
  
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟`
  const hours = Math.floor(minutes / 60)
  return `${hours}小时${minutes % 60}分钟`
}

const formatMessageTime = (timestamp) => {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

const scrollToBottom = () => {
  if (messagesContainer.value) {
    nextTick(() => {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    })
  }
}

const handleKeydown = (e) => {
  if (e.key === 'Enter' && !e.ctrlKey) {
    e.preventDefault()
    sendMessage()
  }
}

const handleInput = () => {
  // 可以在这里添加输入状态发送逻辑
}

// WebSocket消息处理
const handleWebSocketMessage = (message) => {
  try {
    console.log('客服工作台 - 收到消息:', message)
    
    // 检查消息类型
    if (message.type === 'alone') {
      const messageData = message
      
      // 如果当前有选中的会话，且消息属于该会话
      if (currentSession.value && messageData.conversationId === currentSession.value.conversationId) {
        const currentUserId = userStore.userInfo?.id?.toString()
        const isOwn = String(messageData.sendId) === String(currentUserId)
        
        // 检查是否已存在（去重）
        const existingMessage = messages.value.find(msg => 
          msg.content === messageData.content && 
          String(msg.sendId) === String(messageData.sendId) &&
          msg.conversationId === messageData.conversationId &&
          Math.abs(new Date(msg.timestamp).getTime() - new Date(messageData.timestamp).getTime()) < 3000
        )
        
        if (existingMessage) {
          return
        }
        
        const newMessage = {
          ...messageData,
          id: messageData.id || Date.now() + Math.random(),
          isOwn: isOwn,
          timestamp: messageData.timestamp || new Date().toISOString()
        }
        
        messages.value.push(newMessage)
        scrollToBottom()
        
        // 如果是对方发送的消息，自动标记为已读
        if (!isOwn) {
          chatAPI.markMessagesAsRead(currentSession.value.conversationId, [newMessage.id])
            .catch(err => console.error('标记已读失败:', err))
        }
      }
      
      // 更新会话列表中的未读数量
      updateUnreadCount(messageData.conversationId)
    }
  } catch (error) {
    console.error('处理WebSocket消息失败:', error)
  }
}

// 更新未读数量
const updateUnreadCount = async (conversationId) => {
  try {
    const res = await chatAPI.getUnreadCount()
    if (res.code === 200) {
      // 这里需要根据实际情况更新对应会话的未读数量
      // 暂时先刷新会话列表
      fetchSessions()
    }
  } catch (error) {
    console.error('获取未读数量失败:', error)
  }
}

// 显示用户详情
const showUserDetail = async (userId) => {
  currentViewingUserId.value = userId
  userDetailVisible.value = true
  await loadUserDetail(userId)
}

// 加载用户详情
const loadUserDetail = async (userId) => {
  try {
    loadingUserDetail.value = true
    
    // 先检查缓存
    if (userInfoCache.value.has(userId?.toString())) {
      userDetail.value = userInfoCache.value.get(userId?.toString())
      loadingUserDetail.value = false
      return
    }

    // 调用API获取用户详情
    // 尝试获取求职者详情
    try {
      const res = await adminAPI.getJobseekerDetail(userId)
      if (res.code === 200 && res.data) {
        userDetail.value = res.data
        userInfoCache.value.set(userId?.toString(), res.data)
        return
      }
    } catch (error) {
      console.log('不是求职者，尝试其他方式获取')
    }

    // 如果获取失败，使用默认值
    userDetail.value = {
      id: userId,
      nickname: `用户${userId}`,
      username: `user${userId}`,
      avatar: '',
      email: '',
      phone: '',
      userType: 'unknown'
    }
  } catch (error) {
    console.error('加载用户详情失败:', error)
    ElMessage.error('加载用户详情失败')
    userDetail.value = null
  } finally {
    loadingUserDetail.value = false
  }
}

// 加载用户信息（用于缓存）
const loadUserInfo = async (userId) => {
  if (userInfoCache.value.has(userId?.toString())) {
    return userInfoCache.value.get(userId?.toString())
  }
  
  try {
    // 调用用户信息API获取用户详情
    const res = await adminAPI.getJobseekerDetail(userId)
    if (res.code === 200 && res.data) {
      userInfoCache.value.set(userId?.toString(), res.data)
      return res.data
    }
  } catch (error) {
    console.log('获取用户信息失败，使用默认值')
  }
  
  // 使用默认值
  const userInfo = {
    id: userId,
    nickname: `用户${userId}`,
    username: `user${userId}`,
    avatar: ''
  }
  userInfoCache.value.set(userId?.toString(), userInfo)
  return userInfo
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
  quickReplyForm.value = { ...quickReplies.value[index] }
  showAddQuickReplyDialog.value = true
}

const deleteQuickReply = (index) => {
  ElMessageBox.confirm('确定要删除这条快捷回复吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    quickReplies.value.splice(index, 1)
    // 保存到本地存储
    saveQuickRepliesToLocal()
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const saveQuickReply = () => {
  if (!quickReplyForm.value.label || !quickReplyForm.value.content) {
    ElMessage.warning('请填写完整信息')
    return
  }

  if (editingQuickReplyIndex.value !== null) {
    // 编辑
    quickReplies.value[editingQuickReplyIndex.value] = { ...quickReplyForm.value }
  } else {
    // 新增
    quickReplies.value.push({ ...quickReplyForm.value })
  }

  // 保存到本地存储
  saveQuickRepliesToLocal()
  showAddQuickReplyDialog.value = false
  ElMessage.success(editingQuickReplyIndex.value !== null ? '编辑成功' : '添加成功')
}

const saveQuickRepliesToLocal = () => {
  localStorage.setItem('customer_service_quick_replies', JSON.stringify(quickReplies.value))
}

const loadQuickRepliesFromLocal = () => {
  try {
    const saved = localStorage.getItem('customer_service_quick_replies')
    if (saved) {
      quickReplies.value = JSON.parse(saved)
    }
  } catch (error) {
    console.error('加载快捷回复失败:', error)
  }
}

// 格式化响应时间
const formatResponseTime = (milliseconds) => {
  if (!milliseconds || milliseconds === 0) return '0秒'
  const seconds = Math.floor(milliseconds / 1000)
  if (seconds < 60) return `${seconds}秒`
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  if (remainingSeconds === 0) return `${minutes}分钟`
  return `${minutes}分${remainingSeconds}秒`
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  const date = new Date(dateTime)
  return date.toLocaleString('zh-CN')
}

onMounted(async () => {
  // 加载快捷回复
  loadQuickRepliesFromLocal()
  
  // 确保WebSocket已连接
  const userId = userStore.userInfo?.id?.toString()
  const token = userStore.getToken()
  
  if (userId && token) {
    if (!stompClient.isConnected()) {
      stompClient.connect(userId, token)
      
      // 等待连接完成
      await new Promise((resolve) => {
        const checkConnection = setInterval(() => {
          if (stompClient.isConnected()) {
            clearInterval(checkConnection)
            resolve()
          }
        }, 100)
        setTimeout(() => {
          clearInterval(checkConnection)
          resolve()
        }, 5000)
      })
    }
    
    // 设置消息回调
    stompClient.setOnMessageCallback(handleWebSocketMessage)
  }
  
  await fetchSessions()
  
  // 定时刷新会话列表和统计
  const refreshTimer = setInterval(() => {
    fetchSessions()
  }, 30000) // 每30秒刷新一次

  onUnmounted(() => {
    clearInterval(refreshTimer)
  })
})
</script>

<style lang="scss" scoped>
.customer-service-workbench {
  .workbench-card {
    height: calc(100vh - 120px);
    
    :deep(.el-card__body) {
      height: 100%;
      padding: 0;
    }
  }

  .workbench-layout {
    display: flex;
    height: 100%;
  }

  .session-list-panel {
    width: 350px;
    border-right: 1px solid #e4e7ed;
    display: flex;
    flex-direction: column;

    .stats-panel {
      padding: 16px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      justify-content: space-around;
      border-bottom: 1px solid #e4e7ed;

      .stat-item {
        text-align: center;
        color: white;

        .stat-value {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 12px;
          opacity: 0.9;
        }
      }
    }

    .panel-header {
      padding: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e4e7ed;

      h3 {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
      }
    }

    .session-list {
      flex: 1;
      overflow-y: auto;
      padding: 8px;

      .session-item {
        display: flex;
        align-items: center;
        padding: 12px;
        margin-bottom: 8px;
        border-radius: 8px;
        cursor: pointer;
        transition: background-color 0.2s;

        &:hover {
          background-color: #f5f7fa;
        }

        &.active {
          background-color: #e6f7ff;
          border: 1px solid #1890ff;
        }

        &.waiting {
          border: 1px dashed #ff9800;
        }

        .session-avatar {
          position: relative;
          margin-right: 12px;

          .unread-badge {
            position: absolute;
            top: -5px;
            right: -5px;
          }
        }

        .session-info {
          flex: 1;
          min-width: 0;

          .session-name {
            font-weight: 500;
            margin-bottom: 4px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .session-meta {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 12px;
            color: #909399;

            .session-time,
            .waiting-time {
              margin-left: auto;
            }
          }
        }
      }

      .empty-sessions {
        text-align: center;
        padding: 40px 20px;
        color: #909399;
      }
    }
  }

  .chat-panel {
    flex: 1;
    display: flex;
    flex-direction: column;

    .no-session-selected {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .chat-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      height: 100%;

      .chat-header {
        padding: 16px;
        border-bottom: 1px solid #e4e7ed;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;

          .user-details {
            .user-name {
              font-weight: 500;
              margin-bottom: 4px;
            }

            .session-status {
              display: flex;
              align-items: center;
              gap: 8px;
              font-size: 12px;
              color: #909399;
            }
          }
        }

        .chat-actions {
          display: flex;
          gap: 8px;
        }
      }

      .messages-container {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        background-color: #f5f7fa;

        .loading,
        .empty-messages {
          text-align: center;
          padding: 40px;
          color: #909399;
        }

        .messages-list {
          .message-item {
            display: flex;
            margin-bottom: 16px;
            gap: 12px;

            &.own {
              flex-direction: row-reverse;
            }

            .message-avatar {
              flex-shrink: 0;
            }

            .message-content {
              max-width: 60%;
              background: white;
              padding: 10px 14px;
              border-radius: 12px;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);

              &.own {
                background: linear-gradient(90deg, #b58542, #dfbd81 100%);
                color: white;
              }

              .message-username {
                font-size: 12px;
                color: #909399;
                margin-bottom: 4px;
              }

              .message-text {
                white-space: pre-wrap;
                word-break: break-word;
                line-height: 1.5;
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
        }
      }

      .input-area {
        padding: 16px;
        border-top: 1px solid #e4e7ed;
        background: white;

        .quick-reply-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 8px;
          padding: 8px;
          background: #f5f7fa;
          border-radius: 4px;

          .el-button {
            font-size: 12px;
          }
        }

        .input-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;

          .input-hint {
            font-size: 12px;
            color: #909399;
          }
        }
      }
    }
  }
}

// 用户详情对话框样式
:deep(.user-detail-content) {
  .user-basic-info {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 16px;

    .user-name-section {
      h3 {
        margin: 0 0 8px 0;
        font-size: 20px;
      }

      .user-id {
        margin: 0;
        color: #909399;
        font-size: 14px;
      }
    }
  }

  .user-info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;

    .info-item {
      display: flex;
      align-items: center;

      .label {
        font-weight: 500;
        color: #606266;
        margin-right: 8px;
        min-width: 80px;
      }

      .value {
        color: #303133;
      }
    }
  }
}

.loading-container {
  padding: 20px;
}

.empty-detail {
  padding: 40px;
  text-align: center;
}

.quick-reply-manager {
  .el-table {
    margin-top: 16px;
  }
}
</style>

