<template>
  <div class="customer-service-sessions">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>客服会话管理</span>
          <div>
            <el-button type="success" @click="handleAutoAssign" :loading="assigning">
              自动分配等待队列
            </el-button>
          </div>
        </div>
      </template>

      <!-- 标签页 -->
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="等待队列" name="waiting">
          <el-table v-loading="loading" :data="waitingQueue" border style="width: 100%">
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="conversationId" label="会话ID" width="200" />
            <el-table-column prop="userId" label="用户ID" width="100" />
            <el-table-column prop="priority" label="优先级" width="100">
              <template #default="{ row }">
                <el-tag :type="getPriorityType(row.priority)">
                  {{ getPriorityText(row.priority) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="queueTime" label="进入队列时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.queueTime) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleManualAssign(row)">
                  手动分配
                </el-button>
                <el-button type="info" link @click="handleView(row)">查看</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="服务中" name="serving">
          <el-table v-loading="loading" :data="servingSessions" border style="width: 100%">
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="conversationId" label="会话ID" width="200" />
            <el-table-column prop="userId" label="用户ID" width="100" />
            <el-table-column prop="staffId" label="客服ID" width="100" />
            <el-table-column prop="startTime" label="开始时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.startTime) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150">
              <template #default="{ row }">
                <el-button type="info" link @click="handleView(row)">查看</el-button>
                <el-button type="warning" link @click="handleClose(row)">关闭</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="已结束" name="closed">
          <el-table v-loading="loading" :data="closedSessions" border style="width: 100%">
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="conversationId" label="会话ID" width="200" />
            <el-table-column prop="userId" label="用户ID" width="100" />
            <el-table-column prop="staffId" label="客服ID" width="100" />
            <el-table-column prop="endTime" label="结束时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.endTime) }}
              </template>
            </el-table-column>
            <el-table-column prop="userSatisfaction" label="满意度" width="100">
              <template #default="{ row }">
                {{ row.userSatisfaction ? `${row.userSatisfaction}/5` : '-' }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="100">
              <template #default="{ row }">
                <el-button type="info" link @click="handleView(row)">查看</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 手动分配对话框 -->
    <el-dialog v-model="assignDialogVisible" title="手动分配会话" width="500px">
      <el-form :model="assignForm" label-width="100px">
        <el-form-item label="选择客服">
          <el-select v-model="assignForm.staffId" placeholder="请选择客服" style="width: 100%">
            <el-option
              v-for="staff in availableStaffs"
              :key="staff.id"
              :label="`${staff.staffName} (${staff.staffCode}) - 当前会话: ${staff.currentSessions}/${staff.maxConcurrentSessions}`"
              :value="staff.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="assignDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAssign" :loading="assigning">确定</el-button>
      </template>
    </el-dialog>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="会话详情" width="700px">
      <el-descriptions v-if="currentDetail" :column="2" border>
        <el-descriptions-item label="会话ID">{{ currentDetail.conversationId }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ currentDetail.userId }}</el-descriptions-item>
        <el-descriptions-item label="客服ID">{{ currentDetail.staffId || '-' }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentDetail.sessionStatus)">
            {{ getStatusText(currentDetail.sessionStatus) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="优先级">
          <el-tag :type="getPriorityType(currentDetail.priority)">
            {{ getPriorityText(currentDetail.priority) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="进入队列时间">{{ formatDateTime(currentDetail.queueTime) }}</el-descriptions-item>
        <el-descriptions-item label="分配时间">{{ formatDateTime(currentDetail.assignTime) || '-' }}</el-descriptions-item>
        <el-descriptions-item label="开始时间">{{ formatDateTime(currentDetail.startTime) || '-' }}</el-descriptions-item>
        <el-descriptions-item label="结束时间">{{ formatDateTime(currentDetail.endTime) || '-' }}</el-descriptions-item>
        <el-descriptions-item label="首次响应时间">{{ formatDateTime(currentDetail.firstResponseTime) || '-' }}</el-descriptions-item>
        <el-descriptions-item label="满意度">
          {{ currentDetail.userSatisfaction ? `${currentDetail.userSatisfaction}/5` : '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="用户反馈" :span="2">
          {{ currentDetail.userFeedback || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="客服备注" :span="2">
          {{ currentDetail.notes || '-' }}
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { customerServiceAPI } from '@/apis/customerService'
import { ElMessage, ElMessageBox } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const loading = ref(false)
const assigning = ref(false)
const activeTab = ref('waiting')
const waitingQueue = ref([])
const servingSessions = ref([])
const closedSessions = ref([])
const availableStaffs = ref([])

// 分配对话框
const assignDialogVisible = ref(false)
const currentAssignSession = ref(null)
const assignForm = ref({
  staffId: null
})

// 详情对话框
const detailDialogVisible = ref(false)
const currentDetail = ref(null)

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

// 获取会话列表
const fetchSessionList = async (status) => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      status
    }
    const res = await adminAPI.getCustomerServiceSessionList(params)
    if (res.code === 200) {
      const records = res.data?.items || res.data?.records || []
      if (status === 'WAITING') {
        waitingQueue.value = records
      } else if (status === 'SERVING') {
        servingSessions.value = records
      } else if (status === 'CLOSED') {
        closedSessions.value = records
      }
      pagination.value.total = res.data?.total || 0
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取会话列表失败' })
  } finally {
    loading.value = false
  }
}

// 获取等待队列
const fetchWaitingQueue = async () => {
  await fetchSessionList('WAITING')
}

// 获取服务中的会话
const fetchServingSessions = async () => {
  await fetchSessionList('SERVING')
}

// 获取已结束的会话
const fetchClosedSessions = async () => {
  await fetchSessionList('CLOSED')
}

// 获取可用客服列表
const fetchAvailableStaffs = async () => {
  try {
    const res = await adminAPI.getCustomerServiceStaffList({ status: 'ACTIVE', size: 100 })
    if (res.code === 200) {
      availableStaffs.value = res.data?.items || res.data?.records || []
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取客服列表失败' })
  }
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  return new Date(dateTime).toLocaleString('zh-CN')
}

// 获取状态类型
const getStatusType = (status) => {
  const map = {
    'WAITING': 'info',
    'SERVING': 'success',
    'TRANSFERRED': 'warning',
    'CLOSED': '',
    'CANCELLED': 'danger'
  }
  return map[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const map = {
    'WAITING': '等待中',
    'SERVING': '服务中',
    'TRANSFERRED': '已转接',
    'CLOSED': '已结束',
    'CANCELLED': '已取消'
  }
  return map[status] || status
}

// 获取优先级类型
const getPriorityType = (priority) => {
  const map = {
    'URGENT': 'danger',
    'HIGH': 'warning',
    'NORMAL': 'info',
    'LOW': ''
  }
  return map[priority] || 'info'
}

// 获取优先级文本
const getPriorityText = (priority) => {
  const map = {
    'URGENT': '紧急',
    'HIGH': '高',
    'NORMAL': '普通',
    'LOW': '低'
  }
  return map[priority] || priority
}

// 标签页切换
const handleTabChange = (tab) => {
  if (tab === 'waiting') {
    fetchWaitingQueue()
  } else if (tab === 'serving') {
    fetchServingSessions()
  } else if (tab === 'closed') {
    fetchClosedSessions()
  }
}

// 自动分配等待队列中的所有会话
const handleAutoAssign = async () => {
  if (waitingQueue.value.length === 0) {
    ElMessage.info('等待队列为空，无需分配')
    return
  }

  try {
    assigning.value = true
    ElMessageBox.confirm(
      `确定要自动分配 ${waitingQueue.value.length} 个等待中的会话吗？`,
      '自动分配',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    ).then(async () => {
      let successCount = 0
      let failCount = 0
      const errors = []

      // 遍历等待队列，逐个自动分配
      for (const session of waitingQueue.value) {
        try {
          // 兼容不同的字段名：sessionId 或 id
          const sessionId = session.sessionId || session.id
          if (!sessionId) {
            console.error('无法获取会话ID:', session)
            failCount++
            errors.push(`会话ID无效: ${JSON.stringify(session)}`)
            continue
          }

          // 调用自动分配API（不指定staffId，让系统自动选择）
          await customerServiceAPI.autoAssignSession(sessionId)
          successCount++
        } catch (error) {
          failCount++
          const sessionId = session.sessionId || session.id
          errors.push(`会话 ${sessionId}: ${error.message || '分配失败'}`)
          console.error(`自动分配会话失败:`, session, error)
        }
      }

      // 显示分配结果
      if (successCount > 0) {
        showSuccess(`成功分配 ${successCount} 个会话`)
      }
      if (failCount > 0) {
        ElMessage.warning(`有 ${failCount} 个会话分配失败`)
        console.error('分配失败的会话:', errors)
      }

      // 刷新等待队列和服务中会话列表
      await fetchWaitingQueue()
      await fetchServingSessions()
    }).catch(() => {
      // 用户取消操作
    })
  } catch (error) {
    handleApiError(error, { defaultMessage: '自动分配失败' })
  } finally {
    assigning.value = false
  }
}

// 手动分配
const handleManualAssign = async (row) => {
  currentAssignSession.value = row
  await fetchAvailableStaffs()
  assignForm.value.staffId = null
  assignDialogVisible.value = true
}

// 提交分配
const submitAssign = async () => {
  if (!assignForm.value.staffId) {
    ElMessage.warning('请选择客服')
    return
  }

  // 兼容不同的字段名：sessionId 或 id
  const sessionId = currentAssignSession.value?.sessionId || currentAssignSession.value?.id
  if (!sessionId) {
    ElMessage.error('无法获取会话ID')
    console.error('会话对象:', currentAssignSession.value)
    return
  }

  try {
    assigning.value = true
    await adminAPI.assignCustomerServiceSession(
      sessionId,
      assignForm.value.staffId
    )
    showSuccess('分配成功')
      assignDialogVisible.value = false
      fetchWaitingQueue()
  } catch (error) {
    handleApiError(error, { defaultMessage: '分配失败' })
  } finally {
    assigning.value = false
  }
}

// 查看详情
const handleView = async (row) => {
  // 兼容不同的字段名：sessionId 或 id
  const sessionId = row.sessionId || row.id
  if (!sessionId) {
    ElMessage.error('无法获取会话ID')
    console.error('会话对象:', row)
    return
  }
  
  try {
    const res = await adminAPI.getCustomerServiceSessionDetail(sessionId)
    if (res.code === 200) {
      currentDetail.value = res.data
  detailDialogVisible.value = true
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取详情失败' })
  }
}

// 关闭会话
const handleClose = (row) => {
  // 兼容不同的字段名：sessionId 或 id
  const sessionId = row.sessionId || row.id
  if (!sessionId) {
    ElMessage.error('无法获取会话ID')
    console.error('会话对象:', row)
    return
  }
  
  ElMessageBox.prompt('请输入关闭备注（可选）', '关闭会话', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    inputType: 'textarea',
    inputPlaceholder: '请输入关闭原因'
  }).then(async ({ value }) => {
    try {
      await adminAPI.closeCustomerServiceSession(sessionId, value || '')
      showSuccess('关闭成功')
        fetchServingSessions()
    } catch (error) {
      handleApiError(error, { defaultMessage: '关闭失败' })
    }
  }).catch(() => {})
}

onMounted(() => {
  fetchWaitingQueue()
  fetchAvailableStaffs()
})
</script>

<style lang="scss" scoped>
.customer-service-sessions {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>

