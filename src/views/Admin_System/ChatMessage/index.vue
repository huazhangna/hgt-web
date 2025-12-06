<template>
  <div class="chat-message-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>聊天消息管理</span>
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
                <div class="stat-label">总消息数</div>
                <div class="stat-value">{{ statistics.totalMessages || 0 }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card success">
              <div class="stat-item">
                <div class="stat-label">已读消息</div>
                <div class="stat-value">{{ statistics.readMessages || 0 }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card warning">
              <div class="stat-item">
                <div class="stat-label">未读消息</div>
                <div class="stat-value">{{ statistics.unreadMessages || 0 }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-item">
                <div class="stat-label">文本消息</div>
                <div class="stat-value">{{ statistics.textCount || 0 }}</div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="会话ID">
          <el-input 
            v-model="searchForm.conversationId" 
            placeholder="请输入会话ID" 
            clearable 
            style="width: 200px"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="发送者ID">
          <el-input 
            v-model="searchForm.sendId" 
            placeholder="请输入发送者ID" 
            clearable 
            style="width: 150px"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="接收者ID">
          <el-input 
            v-model="searchForm.recvId" 
            placeholder="请输入接收者ID" 
            clearable 
            style="width: 150px"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="消息类型">
          <el-select 
            v-model="searchForm.contentType" 
            placeholder="全部" 
            clearable 
            style="width: 120px"
          >
            <el-option label="文本" value="text" />
            <el-option label="图片" value="image" />
            <el-option label="文件" value="file" />
            <el-option label="系统" value="system" />
          </el-select>
        </el-form-item>
        <el-form-item label="已读状态">
          <el-select v-model="searchForm.isRead" placeholder="全部" clearable style="width: 120px">
            <el-option label="已读" :value="true" />
            <el-option label="未读" :value="false" />
          </el-select>
        </el-form-item>
        <el-form-item label="关键词">
          <el-input 
            v-model="searchForm.keyword" 
            placeholder="搜索消息内容" 
            clearable 
            style="width: 200px"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="发送时间">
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
        <el-table-column prop="sendId" label="发送者ID" width="120" />
        <el-table-column prop="recvId" label="接收者ID" width="120" />
        <el-table-column prop="contentType" label="消息类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getContentTypeTag(row.contentType)">
              {{ getContentTypeLabel(row.contentType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="消息内容" min-width="200" show-overflow-tooltip />
        <el-table-column prop="isRead" label="已读状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isRead ? 'success' : 'warning'">
              {{ row.isRead ? '已读' : '未读' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="messageStatus" label="消息状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getMessageStatusTag(row.messageStatus)">
              {{ getMessageStatusLabel(row.messageStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="timestamp" label="发送时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.timestamp) }}
          </template>
        </el-table-column>
        <el-table-column prop="readTime" label="阅读时间" width="180">
          <template #default="{ row }">
            {{ row.readTime || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleViewDetail(row)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          :current-page="pagination.page"
          :page-size="pagination.size"
          :page-sizes="[20, 50, 100, 200]"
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
      title="消息详情"
      width="800px"
    >
      <el-descriptions :column="2" border v-if="currentMessage">
        <el-descriptions-item label="消息ID">{{ currentMessage.id }}</el-descriptions-item>
        <el-descriptions-item label="会话ID">{{ currentMessage.conversationId }}</el-descriptions-item>
        <el-descriptions-item label="发送者ID">{{ currentMessage.sendId }}</el-descriptions-item>
        <el-descriptions-item label="接收者ID">{{ currentMessage.recvId }}</el-descriptions-item>
        <el-descriptions-item label="消息类型">
          <el-tag :type="getContentTypeTag(currentMessage.contentType)">
            {{ getContentTypeLabel(currentMessage.contentType) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="消息状态">
          <el-tag :type="getMessageStatusTag(currentMessage.messageStatus)">
            {{ getMessageStatusLabel(currentMessage.messageStatus) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="已读状态">
          <el-tag :type="currentMessage.isRead ? 'success' : 'warning'">
            {{ currentMessage.isRead ? '已读' : '未读' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="是否系统消息">
          <el-tag :type="currentMessage.isSystemMessage ? 'info' : ''">
            {{ currentMessage.isSystemMessage ? '是' : '否' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="消息内容" :span="2">
          <div style="max-height: 200px; overflow-y: auto; word-break: break-all;">
            {{ currentMessage.content }}
          </div>
        </el-descriptions-item>
        <el-descriptions-item label="发送时间">
          {{ formatDateTime(currentMessage.timestamp) }}
        </el-descriptions-item>
        <el-descriptions-item label="阅读时间">
          {{ currentMessage.readTime || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="回复消息ID">
          {{ currentMessage.replyToId || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="关联申请ID">
          {{ currentMessage.applicationId || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="优先级">
          {{ currentMessage.priority || '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="群组ID">
          {{ currentMessage.groupId || '-' }}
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
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { adminAPI } from '@/apis/admin'

const route = useRoute()

// 数据
const loading = ref(false)
const tableData = ref([])
const statistics = ref(null)
const detailVisible = ref(false)
const currentMessage = ref(null)
const dateRange = ref(null)

// 搜索表单
const searchForm = reactive({
  conversationId: route.query.conversationId || '',
  sendId: '',
  recvId: '',
  contentType: '',
  isRead: null,
  keyword: ''
})

// 分页
const pagination = reactive({
  page: 1,
  size: 20,
  total: 0
})

// 获取消息类型标签
const getContentTypeTag = (type) => {
  const tagMap = {
    'text': '',
    'image': 'success',
    'file': 'warning',
    'system': 'info'
  }
  return tagMap[type] || ''
}

// 获取消息类型标签文本
const getContentTypeLabel = (type) => {
  const labelMap = {
    'text': '文本',
    'image': '图片',
    'file': '文件',
    'system': '系统'
  }
  return labelMap[type] || type
}

// 获取消息状态标签
const getMessageStatusTag = (status) => {
  const tagMap = {
    'sent': 'success',
    'delivered': 'info',
    'read': '',
    'failed': 'danger'
  }
  return tagMap[status] || ''
}

// 获取消息状态标签文本
const getMessageStatusLabel = (status) => {
  const labelMap = {
    'sent': '已发送',
    'delivered': '已送达',
    'read': '已读',
    'failed': '失败'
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
    const res = await adminAPI.getMessageStatistics(params)
    if (res.code === 200) {
      statistics.value = res.data
    }
  } catch (error) {
    console.error('获取统计信息失败:', error)
  }
}

// 获取消息列表
const fetchMessages = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      size: pagination.size
    }
    
    if (searchForm.conversationId) {
      params.conversationId = searchForm.conversationId
    }
    if (searchForm.sendId) {
      params.sendId = searchForm.sendId
    }
    if (searchForm.recvId) {
      params.recvId = searchForm.recvId
    }
    if (searchForm.contentType) {
      params.contentType = searchForm.contentType
    }
    if (searchForm.isRead !== null && searchForm.isRead !== undefined) {
      params.isRead = searchForm.isRead
    }
    if (searchForm.keyword) {
      params.keyword = searchForm.keyword
    }
    if (dateRange.value && dateRange.value.length === 2) {
      params.startTime = dateRange.value[0]
      params.endTime = dateRange.value[1]
    }
    
    const res = await adminAPI.getChatMessages(params)
    console.log('消息列表响应:', res)
    if (res.code === 200) {
      tableData.value = res.data?.items || res.data?.records || []
      pagination.total = res.data?.total || 0
      console.log('消息列表数据:', tableData.value, '总数:', pagination.total)
    } else {
      ElMessage.error(res.message || '查询失败')
    }
  } catch (error) {
    console.error('获取消息列表失败:', error)
    ElMessage.error('查询失败: ' + (error.message || '未知错误'))
  } finally {
    loading.value = false
  }
}

// 查看详情
const handleViewDetail = async (row) => {
  try {
    const res = await adminAPI.getMessageDetail(row.id)
    if (res.code === 200) {
      currentMessage.value = res.data
      detailVisible.value = true
    } else {
      ElMessage.error(res.message || '获取详情失败')
    }
  } catch (error) {
    console.error('获取详情失败:', error)
    ElMessage.error('获取详情失败')
  }
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  fetchMessages()
  fetchStatistics()
}

// 重置
const handleReset = () => {
  searchForm.conversationId = route.query.conversationId || ''
  searchForm.sendId = ''
  searchForm.recvId = ''
  searchForm.contentType = ''
  searchForm.isRead = null
  searchForm.keyword = ''
  dateRange.value = null
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchMessages()
  fetchStatistics()
}

// 分页变化
const handlePageChange = (page) => {
  pagination.page = page
  fetchMessages()
}

const handleSizeChange = (size) => {
  pagination.size = size
  pagination.page = 1
  fetchMessages()
}

// 初始化
onMounted(() => {
  fetchMessages()
  fetchStatistics()
})
</script>

<style scoped lang="scss">
.chat-message-management {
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
      
      &.warning .stat-value {
        color: #e6a23c;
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

