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
            <el-option label="活动通知" value="ACTIVITY" />
            <el-option label="公告通知" value="ANNOUNCEMENT" />
            <el-option label="提醒通知" value="REMINDER" />
          </el-select>
        </el-form-item>
        <el-form-item label="用户ID">
          <el-input v-model="searchForm.userId" placeholder="用户ID" clearable />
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
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 数据表格 -->
      <el-table v-loading="loading" :data="tableData" border style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="type" label="类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeTag(row.type)">
              {{ getTypeText(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="content" label="内容" min-width="300" show-overflow-tooltip />
        <el-table-column prop="targetType" label="接收对象" width="120">
          <template #default="{ row }">
            {{ getTargetText(row.targetType) }}
          </template>
        </el-table-column>
        <el-table-column prop="sendCount" label="发送数量" width="100" />
        <el-table-column prop="readCount" label="已读数量" width="100" />
        <el-table-column prop="sendTime" label="发送时间" width="180" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button type="info" link @click="handleStatistics(row)">统计</el-button>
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
    <el-dialog v-model="viewDialogVisible" title="通知详情" width="700px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="ID">{{ currentRow.id }}</el-descriptions-item>
        <el-descriptions-item label="类型">
          <el-tag :type="getTypeTag(currentRow.type)">
            {{ getTypeText(currentRow.type) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="标题" :span="2">{{ currentRow.title }}</el-descriptions-item>
        <el-descriptions-item label="内容" :span="2">
          <div class="content-preview">{{ currentRow.content }}</div>
        </el-descriptions-item>
        <el-descriptions-item label="接收对象">{{ getTargetText(currentRow.targetType) }}</el-descriptions-item>
        <el-descriptions-item label="发送方式">{{ currentRow.channels?.join(', ') || '-' }}</el-descriptions-item>
        <el-descriptions-item label="发送数量">{{ currentRow.sendCount || 0 }}</el-descriptions-item>
        <el-descriptions-item label="已读数量">{{ currentRow.readCount || 0 }}</el-descriptions-item>
        <el-descriptions-item label="发送时间">{{ currentRow.sendTime }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow.createTime }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { handleApiError } from '@/utils/errorHandler'

const loading = ref(false)
const tableData = ref([])
const dateRange = ref([])
const searchForm = reactive({
  keyword: '',
  type: '',
  userId: '',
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
})

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      ...searchForm
    }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getNotificationHistory(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || res.data?.records || []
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
    userId: '',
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
    'ACTIVITY': 'success',
    'ANNOUNCEMENT': 'warning',
    'REMINDER': 'primary'
  }
  return map[type] || 'info'
}

// 类型文本
const getTypeText = (type) => {
  const map = {
    'SYSTEM': '系统通知',
    'ACTIVITY': '活动通知',
    'ANNOUNCEMENT': '公告通知',
    'REMINDER': '提醒通知'
  }
  return map[type] || type
}

// 接收对象文本
const getTargetText = (targetType) => {
  const map = {
    'ALL': '全部用户',
    'JOBSEEKER': '求职者',
    'RECRUITER': '招聘者',
    'SPECIFIC': '指定用户'
  }
  return map[targetType] || targetType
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
  }
}
</style>
