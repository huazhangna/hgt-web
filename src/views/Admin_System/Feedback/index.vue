<template>
  <div class="feedback-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>意见反馈管理</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="处理状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 150px">
            <el-option label="待处理" value="pending" />
            <el-option label="处理中" value="processing" />
            <el-option label="已解决" value="resolved" />
            <el-option label="已驳回" value="rejected" />
          </el-select>
        </el-form-item>
        <el-form-item label="反馈类型">
          <el-select v-model="searchForm.type" placeholder="请选择类型" clearable style="width: 150px">
            <el-option label="功能建议" value="function_suggestion" />
            <el-option label="Bug反馈" value="bug_report" />
            <el-option label="体验优化" value="experience_optimization" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="开始日期">
          <el-date-picker
            v-model="searchForm.startDate"
            type="date"
            placeholder="选择开始日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            style="width: 150px"
          />
        </el-form-item>
        <el-form-item label="结束日期">
          <el-date-picker
            v-model="searchForm.endDate"
            type="date"
            placeholder="选择结束日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            style="width: 150px"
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
        <el-table-column prop="userName" label="反馈人" width="120" />
        <el-table-column prop="userType" label="用户类型" width="100">
          <template #default="{ row }">
            <el-tag :type="row.userType === 'user' ? 'success' : 'primary'">
              {{ row.userType === 'user' ? '求职者' : '招聘者' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="feedbackType" label="反馈类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getFeedbackTypeTag(row.feedbackType)">
              {{ getFeedbackTypeText(row.feedbackType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="feedbackContent" label="反馈内容" min-width="200" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTag(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="adminName" label="处理人" width="120" />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button 
              v-if="row.status === 'pending' || row.status === 'processing'"
              type="warning" 
              link 
              @click="handleHandle(row)"
            >
              处理
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.count"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="反馈详情" width="800px">
      <div v-if="currentDetail" class="detail-content">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="反馈ID">{{ currentDetail.id }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTag(currentDetail.status)">
              {{ getStatusText(currentDetail.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="反馈人">{{ currentDetail.userName }}</el-descriptions-item>
          <el-descriptions-item label="用户类型">
            <el-tag :type="currentDetail.userType === 'user' ? 'success' : 'primary'">
              {{ currentDetail.userType === 'user' ? '求职者' : '招聘者' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="反馈类型">
            <el-tag :type="getFeedbackTypeTag(currentDetail.feedbackType)">
              {{ getFeedbackTypeText(currentDetail.feedbackType) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ currentDetail.createTime }}</el-descriptions-item>
          <el-descriptions-item label="反馈内容" :span="2">
            {{ currentDetail.feedbackContent }}
          </el-descriptions-item>
          <el-descriptions-item v-if="currentDetail.feedbackImages" label="反馈图片" :span="2">
            <div class="feedback-images">
              <el-image
                v-for="(img, index) in getFeedbackImages(currentDetail.feedbackImages)"
                :key="index"
                :src="img"
                :preview-src-list="getFeedbackImages(currentDetail.feedbackImages)"
                fit="cover"
                style="width: 100px; height: 100px; margin-right: 10px;"
              />
            </div>
          </el-descriptions-item>
          <el-descriptions-item v-if="currentDetail.contactInfo" label="联系方式" :span="2">
            {{ currentDetail.contactInfo }}
          </el-descriptions-item>
          <el-descriptions-item v-if="currentDetail.adminName" label="处理人">{{ currentDetail.adminName }}</el-descriptions-item>
          <el-descriptions-item v-if="currentDetail.adminRemark" label="处理备注" :span="2">
            {{ currentDetail.adminRemark }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>

    <!-- 处理对话框 -->
    <el-dialog v-model="handleDialogVisible" title="处理反馈" width="600px">
      <el-form :model="handleForm" :rules="handleRules" ref="handleFormRef" label-width="100px">
        <el-form-item label="处理状态" prop="status">
          <el-select v-model="handleForm.status" placeholder="请选择处理状态" style="width: 100%">
            <el-option label="处理中" value="processing" />
            <el-option label="已解决" value="resolved" />
            <el-option label="已驳回" value="rejected" />
          </el-select>
        </el-form-item>
        <el-form-item label="处理备注" prop="adminRemark">
          <el-input
            v-model="handleForm.adminRemark"
            type="textarea"
            :rows="4"
            placeholder="请输入处理备注"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitHandle" :loading="handleLoading">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'

const loading = ref(false)
const tableData = ref([])
const searchForm = ref({
  status: '',
  type: '',
  startDate: '',
  endDate: ''
})

const pagination = ref({
  page: 1,
  count: 10,
  total: 0
})

// 详情对话框
const detailDialogVisible = ref(false)
const currentDetail = ref(null)

// 处理对话框
const handleDialogVisible = ref(false)
const handleFormRef = ref(null)
const handleLoading = ref(false)
const handleForm = ref({
  status: '',
  adminRemark: ''
})
const currentHandleId = ref(null)

const handleRules = {
  status: [{ required: true, message: '请选择处理状态', trigger: 'change' }],
  adminRemark: [{ required: true, message: '请输入处理备注', trigger: 'blur' }]
}

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      count: pagination.value.count,
      ...searchForm.value
    }
    // 清理空值参数
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getFeedbackList(params)
    if (res.code === 200) {
      // 后端返回的字段是 items，不是 list
      tableData.value = res.data?.items || res.data?.list || []
      pagination.value.total = res.data?.total || 0
      // 格式化日期
      tableData.value.forEach(item => {
        if (item.createTime) {
          item.createTime = formatDateTime(item.createTime)
        }
        if (item.updateTime) {
          item.updateTime = formatDateTime(item.updateTime)
        }
      })
      if (tableData.value.length === 0) {
        ElMessage.info('暂无数据')
      }
    } else {
      ElMessage.error(res.message || '获取数据失败')
    }
  } catch (error) {
    console.error('获取反馈列表失败:', error)
    ElMessage.error(error.message || '获取数据失败')
  } finally {
    loading.value = false
  }
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return ''
  const date = new Date(dateTime)
  if (isNaN(date.getTime())) return dateTime
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchList()
}

// 重置
const handleReset = () => {
  searchForm.value = {
    status: '',
    type: '',
    startDate: '',
    endDate: ''
  }
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchList()
}

// 查看详情
const handleView = async (row) => {
  try {
    const res = await adminAPI.getFeedbackDetail(row.id)
    if (res.code === 200) {
      currentDetail.value = res.data
      detailDialogVisible.value = true
    }
  } catch (error) {
    ElMessage.error('获取详情失败')
  }
}

// 处理反馈
const handleHandle = (row) => {
  currentHandleId.value = row.id
  handleForm.value = {
    status: '',
    adminRemark: ''
  }
  handleDialogVisible.value = true
}

// 提交处理
const submitHandle = async () => {
  if (!handleFormRef.value) return
  
  await handleFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        handleLoading.value = true
        const res = await adminAPI.handleFeedback(currentHandleId.value, {
          status: handleForm.value.status,
          adminRemark: handleForm.value.adminRemark
        })
        if (res.code === 200) {
          ElMessage.success('处理成功')
          handleDialogVisible.value = false
          fetchList()
        }
      } catch (error) {
        ElMessage.error('处理失败')
      } finally {
        handleLoading.value = false
      }
    }
  })
}

// 分页
const handleSizeChange = (size) => {
  pagination.value.count = size
  pagination.value.page = 1
  fetchList()
}

const handlePageChange = (page) => {
  pagination.value.page = page
  fetchList()
}

// 状态标签
const getStatusTag = (status) => {
  const map = {
    pending: 'warning',
    processing: 'info',
    resolved: 'success',
    rejected: 'danger'
  }
  return map[status] || ''
}

const getStatusText = (status) => {
  const map = {
    pending: '待处理',
    processing: '处理中',
    resolved: '已解决',
    rejected: '已驳回'
  }
  return map[status] || status
}

// 反馈类型标签
const getFeedbackTypeTag = (type) => {
  const map = {
    function_suggestion: 'primary',
    bug_report: 'danger',
    experience_optimization: 'success',
    other: 'info'
  }
  return map[type] || ''
}

const getFeedbackTypeText = (type) => {
  const map = {
    function_suggestion: '功能建议',
    bug_report: 'Bug反馈',
    experience_optimization: '体验优化',
    other: '其他'
  }
  return map[type] || type
}

// 获取反馈图片
const getFeedbackImages = (images) => {
  if (!images) return []
  return images.split(',').filter(img => img.trim())
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.feedback-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .search-form {
    margin-bottom: 20px;
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }

  .detail-content {
    .feedback-images {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
  }
}
</style>
