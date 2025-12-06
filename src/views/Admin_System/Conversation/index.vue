<template>
  <div class="conversation-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>会话管理</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleRefresh">刷新</el-button>
          </div>
        </div>
      </template>
      
      <!-- 统计信息卡片 -->
      <div class="statistics-cards" v-if="statistics">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-item">
                <div class="stat-label">总会话数</div>
                <div class="stat-value">{{ statistics.totalConversations || 0 }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card success">
              <div class="stat-item">
                <div class="stat-label">活跃会话数</div>
                <div class="stat-value">{{ statistics.activeConversations || 0 }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-item">
                <div class="stat-label">普通会话</div>
                <div class="stat-value">{{ statistics.generalCount || 0 }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-item">
                <div class="stat-label">申请会话</div>
                <div class="stat-value">{{ statistics.applicationCount || 0 }}</div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="用户1ID">
          <el-input 
            v-model="searchForm.user1Id" 
            placeholder="请输入用户1ID" 
            clearable 
            style="width: 150px"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="用户2ID">
          <el-input 
            v-model="searchForm.user2Id" 
            placeholder="请输入用户2ID" 
            clearable 
            style="width: 150px"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="会话类型">
          <el-select 
            v-model="searchForm.conversationType" 
            placeholder="全部" 
            clearable 
            style="width: 150px"
          >
            <el-option label="普通会话" value="GENERAL" />
            <el-option label="申请会话" value="APPLICATION" />
            <el-option label="客服会话" value="CUSTOMER_SERVICE" />
            <el-option label="AI客服会话" value="AI_CUSTOMER_SERVICE" />
          </el-select>
        </el-form-item>
        <el-form-item label="会话状态">
          <el-select v-model="searchForm.status" placeholder="全部" clearable style="width: 120px">
            <el-option label="活跃" value="active" />
            <el-option label="已归档" value="archived" />
            <el-option label="已屏蔽" value="blocked" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="dateRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 380px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 数据表格 -->
      <el-table 
        :data="tableData" 
        v-loading="loading" 
        stripe
        border
        style="width: 100%"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="conversationId" label="会话ID" width="200" show-overflow-tooltip />
        <el-table-column prop="user1Id" label="用户1ID" width="120" />
        <el-table-column prop="user2Id" label="用户2ID" width="120" />
        <el-table-column prop="conversationType" label="会话类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getConversationTypeTag(row.conversationType)">
              {{ getConversationTypeLabel(row.conversationType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTag(row.status)">
              {{ getStatusLabel(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="unreadCountUser1" label="用户1未读数" width="110" />
        <el-table-column prop="unreadCountUser2" label="用户2未读数" width="110" />
        <el-table-column prop="lastMessageContent" label="最后消息" min-width="200" show-overflow-tooltip />
        <el-table-column prop="lastMessageTime" label="最后消息时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.lastMessageTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleViewDetail(row)">查看详情</el-button>
            <el-button type="primary" link @click="handleViewMessages(row)">查看消息</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          :current-page="pagination.page"
          :page-size="pagination.size"
          :page-sizes="[10, 20, 50, 100]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog
      v-model="detailVisible"
      title="会话详情"
      width="800px"
    >
      <el-descriptions :column="2" border v-if="currentConversation">
        <el-descriptions-item label="会话ID">{{ currentConversation.conversationId }}</el-descriptions-item>
        <el-descriptions-item label="会话类型">
          <el-tag :type="getConversationTypeTag(currentConversation.conversationType)">
            {{ getConversationTypeLabel(currentConversation.conversationType) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="用户1ID">{{ currentConversation.user1Id }}</el-descriptions-item>
        <el-descriptions-item label="用户2ID">{{ currentConversation.user2Id }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusTag(currentConversation.status)">
            {{ getStatusLabel(currentConversation.status) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="用户1未读数">{{ currentConversation.unreadCountUser1 || 0 }}</el-descriptions-item>
        <el-descriptions-item label="用户2未读数">{{ currentConversation.unreadCountUser2 || 0 }}</el-descriptions-item>
        <el-descriptions-item label="最后消息ID">{{ currentConversation.lastMessageId || '-' }}</el-descriptions-item>
        <el-descriptions-item label="最后消息内容" :span="2">
          {{ currentConversation.lastMessageContent || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="最后消息时间">
          {{ formatDateTime(currentConversation.lastMessageTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          {{ formatDateTime(currentConversation.createTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="更新时间">
          {{ formatDateTime(currentConversation.updateTime) }}
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { adminAPI } from '@/apis/admin'

const router = useRouter()

// 数据
const loading = ref(false)
const tableData = ref([])
const statistics = ref(null)
const detailVisible = ref(false)
const currentConversation = ref(null)
const dateRange = ref(null)

// 搜索表单
const searchForm = reactive({
  user1Id: '',
  user2Id: '',
  conversationType: '',
  status: ''
})

// 分页
const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 获取会话类型标签
const getConversationTypeTag = (type) => {
  const tagMap = {
    'GENERAL': '',
    'APPLICATION': 'success',
    'CUSTOMER_SERVICE': 'warning',
    'AI_CUSTOMER_SERVICE': 'info'
  }
  return tagMap[type] || ''
}

// 获取会话类型标签文本
const getConversationTypeLabel = (type) => {
  const labelMap = {
    'GENERAL': '普通会话',
    'APPLICATION': '申请会话',
    'CUSTOMER_SERVICE': '客服会话',
    'AI_CUSTOMER_SERVICE': 'AI客服会话'
  }
  return labelMap[type] || type
}

// 获取状态标签
const getStatusTag = (status) => {
  const tagMap = {
    'active': 'success',
    'archived': 'info',
    'blocked': 'danger'
  }
  return tagMap[status] || ''
}

// 获取状态标签文本
const getStatusLabel = (status) => {
  const labelMap = {
    'active': '活跃',
    'archived': '已归档',
    'blocked': '已屏蔽'
  }
  return labelMap[status] || status
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  const date = new Date(dateTime)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

// 获取统计信息
const fetchStatistics = async () => {
  try {
    const params = {}
    if (dateRange.value && dateRange.value.length === 2) {
      params.startTime = dateRange.value[0]
      params.endTime = dateRange.value[1]
    }
    const res = await adminAPI.getConversationStatistics(params)
    if (res.code === 200) {
      statistics.value = res.data
    }
  } catch (error) {
    console.error('获取统计信息失败:', error)
  }
}

// 获取会话列表
const fetchConversations = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      size: pagination.size
    }
    
    if (searchForm.user1Id) {
      params.user1Id = searchForm.user1Id
    }
    if (searchForm.user2Id) {
      params.user2Id = searchForm.user2Id
    }
    if (searchForm.conversationType) {
      params.conversationType = searchForm.conversationType
    }
    if (searchForm.status) {
      params.status = searchForm.status
    }
    if (dateRange.value && dateRange.value.length === 2) {
      params.startTime = dateRange.value[0]
      params.endTime = dateRange.value[1]
    }
    
    const res = await adminAPI.getConversations(params)
    console.log('会话列表响应:', res)
    if (res.code === 200) {
      tableData.value = res.data?.items || res.data?.records || []
      pagination.total = res.data?.total || 0
      console.log('会话列表数据:', tableData.value, '总数:', pagination.total)
    } else {
      ElMessage.error(res.message || '查询失败')
    }
  } catch (error) {
    console.error('获取会话列表失败:', error)
    ElMessage.error('查询失败: ' + (error.message || '未知错误'))
  } finally {
    loading.value = false
  }
}

// 查看详情
const handleViewDetail = async (row) => {
  try {
    const res = await adminAPI.getConversationDetail(row.conversationId)
    if (res.code === 200) {
      currentConversation.value = res.data
      detailVisible.value = true
    } else {
      ElMessage.error(res.message || '获取详情失败')
    }
  } catch (error) {
    console.error('获取详情失败:', error)
    ElMessage.error('获取详情失败')
  }
}

// 查看消息
const handleViewMessages = (row) => {
  router.push({
    name: 'admin_chat_messages',
    query: {
      conversationId: row.conversationId
    }
  })
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  fetchConversations()
  fetchStatistics()
}

// 重置
const handleReset = () => {
  searchForm.user1Id = ''
  searchForm.user2Id = ''
  searchForm.conversationType = ''
  searchForm.status = ''
  dateRange.value = null
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchConversations()
  fetchStatistics()
}

// 分页变化
const handlePageChange = (page) => {
  pagination.page = page
  fetchConversations()
}

const handleSizeChange = (size) => {
  pagination.size = size
  pagination.page = 1
  fetchConversations()
}

// 初始化
onMounted(() => {
  fetchConversations()
  fetchStatistics()
})
</script>

<style scoped lang="scss">
.conversation-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .statistics-cards {
    margin-bottom: 20px;
    
    .stat-card {
      .stat-item {
        text-align: center;
        
        .stat-label {
          font-size: 14px;
          color: #666;
          margin-bottom: 8px;
        }
        
        .stat-value {
          font-size: 24px;
          font-weight: bold;
          color: #333;
        }
      }
      
      &.success .stat-value {
        color: #67c23a;
      }
    }
  }

  .search-form {
    margin-bottom: 20px;
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>

