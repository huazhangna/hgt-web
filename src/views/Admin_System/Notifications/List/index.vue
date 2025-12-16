<template>
  <div class="admin-notifications-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>通知历史记录</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="标题/内容" clearable />
        </el-form-item>
        <el-form-item label="通知类型">
          <el-select v-model="searchForm.type" placeholder="请选择" clearable>
            <el-option label="系统通知" value="SYSTEM" />
            <el-option label="公告通知" value="ANNOUNCEMENT" />
            <el-option label="提醒通知" value="REMINDER" />
            <el-option label="消息" value="MESSAGE" />
          </el-select>
        </el-form-item>
        <el-form-item label="用户ID">
          <el-input 
            v-model.number="searchForm.userId" 
            placeholder="用户ID" 
            clearable 
            type="number"
            @clear="searchForm.userId = null"
          />
        </el-form-item>
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 数据表格 -->
      <el-table v-loading="loading" :data="tableData" border style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="notifyId" label="通知ID" width="100" />
        <el-table-column prop="type" label="类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeTag(row.type)">
              {{ getTypeText(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="content" label="内容" min-width="250" show-overflow-tooltip>
          <template #default="{ row }">
            <div class="content-cell">{{ row.content || '-' }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="userId" label="用户ID" width="100" />
        <el-table-column prop="userName" label="用户名" width="120" show-overflow-tooltip />
        <el-table-column prop="isRead" label="已读状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isRead ? 'success' : 'info'">
              {{ row.isRead ? '已读' : '未读' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="priority" label="优先级" width="100">
          <template #default="{ row }">
            <el-tag :type="getPriorityTag(row.priority)">
              {{ getPriorityText(row.priority) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog v-model="viewDialogVisible" title="通知详情" width="800px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="通知ID">{{ currentRow.notifyId }}</el-descriptions-item>
        <el-descriptions-item label="类型">
          <el-tag :type="getTypeTag(currentRow.type)">
            {{ getTypeText(currentRow.type) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="优先级">
          <el-tag :type="getPriorityTag(currentRow.priority)">
            {{ getPriorityText(currentRow.priority) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="已读状态">
          <el-tag :type="currentRow.isRead ? 'success' : 'info'">
            {{ currentRow.isRead ? '已读' : '未读' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="标题" :span="2">{{ currentRow.title || '-' }}</el-descriptions-item>
        <el-descriptions-item label="内容" :span="2">
          <div class="content-preview">{{ currentRow.content || '-' }}</div>
        </el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ currentRow.userId || '-' }}</el-descriptions-item>
        <el-descriptions-item label="用户名">{{ currentRow.userName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="发送者ID">{{ currentRow.senderId || '系统' }}</el-descriptions-item>
        <el-descriptions-item label="阅读时间">
          {{ currentRow.readTime ? formatDate(currentRow.readTime) : '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="跳转链接" :span="2">
          <el-link v-if="currentRow.link" :href="currentRow.link" target="_blank" type="primary">
            {{ currentRow.link }}
          </el-link>
          <span v-else>-</span>
        </el-descriptions-item>
        <el-descriptions-item label="跳转类型">
          {{ getLinkTypeText(currentRow.linkType) }}
        </el-descriptions-item>
        <el-descriptions-item label="过期时间">
          {{ currentRow.expireTime ? formatDate(currentRow.expireTime) : '永不过期' }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ formatDate(currentRow.createTime) }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { handleApiError } from '@/utils/errorHandler'
import { formatDate } from '@/utils/export'

const loading = ref(false)
const tableData = ref([])
const dateRange = ref([])
const searchForm = reactive({
  keyword: '',
  type: '',
  userId: null,
  startTime: '',
  endTime: ''
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const viewDialogVisible = ref(false)
const currentRow = ref(null)

// 监听日期范围变化
watch(dateRange, (val) => {
  if (val && val.length === 2) {
    searchForm.startTime = val[0]
    searchForm.endTime = val[1]
  } else {
    searchForm.startTime = ''
    searchForm.endTime = ''
  }
}, { immediate: true })

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      ...searchForm
    }
    // 移除空值并转换类型
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      } else if (key === 'userId' && params[key]) {
        // 确保 userId 是数字类型
        params[key] = Number(params[key])
        if (isNaN(params[key])) {
          delete params[key]
        }
      }
    })
    const res = await adminAPI.getNotificationHistory(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || []
      pagination.value.total = res.data?.total || 0
    } else {
      handleApiError(new Error(res.message || '获取数据失败'))
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取数据失败' })
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchList()
}

// 重置
const handleReset = () => {
  Object.assign(searchForm, {
    keyword: '',
    type: '',
    userId: null,
    startTime: '',
    endTime: ''
  })
  dateRange.value = []
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchList()
}

// 查看详情
const handleView = (row) => {
  currentRow.value = row
  viewDialogVisible.value = true
}

// 统计
const handleStatistics = (row) => {
  ElMessage.info('统计功能开发中')
}

// 类型标签
const getTypeTag = (type) => {
  const map = {
    'SYSTEM': 'info',
    'ANNOUNCEMENT': 'warning',
    'REMINDER': 'primary',
    'MESSAGE': 'success'
  }
  return map[type] || 'info'
}

// 类型文本
const getTypeText = (type) => {
  const map = {
    'SYSTEM': '系统通知',
    'ANNOUNCEMENT': '公告通知',
    'REMINDER': '提醒通知',
    'MESSAGE': '消息'
  }
  return map[type] || type
}

// 优先级标签
const getPriorityTag = (priority) => {
  const map = {
    0: 'info',
    1: 'warning',
    2: 'danger'
  }
  return map[priority] || 'info'
}

// 优先级文本
const getPriorityText = (priority) => {
  const map = {
    0: '普通',
    1: '重要',
    2: '紧急'
  }
  return map[priority] || '普通'
}

// 跳转类型文本
const getLinkTypeText = (linkType) => {
  if (!linkType || linkType === 'NONE') return '无跳转'
  const map = {
    'URL': '外部链接',
    'PAGE': '内部页面'
  }
  return map[linkType] || linkType
}

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}

// 分页
const handleSizeChange = (size) => {
  pagination.value.size = size
  pagination.value.page = 1
  fetchList()
}

const handlePageChange = (page) => {
  pagination.value.page = page
  fetchList()
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.admin-notifications-list {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }

  .search-form {
    margin-bottom: 20px;
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  
  .content-preview {
    padding: 10px;
    background-color: #f5f7fa;
    border-radius: 4px;
    white-space: pre-wrap;
    line-height: 1.6;
    max-height: 300px;
    overflow-y: auto;
  }
  
  .content-cell {
    max-width: 300px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
