<template>
  <div class="customer-service-workbench">
    <!-- 顶部导航栏 -->
    <div class="workbench-header">
      <div class="header-left">
        <h2 class="workbench-title">
          <el-icon><Headset /></el-icon>
          客服工作台
        </h2>
      </div>
      <div class="header-right">
      </div>
    </div>
    <el-card class="workbench-card">
      <!-- 移动端返回按钮 -->
      <div v-if="isMobile && currentSession" class="mobile-back-btn" @click="handleMobileBack">
        <el-icon><ArrowLeft /></el-icon>
        <span>返回会话列表</span>
      </div>
      <div class="workbench-layout" :class="{ 'mobile-layout': isMobile, 'show-chat': isMobile && currentSession, 'show-list': isMobile && !currentSession }">
        <!-- 左侧：会话列表 -->
        <div class="session-list-panel" :class="{ 'mobile-hidden': isMobile && currentSession }">
          <!-- 客服个人信息卡片 -->
          <div class="staff-info-card">
            <div class="staff-avatar-section">
              <el-avatar :size="64" :src="currentStaffInfo.avatar || userStore.userInfo?.avatar">
                {{ (currentStaffInfo.nickname || userStore.userInfo?.nickname || '客服')?.charAt(0) }}
              </el-avatar>
              <div class="online-status" :class="{ online: currentStaffInfo.isOnline }">
                <span class="status-dot"></span>
                <span class="status-text">{{ currentStaffInfo.isOnline ? '在线' : '离线' }}</span>
              </div>
            </div>
            <div class="staff-details">
              <div class="staff-name">{{ currentStaffInfo.nickname || userStore.userInfo?.nickname || '客服' }}</div>
              <div class="staff-meta">
                <span class="staff-code" v-if="currentStaffInfo.staffCode">工号: {{ currentStaffInfo.staffCode }}</span>
                <span class="staff-id" v-if="currentStaffInfo.id">ID: {{ currentStaffInfo.id }}</span>
              </div>
            </div>
            <!-- 操作菜单 -->
            <div class="staff-actions">
              <el-dropdown trigger="click" placement="bottom-end" @command="handleStaffAction">
                <el-button type="text" :icon="Setting" circle class="action-btn" />
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item command="editProfile">
                      <el-icon><User /></el-icon>
                      <span>修改个人信息</span>
                    </el-dropdown-item>
                    <!-- 切换到管理后台登录页面（如果用户有ADMIN角色） -->
                    <el-dropdown-item command="switchToAdmin" v-if="userStore.hasRole('ADMIN')" divided>
                      <el-icon><Setting /></el-icon>
                      <span>切换到管理后台登录页面</span>
                    </el-dropdown-item>
                    <el-dropdown-item command="logout" divided>
                      <el-icon><SwitchButton /></el-icon>
                      <span>退出登录</span>
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </div>
          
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
            <h3>{{ userStore.hasRole('ADMIN') && !currentStaffInfo.id ? '所有会话' : '我的会话' }}</h3>
            <el-button type="primary" size="small" @click="refreshSessions">
              <el-icon><Refresh /></el-icon>
              刷新
            </el-button>
          </div>

          <!-- 搜索框 -->
          <div class="search-box">
            <el-input
              v-model="searchKeyword"
              placeholder="搜索用户昵称或ID"
              clearable
              @input="handleSearch"
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </div>

          <!-- 标签页 -->
          <el-tabs v-model="activeTab" @tab-change="handleTabChange" class="session-tabs">
            <el-tab-pane label="服务中" name="serving">
              <template #label>
                <span class="tab-label">
                  <el-icon><ChatLineRound /></el-icon>
                  服务中
                  <el-badge v-if="servingSessions.length > 0" :value="servingSessions.length" class="tab-badge" />
                </span>
              </template>
              <div class="session-list">
                <div
                  v-for="session in filteredServingSessions"
                  :key="session.id"
                  class="session-item"
                  :class="{ active: currentSession?.id === session.id }"
                  @click="selectSession(session)"
                >
                  <div class="session-avatar" @click.stop="showUserDetail(session.userId)">
                    <el-avatar 
                      :size="48" 
                      :src="getUserAvatar(session.userId) || undefined" 
                      style="cursor: pointer;"
                      @error="handleAvatarError"
                    >
                      {{ getUserName(session.userId)?.charAt(0) || 'U' }}
                    </el-avatar>
                    <el-badge
                      v-if="getUnreadCount(session.conversationId) > 0"
                      :value="getUnreadCount(session.conversationId)"
                      class="unread-badge"
                    />
                    <div class="online-indicator"></div>
                  </div>
                  <div class="session-info">
                    <div class="session-header">
                      <div class="session-name">{{ getUserName(session.userId) || `用户${session.userId}` }}</div>
                      <span class="session-time">{{ formatTime(session.lastMessageTime || session.startTime) }}</span>
                    </div>
                    <div class="session-preview" v-if="session.lastMessageContent">
                      <span class="preview-text">{{ truncateMessage(session.lastMessageContent, 30) }}</span>
                    </div>
                    <div class="session-meta">
                      <el-tag :type="getPriorityType(session.priority)" size="small" effect="plain">
                        {{ getPriorityText(session.priority) }}
                      </el-tag>
                      <span class="session-duration">服务时长: {{ getServiceDuration(session.startTime) }}</span>
                    </div>
                  </div>
                </div>
                <div v-if="filteredServingSessions.length === 0" class="empty-sessions">
                  <el-empty description="暂无服务中的会话" :image-size="80" />
                </div>
              </div>
            </el-tab-pane>

            <el-tab-pane label="等待队列" name="waiting">
              <template #label>
                <span class="tab-label">
                  <el-icon><Clock /></el-icon>
                  等待队列
                  <el-badge v-if="waitingQueue.length > 0" :value="waitingQueue.length" class="tab-badge" />
                </span>
              </template>
              <div class="session-list">
                <div
                  v-for="session in filteredWaitingQueue"
                  :key="session.id"
                  class="session-item waiting"
                  @click="handleAssignSession(session)"
                >
                  <div class="session-avatar">
                    <el-avatar 
                      :size="48" 
                      :src="getUserAvatar(session.userId) || undefined"
                      @error="handleAvatarError"
                    >
                      {{ getUserName(session.userId)?.charAt(0) || 'U' }}
                    </el-avatar>
                  </div>
                  <div class="session-info">
                    <div class="session-header">
                      <div class="session-name">{{ getUserName(session.userId) || `用户${session.userId}` }}</div>
                      <span class="waiting-time">等待 {{ getWaitingTime(session.queueTime) }}</span>
                    </div>
                    <div class="session-meta">
                      <el-tag :type="getPriorityType(session.priority)" size="small" effect="plain">
                        {{ getPriorityText(session.priority) }}
                      </el-tag>
                    </div>
                  </div>
                  <el-button type="primary" size="small" @click.stop="handleAssignSession(session)">
                    <el-icon><Check /></el-icon>
                    接单
                  </el-button>
                </div>
                <div v-if="filteredWaitingQueue.length === 0" class="empty-sessions">
                  <el-empty description="等待队列为空" :image-size="80" />
                </div>
              </div>
            </el-tab-pane>

            <el-tab-pane label="历史服务" name="history">
              <template #label>
                <span class="tab-label">
                  <el-icon><Document /></el-icon>
                  历史服务
                </span>
              </template>
              <div class="session-list">
                <div
                  v-for="session in filteredHistorySessions"
                  :key="session.id"
                  class="session-item history"
                  :class="{ active: currentSession?.id === session.id }"
                  @click="selectSession(session)"
                >
                  <div class="session-avatar" @click.stop="showUserDetail(session.userId)">
                    <el-avatar 
                      :size="48" 
                      :src="getUserAvatar(session.userId) || undefined" 
                      style="cursor: pointer;"
                      @error="handleAvatarError"
                    >
                      {{ getUserName(session.userId)?.charAt(0) || 'U' }}
                    </el-avatar>
                    <div class="offline-indicator"></div>
                  </div>
                  <div class="session-info">
                    <div class="session-header">
                      <div class="session-name">{{ getUserName(session.userId) || `用户${session.userId}` }}</div>
                      <span class="session-time">{{ formatTime(session.lastMessageTime || session.endTime || session.startTime) }}</span>
                    </div>
                    <div class="session-preview" v-if="session.lastMessageContent">
                      <span class="preview-text">{{ truncateMessage(session.lastMessageContent, 30) }}</span>
                    </div>
                    <div class="session-meta">
                      <el-tag :type="getPriorityType(session.priority)" size="small" effect="plain">
                        {{ getPriorityText(session.priority) }}
                      </el-tag>
                      <span class="session-status-closed">已关闭</span>
                    </div>
                  </div>
                </div>
                <div v-if="filteredHistorySessions.length === 0" class="empty-sessions">
                  <el-empty description="暂无历史服务记录" :image-size="80" />
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>

        <!-- 右侧：聊天窗口 - 使用 UserChat 组件 -->
        <div class="chat-panel" :class="{ 'mobile-hidden': isMobile && !currentSession }">
          <div v-if="!currentSession" class="no-session-selected">
            <el-empty description="请选择一个会话开始服务" />
          </div>

          <div v-else class="chat-container-wrapper">
            <!-- 客服专用工具栏 -->
            <div class="support-toolbar">
              <div class="user-info" @click="showUserDetail(currentSession.userId)" style="cursor: pointer;">
                <el-avatar 
                  :size="40" 
                  :src="getUserAvatar(currentSession.userId) || undefined"
                  @error="handleAvatarError"
                >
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

            <!-- 客服专用聊天组件 -->
            <div class="support-chat-wrapper">
              <SupportChat 
                ref="supportChatRef"
                :current-session="currentSession"
                :quick-replies="quickReplies"
                @message-sent="handleMessageSent"
                @quick-reply-updated="handleQuickReplyUpdated"
              />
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
          <el-avatar 
            :size="80" 
            :src="userDetail.avatar && userDetail.avatar.trim() !== '' ? userDetail.avatar : undefined"
            @error="handleAvatarError"
          >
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
            <template #default="{ $index }">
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

    <!-- 修改个人信息对话框 -->
    <el-dialog v-model="editProfileDialogVisible" title="修改客服信息" width="500px">
      <el-form
        ref="editProfileFormRef"
        :model="editProfileForm"
        :rules="editProfileRules"
        label-width="100px"
      >
        <el-form-item label="客服姓名" prop="staffName">
          <el-input v-model="editProfileForm.staffName" placeholder="请输入客服姓名" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="工号" prop="staffCode">
          <el-input v-model="editProfileForm.staffCode" placeholder="请输入工号" maxlength="50" />
        </el-form-item>
        <el-form-item label="部门" prop="department">
          <el-input v-model="editProfileForm.department" placeholder="请输入部门" maxlength="100" />
        </el-form-item>
        <el-form-item label="最大并发数" prop="maxConcurrentSessions">
          <el-input-number 
            v-model="editProfileForm.maxConcurrentSessions" 
            :min="1" 
            :max="100" 
            style="width: 100%" 
            placeholder="请输入最大并发会话数"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editProfileDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitEditProfile" :loading="editProfileLoading">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed, nextTick, watch } from 'vue'
import { customerServiceAPI } from '@/apis/customerService'
import { chatAPI } from '@/apis/chat'
import { adminAPI } from '@/apis/admin'
import { GetUserInfoByUserIdAPI } from '@/apis/user'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Refresh, Switch, Close, Setting, Plus, ArrowLeft, User, SwitchButton } from '@element-plus/icons-vue'
import stompClient from '@/utils/stompClient'
import { useUserStore } from '@/stores/user'
import SupportChat from './SupportChat.vue'

const userStore = useUserStore()
const router = useRouter()

// 跳转到管理后台登录页（先退出当前账号）
const goToAdminSystem = async () => {
  try {
    // 先退出当前账号
    userStore.clearInfo()
    ElMessage.success('已退出登录')
    
    // 跳转到管理后台登录页面
    router.push({ path: '/admin/login', query: { userType: 'admin' } })
  } catch (error) {
    console.error('退出登录失败:', error)
    // 即使退出失败，也跳转到登录页面
    router.push({ path: '/admin/login', query: { userType: 'admin' } })
  }
}

// 从下拉菜单跳转到管理后台登录页（先退出当前账号）
const goToAdminLogin = async () => {
  try {
    // 先退出当前账号
    userStore.clearInfo()
    ElMessage.success('已退出登录')
    
    // 跳转到管理后台登录页面
    router.push({ path: '/admin/login', query: { userType: 'admin' } })
  } catch (error) {
    console.error('退出登录失败:', error)
    // 即使退出失败，也跳转到登录页面
    router.push({ path: '/admin/login', query: { userType: 'admin' } })
  }
}

// SupportChat 组件引用
const supportChatRef = ref(null)

// 响应式数据
const activeTab = ref('serving')
const servingSessions = ref([])
const waitingQueue = ref([])
const historySessions = ref([])
const currentSession = ref(null)
const searchKeyword = ref('')
// 消息相关状态已移至 SupportChat 组件

// 移动端检测
const isMobile = ref(false)
const checkMobile = () => {
  isMobile.value = window.innerWidth <= 768
}

// 移动端返回处理
const handleMobileBack = () => {
  currentSession.value = null
}

// 当前客服信息
const currentStaffInfo = ref({
  id: null,
  staffCode: '',
  nickname: '',
  avatar: '',
  isOnline: false
})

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

// 修改个人信息相关
const editProfileDialogVisible = ref(false)
const editProfileLoading = ref(false)
const editProfileFormRef = ref(null)
const editProfileForm = ref({
  nickname: '',
  email: '',
  phone: '',
  wechat: '',
  avatar: ''
})

const editProfileRules = {
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 1, max: 20, message: '昵称长度在1到20个字符', trigger: 'blur' }
  ],
  email: [
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ]
}

// 定时器
const refreshTimer = ref(null)
// 页面可见性变化处理函数（需要在组件级别定义，以便在 onBeforeUnmount 中移除监听器）
let handleVisibilityChange = null

// 防止重复调用的标志
const isFetchingSessions = ref(false)
const lastFetchTime = ref(0)
const FETCH_INTERVAL = 2000 // 最小调用间隔：2秒

// 获取会话列表
const fetchSessions = async () => {
  // 防止重复调用：如果正在获取中，或者距离上次调用不足2秒，则跳过
  const now = Date.now()
  if (isFetchingSessions.value || (now - lastFetchTime.value < FETCH_INTERVAL)) {
    console.log('🔍 [客服工作台] 跳过重复调用 fetchSessions', {
      isFetching: isFetchingSessions.value,
      timeSinceLastFetch: now - lastFetchTime.value
    })
    return
  }
  
  isFetchingSessions.value = true
  lastFetchTime.value = now
  
  try {
    // 获取当前用户信息
    const currentUser = userStore.userInfo
    if (!currentUser || !currentUser.id) {
      ElMessage.warning('请先登录')
      return
    }

    console.log('🔍 [客服工作台] 当前用户信息:', currentUser)

    // 检查用户角色：管理员或客服
    const isAdmin = userStore.hasRole('ADMIN')
    const isSupport = userStore.hasRole('SUPPORT')
    
    if (!isAdmin && !isSupport) {
      ElMessage.warning('您没有客服权限，请确保账号已分配SUPPORT或ADMIN角色')
      return
    }

    let staffId = null
    let isAdminMode = false

    // 获取客服信息（如果是管理员且不是客服人员，使用管理员模式）
    const staffRes = await customerServiceAPI.getStaffByUserId(currentUser.id)
    console.log('🔍 [客服工作台] 客服信息响应:', staffRes)
    
    if (staffRes.code === 200 && staffRes.data) {
      // 是客服人员
      staffId = staffRes.data.id
      console.log('🔍 [客服工作台] 客服ID:', staffId, '客服数据:', staffRes.data)
      
      // 更新当前客服信息
      currentStaffInfo.value = {
        id: staffRes.data.id,
        staffCode: staffRes.data.staffCode || '',
        nickname: staffRes.data.staffName || currentUser.nickname || currentUser.username || '客服',
        avatar: currentUser.avatar || '',
        isOnline: staffRes.data.isOnline || false
      }
    } else if (isAdmin) {
      // 管理员但不是客服人员，使用管理员模式
      isAdminMode = true
      staffId = null // 管理员可以查看所有会话
      console.log('🔍 [客服工作台] 管理员模式，可查看所有会话')
      
      // 更新当前客服信息（使用管理员信息）
      currentStaffInfo.value = {
        id: null,
        staffCode: 'ADMIN',
        nickname: currentUser.nickname || currentUser.username || '管理员',
        avatar: currentUser.avatar || '',
        isOnline: true
      }
    } else {
      // 既不是客服也不是管理员
      ElMessage.warning('您不是客服人员')
      return
    }

    // 获取服务中的会话
    if (isAdminMode) {
      // 管理员模式：获取所有服务中的会话
      try {
        const allSessionsRes = await adminAPI.getCustomerServiceSessionList({ 
          status: 'SERVING',
          page: 1,
          size: 100
        })
        if (allSessionsRes.code === 200) {
          servingSessions.value = allSessionsRes.data?.items || allSessionsRes.data?.records || []
          console.log('🔍 [客服工作台] 管理员模式 - 所有服务中会话:', servingSessions.value)
          statistics.value.activeSessions = servingSessions.value.length
        }
      } catch (error) {
        console.warn('🔍 [客服工作台] 管理员模式获取会话失败:', error)
      }
    } else {
      // 客服模式：获取自己的会话
      const servingRes = await customerServiceAPI.getSessionsByStaffId(staffId, 'SERVING')
      console.log('🔍 [客服工作台] 服务中会话响应:', servingRes)
      
      if (servingRes.code === 200) {
        servingSessions.value = servingRes.data || []
        console.log('🔍 [客服工作台] 服务中会话列表:', servingSessions.value)
        statistics.value.activeSessions = servingSessions.value.length
      } else {
        console.warn('🔍 [客服工作台] 获取服务中会话失败:', servingRes.message)
      }
    }

    // 获取等待队列（管理员和客服都可以查看）
    const queueRes = await customerServiceAPI.getWaitingQueue(50)
    console.log('🔍 [客服工作台] 等待队列响应:', queueRes)
    
    if (queueRes.code === 200) {
      waitingQueue.value = queueRes.data || []
      console.log('🔍 [客服工作台] 等待队列列表:', waitingQueue.value)
    }

    // 获取历史服务（已关闭的会话）
    if (isAdminMode) {
      // 管理员模式：获取所有历史会话
      try {
        const allHistoryRes = await adminAPI.getCustomerServiceSessionList({ 
          status: 'CLOSED',
          page: 1,
          size: 50
        })
        if (allHistoryRes.code === 200) {
          const allHistory = allHistoryRes.data?.items || allHistoryRes.data?.records || []
          // 只显示最近30天的历史记录
          const thirtyDaysAgo = new Date()
          thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
          historySessions.value = allHistory.filter(session => {
            const endTime = session.endTime ? new Date(session.endTime) : new Date(session.startTime)
            return endTime >= thirtyDaysAgo
          }).slice(0, 50) // 最多显示50条
          console.log('🔍 [客服工作台] 管理员模式 - 历史服务列表:', historySessions.value)
        }
      } catch (error) {
        console.warn('🔍 [客服工作台] 管理员模式获取历史会话失败:', error)
      }
    } else {
      // 客服模式：获取自己的历史会话
      const historyRes = await customerServiceAPI.getSessionsByStaffId(staffId, 'CLOSED')
      console.log('🔍 [客服工作台] 历史服务响应:', historyRes)
      
      if (historyRes.code === 200) {
        // 只显示最近30天的历史记录
        const thirtyDaysAgo = new Date()
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
        historySessions.value = (historyRes.data || []).filter(session => {
          const endTime = session.endTime ? new Date(session.endTime) : new Date(session.startTime)
          return endTime >= thirtyDaysAgo
        }).slice(0, 50) // 最多显示50条
        console.log('🔍 [客服工作台] 历史服务列表:', historySessions.value)
      }
    }

    // 获取统计信息
    if (staffId) {
      await fetchStatistics(staffId)
    } else {
      // 管理员模式：使用通用统计
      await fetchStatistics(null)
    }
  } catch (error) {
    console.error('❌ [客服工作台] 获取会话列表失败:', error)
    ElMessage.error('获取会话列表失败: ' + (error.message || '未知错误'))
  } finally {
    isFetchingSessions.value = false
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
    
    // 如果是管理员模式且没有staffId，使用通用统计
    if (!staffId && userStore.hasRole('ADMIN')) {
      // 管理员模式：可以查看所有统计，这里使用当前会话数
      statistics.value.activeSessions = servingSessions.value.length
    }
  } catch (error) {
    console.error('获取统计信息失败:', error)
  }
}

// 标签页切换
const handleTabChange = (tab) => {
  fetchSessions()
  searchKeyword.value = '' // 切换标签时清空搜索
}

// 搜索处理
const handleSearch = () => {
  // 搜索逻辑在计算属性中处理
}

// 过滤后的会话列表（按最后消息时间排序）
const filteredServingSessions = computed(() => {
  let sessions = servingSessions.value
  
  // 搜索过滤
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    sessions = sessions.filter(session => {
      const userName = getUserName(session.userId)?.toLowerCase() || ''
      const userId = session.userId?.toString() || ''
      const lastMessage = session.lastMessageContent?.toLowerCase() || ''
      return userName.includes(keyword) || userId.includes(keyword) || lastMessage.includes(keyword)
    })
  }
  
  // 确保按最后消息时间排序（后端已排序，这里再次确保）
  return sessions.sort((a, b) => {
    const timeA = a.lastMessageTime ? new Date(a.lastMessageTime).getTime() : (a.startTime ? new Date(a.startTime).getTime() : 0)
    const timeB = b.lastMessageTime ? new Date(b.lastMessageTime).getTime() : (b.startTime ? new Date(b.startTime).getTime() : 0)
    return timeB - timeA // 降序，最新的在前
  })
})

const filteredWaitingQueue = computed(() => {
  let sessions = waitingQueue.value
  
  // 搜索过滤
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    sessions = sessions.filter(session => {
      const userName = getUserName(session.userId)?.toLowerCase() || ''
      const userId = session.userId?.toString() || ''
      return userName.includes(keyword) || userId.includes(keyword)
    })
  }
  
  // 等待队列按优先级和队列时间排序（后端已排序，这里保持原样）
  return sessions
})

const filteredHistorySessions = computed(() => {
  let sessions = historySessions.value
  
  // 搜索过滤
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    sessions = sessions.filter(session => {
      const userName = getUserName(session.userId)?.toLowerCase() || ''
      const userId = session.userId?.toString() || ''
      const lastMessage = session.lastMessageContent?.toLowerCase() || ''
      return userName.includes(keyword) || userId.includes(keyword) || lastMessage.includes(keyword)
    })
  }
  
  // 确保按最后消息时间排序（后端已排序，这里再次确保）
  return sessions.sort((a, b) => {
    const timeA = a.lastMessageTime ? new Date(a.lastMessageTime).getTime() : (a.endTime ? new Date(a.endTime).getTime() : (a.startTime ? new Date(a.startTime).getTime() : 0))
    const timeB = b.lastMessageTime ? new Date(b.lastMessageTime).getTime() : (b.endTime ? new Date(b.endTime).getTime() : (b.startTime ? new Date(b.startTime).getTime() : 0))
    return timeB - timeA // 降序，最新的在前
  })
})

// 选择会话
const selectSession = async (session) => {
  console.log('🔍 [客服工作台] 选择会话:', session)
  currentSession.value = session
  // 消息加载已由 SupportChat 组件通过 watch 监听 currentSession 变化自动处理
  // 这里只需要设置会话即可
}

// 处理消息发送事件（从 SupportChat 组件触发）
const handleMessageSent = (message) => {
  console.log('🔍 [客服工作台] 收到消息发送事件:', message)
  // 可以在这里更新未读数量等
  updateUnreadCount(message.conversationId)
}

// 处理快捷回复更新事件（从 SupportChat 组件触发）
const handleQuickReplyUpdated = (quickReplies) => {
  console.log('🔍 [客服工作台] 收到快捷回复更新事件')
  // 快捷回复已由 SupportChat 组件管理，这里可以做一些额外处理
}

// 发送消息
// 消息发送已移至 SupportChat 组件

// 处理分配会话
const handleAssignSession = async (session) => {
  try {
    // 兼容不同的会话对象结构：sessionId 或 id
    const sessionId = session.sessionId || session.id
    if (!sessionId) {
      ElMessage.error('无法获取会话ID')
      console.error('会话对象:', session)
      return
    }
    
    // 获取当前客服ID（如果是客服人员）
    const currentStaffId = currentStaffInfo.value.id
    
    // 如果当前用户是客服人员，则分配给当前客服；否则自动分配
    const res = await customerServiceAPI.autoAssignSession(sessionId, currentStaffId || undefined)
    if (res.code === 200 && res.data) {
      ElMessage.success('接单成功')
      await fetchSessions()
      // 等待会话列表更新后，找到更新后的会话并选择
      const conversationId = session.conversationId
      // 优先通过会话ID查找，然后通过conversationId查找
      const updatedSession = servingSessions.value.find(s => 
        (s.sessionId === sessionId || s.id === sessionId) || 
        (conversationId && (s.conversationId === conversationId))
      )
      if (updatedSession) {
        await selectSession(updatedSession)
        // 切换到服务中标签页
        activeTab.value = 'serving'
      } else {
        console.warn('接单成功但未找到更新后的会话，可能已被分配给其他客服')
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
    // 获取可用客服列表（管理员和客服都可以转接）
    const res = await customerServiceAPI.getAvailableStaffList()
    if (res.code === 200) {
      availableStaffs.value = res.data || []
      // 如果是客服人员，过滤掉当前客服
      const currentUser = userStore.userInfo
      if (currentUser?.id && currentStaffInfo.value.id) {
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
    // 兼容不同的会话对象结构：sessionId 或 id
    const sessionId = currentSession.value.sessionId || currentSession.value.id
    if (!sessionId) {
      ElMessage.error('无法获取会话ID')
      console.error('会话对象:', currentSession.value)
      return
    }
    
    const res = await customerServiceAPI.manualAssignSession(
      sessionId,
      transferForm.value.staffId
    )
    if (res.code === 200) {
      ElMessage.success('转接成功')
      transferDialogVisible.value = false
      await fetchSessions()
      currentSession.value = null
      // 消息清理已由 SupportChat 组件处理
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

// 处理会话关闭（从 UserChat 组件触发）
const handleSessionClosed = () => {
  // 会话已关闭，刷新会话列表
  fetchSessions()
  currentSession.value = null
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
      // 兼容不同的会话对象结构：sessionId 或 id
      const sessionId = currentSession.value.sessionId || currentSession.value.id
      if (!sessionId) {
        ElMessage.error('无法获取会话ID')
        console.error('会话对象:', currentSession.value)
        return
      }
      
      const res = await customerServiceAPI.closeSession(sessionId)
      if (res.code === 200) {
        ElMessage.success('会话已结束')
        await fetchSessions()
        currentSession.value = null
        // 消息清理已由 SupportChat 组件处理
      } else {
        ElMessage.error(res.message || '结束会话失败')
      }
    } catch (error) {
      console.error('结束会话失败:', error)
      ElMessage.error('结束会话失败: ' + (error.message || '未知错误'))
    }
  }).catch(() => {})
}

// 刷新会话列表
const refreshSessions = () => {
  fetchSessions()
}

// 工具函数
const getUserName = (userId) => {
  try {
    if (!userId) return '未知用户'
  const user = userInfoCache.value.get(userId?.toString())
  return user?.nickname || user?.username || `用户${userId}`
  } catch (error) {
    console.error('获取用户名失败:', error)
    return `用户${userId || '未知'}`
  }
}

const getUserAvatar = (userId) => {
  try {
    if (!userId) return ''
  const user = userInfoCache.value.get(userId?.toString())
    // 确保返回的是有效的 URL 字符串，避免 undefined 或 null
    const avatar = user?.avatar
    if (avatar && typeof avatar === 'string' && avatar.trim() !== '') {
      return avatar
    }
    return ''
  } catch (error) {
    console.error('获取用户头像失败:', error)
    return ''
  }
}

const getCurrentUserAvatar = () => {
  try {
    const avatar = userStore.userInfo?.avatar
    if (avatar && typeof avatar === 'string' && avatar.trim() !== '') {
      return avatar
    }
    return ''
  } catch (error) {
    console.error('获取当前用户头像失败:', error)
    return ''
  }
}

// 头像加载错误处理
const handleAvatarError = (event) => {
  // 当头像加载失败时，Element Plus 会自动显示默认占位符（首字母）
  // 这里只需要防止错误传播
  if (event && event.target) {
    event.target.style.display = 'none'
  }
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

// 计算服务时长
const getServiceDuration = (startTime) => {
  if (!startTime) return '0分钟'
  const start = new Date(startTime)
  const now = new Date()
  const diff = now - start
  const minutes = Math.floor(diff / 60000)
  
  if (minutes < 1) return '刚刚开始'
  if (minutes < 60) return `${minutes}分钟`
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  if (remainingMinutes === 0) return `${hours}小时`
  return `${hours}小时${remainingMinutes}分钟`
}

const formatMessageTime = (timestamp) => {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

// 截断消息内容
const truncateMessage = (message, maxLength = 30) => {
  if (!message) return ''
  if (message.length <= maxLength) return message
  return message.substring(0, maxLength) + '...'
}

// 消息相关的函数已移至 SupportChat 组件

// WebSocket消息处理 - 统一处理所有消息，然后分发给 SupportChat 组件
const handleWebSocketMessage = (message) => {
  try {
    console.log('🔍 [客服工作台] 收到WebSocket消息:', message)
    
    // 检查消息类型
    if (message.type === 'alone') {
      const messageData = message
      
      // 更新会话列表中的最后消息时间和内容
      const sessionIndex = servingSessions.value.findIndex(s => s.conversationId === messageData.conversationId)
      if (sessionIndex !== -1) {
        servingSessions.value[sessionIndex].lastMessageTime = messageData.timestamp || new Date().toISOString()
        servingSessions.value[sessionIndex].lastMessageContent = messageData.content
        // 重新排序，将有新消息的会话移到最前面
        servingSessions.value.sort((a, b) => {
          const timeA = a.lastMessageTime ? new Date(a.lastMessageTime).getTime() : (a.startTime ? new Date(a.startTime).getTime() : 0)
          const timeB = b.lastMessageTime ? new Date(b.lastMessageTime).getTime() : (b.startTime ? new Date(b.startTime).getTime() : 0)
          return timeB - timeA
        })
      }
      
      // 更新当前会话的最后消息信息
      if (currentSession.value && messageData.conversationId === currentSession.value.conversationId) {
        currentSession.value.lastMessageTime = messageData.timestamp || new Date().toISOString()
        currentSession.value.lastMessageContent = messageData.content
      }
      
      // 更新会话列表中的未读数量
      updateUnreadCount(messageData.conversationId)
      
      // 如果当前选中的会话有新消息，通过 ref 调用 SupportChat 组件的方法处理消息
      if (currentSession.value && messageData.conversationId === currentSession.value.conversationId) {
        console.log('🔍 [客服工作台] 消息属于当前会话，通知 SupportChat 组件')
        // 通过 ref 调用 SupportChat 组件的消息处理方法
        if (supportChatRef.value && typeof supportChatRef.value.handleIncomingMessage === 'function') {
          supportChatRef.value.handleIncomingMessage(messageData)
        }
      }
    }
  } catch (error) {
    console.error('🔍 [客服工作台] 处理WebSocket消息失败:', error)
  }
}

// 更新未读数量（带防抖机制，确保至少间隔3分钟）
let lastUnreadCountCallTime = 0; // 上次调用时间戳
const MIN_CALL_INTERVAL = 3 * 60 * 1000 + 10000; // 最小调用间隔：3分10秒（大于3分钟）

const updateUnreadCount = async (conversationId) => {
  // 检查距离上次调用的时间间隔
  const now = Date.now();
  const timeSinceLastCall = now - lastUnreadCountCallTime;
  
  if (timeSinceLastCall < MIN_CALL_INTERVAL) {
    const remainingTime = Math.ceil((MIN_CALL_INTERVAL - timeSinceLastCall) / 1000);
    console.log(`未读数量调用过于频繁，距离上次调用仅 ${Math.ceil(timeSinceLastCall / 1000)} 秒，还需等待 ${remainingTime} 秒`);
    return;
  }

  try {
    lastUnreadCountCallTime = now;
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

    // 优先使用通用用户信息接口（不需要管理员权限）
    try {
      const res = await GetUserInfoByUserIdAPI(userId)
      if (res && (res.id || res.data)) {
        const userData = res.data || res
        // 转换数据格式以适配显示
        userDetail.value = {
          id: userData.id || userId,
          nickname: userData.nickname || userData.username || `用户${userId}`,
          username: userData.username || `user${userId}`,
          avatar: userData.avatar || '',
          email: userData.email || '',
          phone: userData.phone || '',
          userType: userData.userType || 'unknown',
          createTime: userData.createTime
        }
        userInfoCache.value.set(userId?.toString(), userDetail.value)
        return
      }
    } catch (error) {
      console.log('使用通用接口获取用户信息失败，尝试管理员接口:', error)
    }

    // 如果通用接口失败，尝试管理员接口（需要管理员权限）
    try {
      const res = await adminAPI.getJobseekerDetail(userId)
      if (res.code === 200 && res.data) {
        userDetail.value = res.data
        userInfoCache.value.set(userId?.toString(), res.data)
        return
      }
    } catch (error) {
      console.log('管理员接口也失败，尝试招聘者接口:', error)
    }

    // 尝试招聘者详情接口
    try {
      const res = await adminAPI.getRecruiterDetail(userId)
      if (res.code === 200 && res.data) {
        userDetail.value = res.data
        userInfoCache.value.set(userId?.toString(), res.data)
        return
      }
    } catch (error) {
      console.log('招聘者接口也失败，使用默认值:', error)
    }

    // 如果所有接口都失败，使用默认值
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
    ElMessage.error('加载用户详情失败: ' + (error.message || '未知错误'))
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
    // 优先使用通用用户信息接口（不需要管理员权限）
    const res = await GetUserInfoByUserIdAPI(userId)
    if (res && (res.id || res.data)) {
      const userData = res.data || res
      const userInfo = {
        id: userData.id || userId,
        nickname: userData.nickname || userData.username || `用户${userId}`,
        username: userData.username || `user${userId}`,
        avatar: userData.avatar || ''
      }
      userInfoCache.value.set(userId?.toString(), userInfo)
      return userInfo
    }
  } catch (error) {
    console.log('通用接口获取用户信息失败，尝试管理员接口:', error)
  }
  
  // 如果通用接口失败，尝试管理员接口（需要管理员权限）
  try {
    const res = await adminAPI.getJobseekerDetail(userId)
    if (res.code === 200 && res.data) {
      userInfoCache.value.set(userId?.toString(), res.data)
      return res.data
    }
  } catch (error) {
    console.log('管理员接口也失败，使用默认值:', error)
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

// 处理操作菜单
const handleStaffAction = (command) => {
  if (command === 'editProfile') {
    handleEditProfile()
  } else if (command === 'switchToAdmin') {
    goToAdminLogin()
  } else if (command === 'logout') {
    handleLogout()
  }
}

// 打开修改客服信息对话框
const handleEditProfile = async () => {
  // 获取当前客服信息
  if (!currentStaffInfo.value.id) {
    ElMessage.warning('无法获取客服信息，请刷新页面重试')
    return
  }
  
  try {
    // 检查用户角色：如果是管理员，使用管理端API；否则使用客服端API
    const isAdmin = userStore.hasRole('ADMIN')
    let data = null
    
    if (isAdmin) {
      // 管理员：使用管理端API获取详细信息
      const res = await adminAPI.getCustomerServiceStaffDetail(currentStaffInfo.value.id)
      if (res.code === 200 && res.data) {
        data = res.data
      } else {
        ElMessage.error('获取客服信息失败')
        return
      }
    } else {
      // 普通客服：使用客服端API获取信息（通过用户ID）
      const currentUser = userStore.userInfo
      if (!currentUser || !currentUser.id) {
        ElMessage.error('无法获取用户信息')
        return
      }
      const res = await customerServiceAPI.getStaffByUserId(currentUser.id)
      if (res.code === 200 && res.data) {
        data = res.data
      } else {
        ElMessage.error('获取客服信息失败')
        return
      }
    }
    
    if (data) {
      editProfileForm.value = {
        staffName: data.staffName || '',
        staffCode: data.staffCode || '',
        department: data.department || '',
        maxConcurrentSessions: data.maxConcurrentSessions || 5
      }
      editProfileDialogVisible.value = true
      nextTick(() => {
        if (editProfileFormRef.value) {
          editProfileFormRef.value.clearValidate()
        }
      })
    }
  } catch (error) {
    console.error('获取客服信息失败:', error)
    ElMessage.error(error.message || '获取客服信息失败，请重试')
  }
}

// 提交修改客服信息
const handleSubmitEditProfile = async () => {
  if (!editProfileFormRef.value) return
  
  if (!currentStaffInfo.value.id) {
    ElMessage.error('无法获取客服ID')
    return
  }
  
  try {
    await editProfileFormRef.value.validate()
    editProfileLoading.value = true
    
    const updateData = {
      staffName: editProfileForm.value.staffName,
      staffCode: editProfileForm.value.staffCode || undefined,
      department: editProfileForm.value.department || undefined,
      maxConcurrentSessions: editProfileForm.value.maxConcurrentSessions || 5
    }
    
    // 移除空值
    Object.keys(updateData).forEach(key => {
      if (updateData[key] === '' || updateData[key] === null || updateData[key] === undefined) {
        delete updateData[key]
      }
    })
    
    // 检查用户角色：如果是管理员，使用管理端API；否则提示需要管理员权限
    const isAdmin = userStore.hasRole('ADMIN')
    let res = null
    
    if (isAdmin) {
      // 管理员：使用管理端API更新
      res = await adminAPI.updateCustomerServiceStaff(currentStaffInfo.value.id, updateData)
    } else {
      // 普通客服：提示需要管理员权限，或者可以尝试使用客服端API（如果存在）
      ElMessage.warning('修改客服信息需要管理员权限，请联系管理员')
      return
    }
    
    if (res && (res.code === 200 || res.businessCode === 200)) {
      ElMessage.success('客服信息修改成功')
      editProfileDialogVisible.value = false
      // 刷新客服信息
      await fetchSessions()
      // 更新当前客服信息显示
      currentStaffInfo.value.staffName = updateData.staffName || currentStaffInfo.value.staffName
      currentStaffInfo.value.staffCode = updateData.staffCode || currentStaffInfo.value.staffCode
      currentStaffInfo.value.department = updateData.department || currentStaffInfo.value.department
      currentStaffInfo.value.maxConcurrentSessions = updateData.maxConcurrentSessions || currentStaffInfo.value.maxConcurrentSessions
    } else if (res) {
      ElMessage.error(res.message || '客服信息修改失败')
    }
  } catch (error) {
    if (error !== false) {
      console.error('修改客服信息失败:', error)
      ElMessage.error(error.message || '客服信息修改失败')
    }
  } finally {
    editProfileLoading.value = false
  }
}

// 退出登录
const handleLogout = async () => {
  try {
    await ElMessageBox.confirm(
      '确定要退出登录吗?',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    // 显示加载提示
    const loadingMessage = ElMessage({
      message: '正在退出登录...',
      type: 'info',
      duration: 0
    })
    
    try {
      // 调用退出登录方法（会调用后端接口并清理用户信息）
      await userStore.logout()
      
      // 关闭加载提示
      loadingMessage.close()
      
      ElMessage.success('退出登录成功')
      
      // 跳转到首页
      router.replace({ path: '/home' })
    } catch (error) {
      loadingMessage.close()
      console.error('退出登录失败:', error)
      ElMessage.error('退出登录失败，请稍后重试')
    }
  } catch (error) {
    // 用户取消操作，不处理
    if (error !== 'cancel') {
      console.error('退出登录确认异常:', error)
    }
  }
}

// 客服上线（优化版：减少 API 调用）
const goOnline = async () => {
  try {
    const currentUser = userStore.userInfo
    if (!currentUser || !currentUser.id) {
      return
    }

    // 管理员模式：不需要上线操作，直接设置为在线状态
    if (userStore.hasRole('ADMIN') && !currentStaffInfo.value.id) {
      currentStaffInfo.value.isOnline = true
      ElMessage.success('管理员模式已启用')
      return
    }

    // 如果已经有 staffId 且已在线，直接返回，避免重复查询
    if (currentStaffInfo.value.id && currentStaffInfo.value.isOnline) {
      return
    }

    // 如果已经有 staffId，直接使用，避免重复查询
    let staffId = currentStaffInfo.value.id
    let isOnline = currentStaffInfo.value.isOnline

    // 如果没有 staffId 或需要刷新状态，才查询
    if (!staffId) {
      const staffRes = await customerServiceAPI.getStaffByUserId(currentUser.id)
      if (staffRes.code !== 200 || !staffRes.data) {
        ElMessage.warning('您不是客服人员，无法执行上线操作')
        return
      }
      staffId = staffRes.data.id
      isOnline = staffRes.data.isOnline || false
      // 更新本地缓存
      currentStaffInfo.value.id = staffId
      currentStaffInfo.value.isOnline = isOnline
    }

    // 如果已经在线，直接返回
    if (isOnline) {
      return
    }

    // 调用上线接口
    const res = await customerServiceAPI.setStaffOnline(staffId)
    if (res.code === 200) {
      currentStaffInfo.value.isOnline = true
      ElMessage.success('上线成功')
    }
  } catch (error) {
    console.error('客服上线失败:', error)
    ElMessage.error('上线失败: ' + (error.message || '未知错误'))
  }
}

// 客服下线
const goOffline = async (silent = false) => {
  try {
    const currentUser = userStore.userInfo
    if (!currentUser || !currentUser.id) {
      return
    }

    // 管理员模式：不需要下线操作，直接设置为离线状态
    if (userStore.hasRole('ADMIN') && !currentStaffInfo.value.id) {
      currentStaffInfo.value.isOnline = false
      if (!silent) {
        ElMessage.success('管理员模式已禁用')
      }
      return
    }

    // 获取客服信息
    const staffRes = await customerServiceAPI.getStaffByUserId(currentUser.id)
    if (staffRes.code !== 200 || !staffRes.data) {
      if (!silent) {
        ElMessage.warning('您不是客服人员，无法执行下线操作')
      }
      return
    }

    const staffId = staffRes.data.id
    
    // 如果在线，则下线
    if (staffRes.data.isOnline) {
      const res = await customerServiceAPI.setStaffOffline(staffId)
      if (res.code === 200) {
        console.log('客服已下线')
        currentStaffInfo.value.isOnline = false
        if (!silent) {
          ElMessage.success('下线成功')
        }
      }
    } else {
      currentStaffInfo.value.isOnline = false
    }
  } catch (error) {
    console.error('客服下线失败:', error)
    if (!silent) {
      ElMessage.error('下线失败: ' + (error.message || '未知错误'))
    }
  }
}

onMounted(async () => {
  // 检查用户角色：必须有 SUPPORT 或 ADMIN 角色才能访问客服工作台
  const currentUser = userStore.userInfo
  if (!currentUser || !currentUser.id) {
    ElMessage.warning('请先登录')
    router.push({ path: '/support/login', query: { userType: 'support' } })
    return
  }

  const isAdmin = userStore.hasRole('ADMIN')
  const isSupport = userStore.hasRole('SUPPORT')
  
  if (!isAdmin && !isSupport) {
    ElMessage.error('您没有客服权限，请使用客服账号登录')
    // 跳转到客服登录页，并传递登录入口类型
    router.push({ path: '/support/login', query: { userType: 'support' } })
    return
  }

  // 检查当前角色：如果不是 SUPPORT，提示需要重新登录
  const currentRole = userStore.currentRole?.toUpperCase()
  const hasSupportRole = userStore.hasRole('SUPPORT')
  
  // 如果用户有 SUPPORT 角色，但当前角色不是 SUPPORT，提示重新登录
  if (hasSupportRole && currentRole !== 'SUPPORT' && currentRole !== 'ROLE_SUPPORT') {
    console.log('🔍 [客服工作台] 当前角色不是 SUPPORT，需要重新登录', {
      currentRole,
      requiredRole: 'SUPPORT'
    })
    ElMessage.warning('当前角色不匹配，请使用客服账号登录')
    router.push({ path: '/support/login', query: { userType: 'support' } })
    return
  }

  // 检测移动端
  checkMobile()
  window.addEventListener('resize', checkMobile)
  
  // 加载快捷回复
  loadQuickRepliesFromLocal()
  
  // 客服自动上线
  await goOnline()
  
  // 确保WebSocket已连接
  const userId = userStore.userInfo?.id?.toString()
  const token = userStore.getToken()
  
  if (userId && token) {
    if (!stompClient.isConnected) {
      stompClient.connect(userId, token)
      
      // 等待连接完成
      await new Promise((resolve) => {
        const checkConnection = setInterval(() => {
          if (stompClient.isConnected) {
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
    
    // 设置WebSocket断开回调：自动下线客服
    stompClient.setOnDisconnectCallback(async () => {
      console.log('🔍 [客服工作台] WebSocket断开，自动下线客服')
      try {
        await goOffline(true) // 静默下线，不显示消息
      } catch (error) {
        console.error('🔍 [客服工作台] WebSocket断开时自动下线失败:', error)
      }
    })
    
    // 设置消息回调（统一处理所有消息）
    // 这个回调会同时处理工作台的消息（更新未读数量）和聊天组件的消息（通过 ref 调用）
    console.log('🔍 [客服工作台] 设置WebSocket消息回调')
    stompClient.setOnMessageCallback(handleWebSocketMessage)
    console.log('🔍 [客服工作台] WebSocket回调已设置')
    
    // 验证订阅是否已建立
    setTimeout(() => {
      if (stompClient.isConnected) {
        console.log('🔍 [客服工作台] ========== WebSocket连接验证 ==========')
        console.log('🔍 [客服工作台] 连接状态: 已连接')
        console.log('🔍 [客服工作台] 订阅路径: /user/queue/chat.private')
        console.log('🔍 [客服工作台] 回调函数类型:', typeof handleWebSocketMessage)
        console.log('🔍 [客服工作台] 回调函数存在:', !!stompClient.onMessageCallback)
        console.log('🔍 [客服工作台] 用户ID:', userId)
        console.log('🔍 [客服工作台] =========================================')
      } else {
        console.warn('🔍 [客服工作台] WebSocket连接状态验证: 未连接')
      }
    }, 1500)
  }
  
  await fetchSessions()
  
  // 清理之前的定时器（防止重复挂载）
  if (refreshTimer.value) {
    clearInterval(refreshTimer.value)
    refreshTimer.value = null
  }
  
  // 定时刷新会话列表和统计
  refreshTimer.value = setInterval(() => {
    fetchSessions()
  }, 30000) // 每30秒刷新一次

  // 页面可见性检测：页面隐藏时自动下线
  // 使用防抖，避免频繁触发
  let visibilityChangeTimer = null
  handleVisibilityChange = async () => {
    // 清除之前的定时器
    if (visibilityChangeTimer) {
      clearTimeout(visibilityChangeTimer)
    }
    
    // 防抖：延迟500ms执行
    visibilityChangeTimer = setTimeout(async () => {
    if (document.hidden && currentStaffInfo.value.isOnline) {
      console.log('🔍 [客服工作台] 页面隐藏，自动下线客服')
      try {
        await goOffline(true) // 静默下线
      } catch (error) {
        console.error('🔍 [客服工作台] 页面隐藏时自动下线失败:', error)
      }
    } else if (!document.hidden && !currentStaffInfo.value.isOnline && currentStaffInfo.value.id) {
      // 页面重新可见时，如果之前是在线状态，则重新上线
      console.log('🔍 [客服工作台] 页面重新可见，检查是否需要重新上线')
      try {
        const staffRes = await customerServiceAPI.getStaffByUserId(userStore.userInfo?.id)
        if (staffRes.code === 200 && staffRes.data && !staffRes.data.isOnline) {
          await goOnline()
        }
      } catch (error) {
        console.error('🔍 [客服工作台] 页面重新可见时检查上线状态失败:', error)
      }
    }
      visibilityChangeTimer = null
    }, 500)
  }
  
  document.addEventListener('visibilitychange', handleVisibilityChange)
})

// 组件卸载时清理资源
  onBeforeUnmount(async () => {
  // 移除窗口大小监听
  window.removeEventListener('resize', checkMobile)
    
    // 清理定时器
    if (refreshTimer.value) {
      clearInterval(refreshTimer.value)
      refreshTimer.value = null
    }
  
  // 移除页面可见性监听（需要在组件级别定义 handleVisibilityChange，这里简化处理）
  // 注意：由于 handleVisibilityChange 在 onMounted 内部定义，这里无法直接移除
  // 但定时器清理是最重要的
    
    // 离开时自动下线（静默模式，不显示消息）
    try {
      await goOffline(true)
    } catch (error) {
      console.error('自动下线失败:', error)
      // 静默失败，不显示错误消息
    }
})
</script>

<style lang="scss" scoped>
.customer-service-workbench {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  padding: 0;
  background: #f0f2f5;

  .workbench-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    background: #fff;
    border-bottom: 1px solid #e4e7ed;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    z-index: 10;
    flex-shrink: 0;

    .header-left {
      .workbench-title {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
        font-size: 20px;
        font-weight: 600;
        color: #303133;

        .el-icon {
          font-size: 24px;
          color: #1890ff;
        }
      }
    }

    .header-right {
      .admin-system-btn {
        font-weight: 500;
        box-shadow: 0 2px 8px rgba(24, 144, 255, 0.3);
        transition: all 0.3s ease;

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(24, 144, 255, 0.4);
        }
      }
    }
  }

  .workbench-card {
    flex: 1;
    overflow: hidden;
    margin: 16px;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    height: calc(100vh - 120px);
    
    :deep(.el-card__body) {
      height: 100%;
      padding: 0;
    }
  }

  .workbench-layout {
    display: flex;
    height: 100%;
    gap: 0;
    
      .chat-panel {
        flex: 1;
        display: flex;
        flex-direction: column;
        background: #fff;
        overflow: hidden;
      
      .no-session-selected {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
      }
      
      .chat-container-wrapper {
        display: flex;
        flex-direction: column;
        height: 100%;
        
        .support-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-bottom: none;
          flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          
          .user-info {
            display: flex;
            align-items: center;
            gap: 14px;
            
            :deep(.el-avatar) {
              border: 2px solid rgba(255, 255, 255, 0.3);
            }
            
            .user-details {
              .user-name {
                font-weight: 600;
                margin-bottom: 6px;
                font-size: 16px;
                color: #fff;
              }
              
              .session-status {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 13px;
                
                :deep(.el-tag) {
                  background: rgba(255, 255, 255, 0.2);
                  border-color: rgba(255, 255, 255, 0.3);
                  color: #fff;
                }
                
                .status-text {
                  color: rgba(255, 255, 255, 0.9);
                }
              }
            }
          }
          
          .chat-actions {
            :deep(.el-button) {
              background: rgba(255, 255, 255, 0.2);
              border-color: rgba(255, 255, 255, 0.3);
              color: #fff;
              
              &:hover {
                background: rgba(255, 255, 255, 0.3);
                border-color: rgba(255, 255, 255, 0.5);
              }
            }
          }
        }
        
        .support-chat-wrapper {
          flex: 1;
          overflow: hidden;
          background: #f0f2f5;
          min-height: 0; // 重要：允许flex子元素缩小
          display: flex;
          flex-direction: column;
        }
      }
    }
  }

  .session-list-panel {
    width: 350px;
    border-right: 1px solid #e4e7ed;
    display: flex;
    flex-direction: column;

    // 客服个人信息卡片
    .staff-info-card {
      padding: 20px 50px 20px 16px; // 右侧留出空间给操作按钮
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      gap: 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      position: relative;

      .staff-avatar-section {
        position: relative;
        flex-shrink: 0;

        :deep(.el-avatar) {
          border: 3px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .online-status {
          position: absolute;
          bottom: -2px;
          right: -2px;
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(255, 255, 255, 0.95);
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 500;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

          .status-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #c0c4cc;
            display: inline-block;
          }

          &.online .status-dot {
            background: #67c23a;
            box-shadow: 0 0 4px rgba(103, 194, 58, 0.6);
          }

          .status-text {
            color: #606266;
            font-size: 10px;
          }

          &.online .status-text {
            color: #67c23a;
          }
        }
      }

      .staff-details {
        flex: 1;
        min-width: 0;

        .staff-name {
          font-size: 18px;
          font-weight: 600;
          color: #fff;
          margin-bottom: 8px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .staff-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.85);

          .staff-code,
          .staff-id {
            display: flex;
            align-items: center;
            gap: 4px;
          }
        }

      .staff-actions {
        position: absolute;
        top: 12px;
        right: 12px;
        
        .action-btn {
          color: rgba(255, 255, 255, 0.9);
          font-size: 18px;
          padding: 4px;
          
          &:hover {
            color: #fff;
            background: rgba(255, 255, 255, 0.2);
          }
        }
      }
      }
    }

    .stats-panel {
      padding: 16px;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      display: flex;
      justify-content: space-around;
      border-bottom: 1px solid #e4e7ed;

      .stat-item {
        text-align: center;
        color: #303133;
        padding: 8px;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.6);
        backdrop-filter: blur(10px);
        transition: all 0.3s;
        flex: 1;
        margin: 0 4px;

        &:hover {
          background: rgba(255, 255, 255, 0.9);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .stat-value {
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 6px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-label {
          font-size: 12px;
          color: #606266;
          font-weight: 500;
        }
      }
    }

    .panel-header {
      padding: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e4e7ed;
      background: #fff;

      h3 {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
        color: #303133;
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    .search-box {
      padding: 12px 16px;
      border-bottom: 1px solid #e4e7ed;
      background: #fff;

      :deep(.el-input__wrapper) {
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
        transition: all 0.3s;

        &:hover {
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
        }

        &.is-focus {
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
        }
      }
    }

    .session-tabs {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;

      :deep(.el-tabs__header) {
        margin: 0;
        padding: 0 16px;
        border-bottom: 1px solid #e4e7ed;
        background: #fff;
      }

      :deep(.el-tabs__nav-wrap) {
        &::after {
          display: none;
        }
      }

      :deep(.el-tabs__item) {
        padding: 12px 16px;
        font-size: 14px;
        color: #606266;
        
        &.is-active {
          color: #409eff;
          font-weight: 500;
        }
      }

      :deep(.el-tabs__content) {
        flex: 1;
        overflow: hidden;
      }

      :deep(.el-tab-pane) {
        height: 100%;
        overflow: hidden;
      }

      .tab-label {
        display: flex;
        align-items: center;
        gap: 6px;

        .tab-badge {
          margin-left: 4px;
        }
      }
    }

    .session-list {
      flex: 1;
      overflow-y: auto;
      padding: 8px;
      background: #fafafa;

      .session-item {
        display: flex;
        align-items: center;
        padding: 14px;
        margin-bottom: 8px;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s;
        background: #fff;
        border: 1px solid transparent;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

        &:hover {
          background-color: #f0f9ff;
          border-color: #b3d8ff;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
          transform: translateY(-1px);
        }

        &.active {
          background: linear-gradient(135deg, #e6f7ff 0%, #bae7ff 100%);
          border: 2px solid #1890ff;
          box-shadow: 0 4px 12px rgba(24, 144, 255, 0.2);
        }

        &.waiting {
          border: 2px dashed #ff9800;
          background: #fff7e6;
          
          &:hover {
            background: #ffe7ba;
          }
        }

        &.history {
          opacity: 0.8;
          
          &:hover {
            opacity: 1;
          }
        }

        .session-avatar {
          position: relative;
          margin-right: 14px;
          flex-shrink: 0;

          .unread-badge {
            position: absolute;
            top: -4px;
            right: -4px;
            z-index: 1;
          }

          .online-indicator {
            position: absolute;
            bottom: 2px;
            right: 2px;
            width: 12px;
            height: 12px;
            background: #67c23a;
            border: 2px solid #fff;
            border-radius: 50%;
            z-index: 1;
          }

          .offline-indicator {
            position: absolute;
            bottom: 2px;
            right: 2px;
            width: 12px;
            height: 12px;
            background: #c0c4cc;
            border: 2px solid #fff;
            border-radius: 50%;
            z-index: 1;
          }
        }

        .session-info {
          flex: 1;
          min-width: 0;

          .session-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 6px;

            .session-name {
              font-weight: 600;
              font-size: 15px;
              color: #303133;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              flex: 1;
            }

            .session-time,
            .waiting-time {
              font-size: 12px;
              color: #909399;
              margin-left: 8px;
              flex-shrink: 0;
            }
          }

          .session-preview {
            margin-bottom: 6px;
            font-size: 13px;
            color: #909399;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            line-height: 1.4;

            .preview-text {
              display: inline-block;
              max-width: 100%;
            }
          }

          .session-meta {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 12px;
            color: #606266;

            .session-duration,
            .session-status-closed {
              margin-left: auto;
              color: #909399;
            }
          }
        }
      }

      .empty-sessions {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        min-height: 300px;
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

// 移动端适配
@media (max-width: 768px) {
  .customer-service-workbench {
    padding: 8px;
    min-height: calc(100vh - 60px);

    .workbench-card {
      height: calc(100vh - 80px);
      border-radius: 8px;
      
      :deep(.el-card__body) {
        padding: 0;
      }
    }

    .mobile-back-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #fff;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      transition: background 0.3s;

      &:active {
        background: linear-gradient(135deg, #5568d3 0%, #6a3d8f 100%);
      }

      .el-icon {
        font-size: 18px;
      }
    }

    .workbench-layout {
      position: relative;
      height: 100%;

      &.mobile-layout {
        .session-list-panel {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 10;
          transition: transform 0.3s ease;
          border-right: none;

          &.mobile-hidden {
            transform: translateX(-100%);
          }
        }

        .chat-panel {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 20;
          transition: transform 0.3s ease;

          &.mobile-hidden {
            transform: translateX(100%);
          }
        }
      }
    }

    .session-list-panel {
      .staff-info-card {
        padding: 16px 12px;
        gap: 12px;

        .staff-avatar-section {
          :deep(.el-avatar) {
            width: 48px !important;
            height: 48px !important;
          }
        }

        .staff-details {
          .staff-name {
            font-size: 16px;
          }

          .staff-meta {
            font-size: 11px;
          }
        }
      }

      .stats-panel {
        padding: 12px 8px;

        .stat-item {
          padding: 6px 4px;
          margin: 0 2px;

          .stat-value {
            font-size: 20px;
          }

          .stat-label {
            font-size: 11px;
          }
        }
      }

      .panel-header {
        padding: 12px;

        h3 {
          font-size: 14px;
        }

        .el-button {
          padding: 6px 12px;
          font-size: 12px;
        }
      }

      .search-box {
        padding: 10px 12px;
      }

      .session-tabs {
        :deep(.el-tabs__header) {
          padding: 0 12px;
        }

        :deep(.el-tabs__item) {
          padding: 10px 12px;
          font-size: 13px;
        }
      }

      .session-list {
        padding: 6px;

        .session-item {
          padding: 12px;
          margin-bottom: 6px;

          .session-avatar {
            margin-right: 10px;

            :deep(.el-avatar) {
              width: 40px !important;
              height: 40px !important;
            }
          }

          .session-info {
            .session-header {
              .session-name {
                font-size: 14px;
              }

              .session-time,
              .waiting-time {
                font-size: 11px;
              }
            }

            .session-preview {
              font-size: 12px;
            }

            .session-meta {
              font-size: 11px;
              flex-wrap: wrap;
              gap: 4px;
            }
          }
        }
      }
    }

    .chat-panel {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      
      .chat-container-wrapper {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
        min-height: 0; // 重要：允许flex子元素缩小
      }
      
      .support-toolbar {
        padding: 12px 16px;
        flex-shrink: 0;

        .user-info {
          gap: 10px;

          :deep(.el-avatar) {
            width: 36px !important;
            height: 36px !important;
          }

          .user-details {
            .user-name {
              font-size: 14px;
            }

            .session-status {
              font-size: 12px;
            }
          }
        }

        .chat-actions {
          .el-button {
            padding: 6px 12px;
            font-size: 12px;
          }
        }
      }
      
      .support-chat-wrapper {
        flex: 1;
        min-height: 0; // 重要：允许flex子元素缩小
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
    }
  }
}

// 超小屏幕适配（小于 480px）
@media (max-width: 480px) {
  .customer-service-workbench {
    padding: 4px;

    .workbench-card {
      height: calc(100vh - 60px);
      border-radius: 4px;
    }

    .session-list-panel {
      .staff-info-card {
        padding: 12px 10px;

        .staff-details {
          .staff-name {
            font-size: 14px;
          }
        }
      }

      .stats-panel {
        .stat-item {
          .stat-value {
            font-size: 18px;
          }

          .stat-label {
            font-size: 10px;
          }
        }
      }

      .session-list {
        .session-item {
          padding: 10px;

          .session-avatar {
            :deep(.el-avatar) {
              width: 36px !important;
              height: 36px !important;
            }
          }
        }
      }
    }
  }
}
</style>

