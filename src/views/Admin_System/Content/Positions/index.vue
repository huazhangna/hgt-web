<template>
  <div class="admin-content-positions">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>职位审核</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="职位名称/公司名称" clearable />
        </el-form-item>
        <el-form-item label="审核状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="待审核" value="PENDING" />
            <el-option label="已通过" value="APPROVED" />
            <el-option label="已拒绝" value="REJECTED" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 批量操作栏 -->
      <transition name="fade">
        <div v-if="selectedRows.length > 0" class="batch-actions">
          <span class="selected-count">已选择 <strong>{{ selectedRows.length }}</strong> 项</span>
          <el-button type="success" size="small" @click="handleBatchApprove" :loading="batchLoading">
            批量通过
          </el-button>
          <el-button type="danger" size="small" @click="handleBatchReject" :loading="batchLoading">
            批量拒绝
          </el-button>
          <el-button type="info" size="small" @click="handleClearSelection">取消选择</el-button>
        </div>
      </transition>

      <!-- 数据表格 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        @selection-change="handleSelectionChange"
        empty-text="暂无数据"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="positionName" label="职位名称" min-width="150" show-overflow-tooltip />
        <el-table-column prop="companyName" label="公司名称" width="150" show-overflow-tooltip />
        <el-table-column prop="salary" label="薪资" width="120" />
        <el-table-column prop="workLocation" label="工作地点" width="120" />
        <el-table-column prop="status" label="审核状态" width="120">
          <template #default="{ row }">
            <el-tag :type="getStatusTag(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="auditTime" label="审核时间" width="180">
          <template #default="{ row }">
            {{ row.auditTime ? formatDate(row.auditTime, 'YYYY-MM-DD HH:mm') : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="auditorName" label="审核人" width="120">
          <template #default="{ row }">
            {{ row.auditorName || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="auditRemark" label="审核备注" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            {{ row.auditRemark || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="发布时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createTime, 'YYYY-MM-DD HH:mm') }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button 
              type="success" 
              link 
              @click="handleAudit(row, 'APPROVED')"
            >
              {{ row.status === 'APPROVED' ? '重新通过' : '通过' }}
            </el-button>
            <el-button 
              type="danger" 
              link 
              @click="handleAudit(row, 'REJECTED')"
            >
              {{ row.status === 'REJECTED' ? '重新拒绝' : '拒绝' }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          :current-page="pagination.page"
          :page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 审核对话框 -->
    <el-dialog
      v-model="auditDialogVisible"
      :title="getAuditDialogTitle()"
      width="500px"
    >
      <el-form :model="auditForm" label-width="80px">
        <el-form-item label="当前状态" v-if="auditForm.currentStatus">
          <el-tag :type="getStatusTag(auditForm.currentStatus)">
            {{ getStatusText(auditForm.currentStatus) }}
          </el-tag>
        </el-form-item>
        <el-form-item label="审核结果">
          <el-tag :type="auditForm.status === 'APPROVED' ? 'success' : 'danger'">
            {{ auditForm.status === 'APPROVED' ? '通过' : '拒绝' }}
          </el-tag>
        </el-form-item>
        <el-form-item label="审核备注">
          <el-input
            v-model="auditForm.remark"
            type="textarea"
            :rows="4"
            :placeholder="auditForm.currentStatus ? '请输入审核备注（可选，将覆盖之前的审核备注）' : '请输入审核备注（可选）'"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="auditDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmAudit">
          {{ auditForm.currentStatus ? '确认修改' : '确定' }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 查看详情对话框 -->
    <el-dialog v-model="viewDialogVisible" title="职位详情" width="800px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="职位ID">{{ currentRow.id }}</el-descriptions-item>
        <el-descriptions-item label="公司ID">{{ currentRow.companyId || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="职位名称">{{ currentRow.positionName }}</el-descriptions-item>
        <el-descriptions-item label="职位标题">{{ currentRow.title || currentRow.name || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="公司名称">{{ currentRow.companyName || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="薪资">{{ currentRow.salary || '面议' }}</el-descriptions-item>
        <el-descriptions-item label="工作地点">{{ currentRow.workLocation || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="城市">{{ currentRow.city || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="详细地址">{{ currentRow.location || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="审核状态">
          <el-tag :type="getStatusTag(currentRow.status)">
            {{ getStatusText(currentRow.status) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="职位状态">
          <el-tag :type="currentRow.positionStatus === 1 ? 'success' : currentRow.positionStatus === 3 ? 'danger' : 'info'">
            {{ currentRow.positionStatus === 1 ? '开放中' : currentRow.positionStatus === 2 ? '编辑中' : currentRow.positionStatus === 3 ? '审核失败' : currentRow.positionStatus === 4 ? '已关闭' : '未知' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="最低薪资">{{ currentRow.salaryDown ? currentRow.salaryDown + (currentRow.salaryUnit || 'K') : '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="最高薪资">{{ currentRow.salaryUp ? currentRow.salaryUp + (currentRow.salaryUnit || 'K') : '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="职位描述" :span="2" v-if="currentRow.description">
          <div class="content-preview">{{ currentRow.description }}</div>
        </el-descriptions-item>
        <el-descriptions-item label="职位要求" :span="2" v-if="currentRow.requirements">
          <div class="content-preview">{{ currentRow.requirements }}</div>
        </el-descriptions-item>
        <el-descriptions-item label="发布时间">{{ formatDate(currentRow.createTime) }}</el-descriptions-item>
        <el-descriptions-item label="审核时间" v-if="currentRow.auditTime">
          {{ formatDate(currentRow.auditTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="审核人" v-if="currentRow.auditorName">
          {{ currentRow.auditorName }}
        </el-descriptions-item>
        <el-descriptions-item label="审核备注" :span="2" v-if="currentRow.auditRemark">
          <div class="content-preview">{{ currentRow.auditRemark }}</div>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'
import { formatDate } from '@/utils/export'

const loading = ref(false)
const batchLoading = ref(false)
const tableData = ref([])
const selectedRows = ref([])
const searchForm = reactive({
  keyword: '',
  status: ''
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const auditDialogVisible = ref(false)
const viewDialogVisible = ref(false)
const auditForm = reactive({
  positionId: null,
  status: '',
  remark: '',
  currentStatus: '' // 当前审核状态
})
const currentRow = ref(null)

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}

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
    const res = await adminAPI.getPositionAuditList(params)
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
  searchForm.keyword = ''
  searchForm.status = ''
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchList()
}

// 选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 清除选择
const handleClearSelection = () => {
  selectedRows.value = []
}

// 查看详情
const handleView = (row) => {
  currentRow.value = row
  viewDialogVisible.value = true
}

// 审核
const handleAudit = (row, status) => {
  auditForm.positionId = row.id
  auditForm.status = status
  auditForm.currentStatus = row.status // 记录当前状态
  auditForm.remark = row.auditRemark || '' // 如果有之前的审核备注，显示出来
  auditDialogVisible.value = true
}

// 获取审核对话框标题
const getAuditDialogTitle = () => {
  if (auditForm.currentStatus && auditForm.currentStatus !== 'PENDING') {
    return auditForm.status === 'APPROVED' ? '重新审核通过' : '重新审核拒绝'
  }
  return auditForm.status === 'APPROVED' ? '审核通过' : '审核拒绝'
}

// 确认审核
const handleConfirmAudit = async () => {
  try {
    await adminAPI.auditPosition(auditForm.positionId, {
      auditResult: auditForm.status,
      remark: auditForm.remark
    })
    showSuccess('审核成功')
    auditDialogVisible.value = false
    fetchList()
  } catch (error) {
    handleApiError(error, { defaultMessage: '审核失败' })
  }
}

// 批量通过
const handleBatchApprove = async () => {
  const pendingItems = selectedRows.value.filter(row => row.status === 'PENDING')
  if (pendingItems.length === 0) {
    ElMessage.warning('请选择待审核的职位')
    return
  }
  
  ElMessageBox.confirm(
    `确定要批量通过 ${selectedRows.value.length} 个职位吗？`,
    '批量审核确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      batchLoading.value = true
      const promises = selectedRows.value.map(item => 
        adminAPI.auditPosition(item.id, { auditResult: 'APPROVED', remark: '批量审核通过' })
      )
      await Promise.all(promises)
      showSuccess(`成功通过 ${selectedRows.value.length} 个职位`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量审核失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
}

// 批量拒绝
const handleBatchReject = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要审核的职位')
    return
  }
  
  ElMessageBox.prompt(
    `确定要批量拒绝 ${selectedRows.value.length} 个职位吗？请输入拒绝原因：`,
    '批量审核确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      inputType: 'textarea',
      inputPlaceholder: '请输入拒绝原因'
    }
  ).then(async ({ value }) => {
    try {
      batchLoading.value = true
      const promises = selectedRows.value.map(item => 
        adminAPI.auditPosition(item.id, { auditResult: 'REJECTED', remark: value || '批量审核拒绝' })
      )
      await Promise.all(promises)
      showSuccess(`成功拒绝 ${selectedRows.value.length} 个职位`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量审核失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
}

// 状态标签
const getStatusTag = (status) => {
  const map = {
    'PENDING': 'warning',
    'APPROVED': 'success',
    'REJECTED': 'danger'
  }
  return map[status] || 'info'
}

// 状态文本
const getStatusText = (status) => {
  const map = {
    'PENDING': '待审核',
    'APPROVED': '已通过',
    'REJECTED': '已拒绝'
  }
  return map[status] || '未知'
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
.admin-content-positions {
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

  .batch-actions {
    margin-bottom: 16px;
    padding: 12px 16px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 4px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
    
    .selected-count {
      color: #fff;
      font-size: 14px;
      font-weight: 500;
      
      strong {
        color: #ffd700;
        font-size: 16px;
      }
    }
    
    :deep(.el-button) {
      border-color: rgba(255, 255, 255, 0.3);
      color: #fff;
      
      &:hover {
        background-color: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.5);
      }
    }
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
  
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s, transform 0.3s;
  }
  
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
  }
}
</style>

