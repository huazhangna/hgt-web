<template>
  <div class="complaints-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>内容举报管理</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="处理状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 150px">
            <el-option label="待处理" value="PENDING" />
            <el-option label="已处理" value="HANDLED" />
            <el-option label="已拒绝" value="REJECTED" />
          </el-select>
        </el-form-item>
        <el-form-item label="举报类型">
          <el-select v-model="searchForm.type" placeholder="请选择类型" clearable style="width: 150px">
            <el-option label="不当行为" value="INAPPROPRIATE_BEHAVIOR" />
            <el-option label="虚假信息" value="FALSE_INFORMATION" />
            <el-option label="骚扰" value="HARASSMENT" />
            <el-option label="其他" value="OTHER" />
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
        <el-table-column prop="complainerName" label="投诉人" width="120" />
        <el-table-column prop="complainedName" label="被投诉人" width="120" />
        <el-table-column prop="complaintType" label="投诉类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getComplaintTypeTag(row.complaintType)">
              {{ getComplaintTypeText(row.complaintType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="complaintContent" label="投诉内容" min-width="200" show-overflow-tooltip />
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
              v-if="row.status === 'PENDING'"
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
        :current-page="pagination.page"
        :page-size="pagination.count"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="投诉详情" width="800px">
      <div v-if="currentDetail" class="detail-content">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="投诉ID">{{ currentDetail.id }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTag(currentDetail.status)">
              {{ getStatusText(currentDetail.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="投诉人">{{ currentDetail.complainerName }}</el-descriptions-item>
          <el-descriptions-item label="被投诉人">{{ currentDetail.complainedName }}</el-descriptions-item>
          <el-descriptions-item label="投诉类型">
            <el-tag :type="getComplaintTypeTag(currentDetail.complaintType)">
              {{ getComplaintTypeText(currentDetail.complaintType) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ currentDetail.createTime }}</el-descriptions-item>
          <el-descriptions-item label="投诉内容" :span="2">
            {{ currentDetail.complaintContent }}
          </el-descriptions-item>
          <el-descriptions-item v-if="currentDetail.evidence" label="证据" :span="2">
            <div class="evidence-images">
              <el-image
                v-for="(img, index) in getEvidenceImages(currentDetail.evidence)"
                :key="index"
                :src="img"
                :preview-src-list="getEvidenceImages(currentDetail.evidence)"
                fit="cover"
                style="width: 100px; height: 100px; margin-right: 10px;"
              />
            </div>
          </el-descriptions-item>
          <el-descriptions-item v-if="currentDetail.adminName" label="处理人">{{ currentDetail.adminName }}</el-descriptions-item>
          <el-descriptions-item v-if="currentDetail.adminRemark" label="处理备注" :span="2">
            {{ currentDetail.adminRemark }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>

    <!-- 处理对话框 -->
    <el-dialog v-model="handleDialogVisible" title="处理投诉" width="600px">
      <el-form :model="handleForm" :rules="handleRules" ref="handleFormRef" label-width="100px">
        <el-form-item label="处理状态" prop="status">
          <el-select v-model="handleForm.status" placeholder="请选择处理状态" style="width: 100%">
            <el-option label="已处理" value="HANDLED" />
            <el-option label="已拒绝" value="REJECTED" />
            <el-option label="忽略" value="IGNORED" />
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
import { ElMessage, ElMessageBox } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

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
  status: 'HANDLED',
  adminRemark: ''
})
const currentHandleId = ref(null)

const handleRules = {
  status: [{ required: true, message: '请选择处理状态', trigger: 'change' }],
  adminRemark: [{ required: false, message: '请输入处理备注', trigger: 'blur' }]
}

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.count,
      ...searchForm.value
    }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getReportList(params)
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
const handleView = (row) => {
  currentDetail.value = row
      detailDialogVisible.value = true
}

// 处理举报
const handleHandle = (row) => {
  currentHandleId.value = row.id
  handleForm.value = {
    status: 'HANDLED',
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
        // action: APPROVE, REJECT, IGNORE
        const action = handleForm.value.status === 'HANDLED' ? 'APPROVE' : 
                      handleForm.value.status === 'REJECTED' ? 'REJECT' : 'IGNORE'
        await adminAPI.handleReport(
          currentHandleId.value,
          action,
          handleForm.value.adminRemark
        )
        showSuccess('处理成功')
          handleDialogVisible.value = false
          fetchList()
      } catch (error) {
        handleApiError(error, { defaultMessage: '处理失败' })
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

// 投诉类型标签
const getComplaintTypeTag = (type) => {
  const map = {
    inappropriate_behavior: 'danger',
    false_information: 'warning',
    harassment: 'danger',
    other: 'info'
  }
  return map[type] || ''
}

const getComplaintTypeText = (type) => {
  const map = {
    inappropriate_behavior: '不当行为',
    false_information: '虚假信息',
    harassment: '骚扰',
    other: '其他'
  }
  return map[type] || type
}

// 获取证据图片
const getEvidenceImages = (evidence) => {
  if (!evidence) return []
  return evidence.split(',').filter(img => img.trim())
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.complaints-management {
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
    .evidence-images {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
  }
}
</style>
