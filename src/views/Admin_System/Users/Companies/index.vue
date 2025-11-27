<template>
  <div class="companies-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>公司管理</span>
          <div class="header-actions">
            <el-button type="success" @click="handleExport">导出</el-button>
            <el-button type="primary" @click="handleRefresh">刷新</el-button>
          </div>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input 
            v-model="searchForm.keyword" 
            placeholder="公司名称/统一社会信用代码" 
            clearable
            @input="handleSearchInput"
            @clear="handleSearch"
          />
        </el-form-item>
        <el-form-item label="行业">
          <el-input v-model="searchForm.industry" placeholder="行业" clearable />
        </el-form-item>
        <el-form-item label="认证状态">
          <el-select v-model="searchForm.verified" placeholder="请选择" clearable>
            <el-option label="全部" :value="null" />
            <el-option label="已认证" :value="true" />
            <el-option label="未认证" :value="false" />
            <el-option label="待审核" value="PENDING" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch" :loading="loading">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 批量操作栏 -->
      <transition name="fade">
        <div v-if="selectedRows.length > 0" class="batch-actions">
          <span class="selected-count">已选择 <strong>{{ selectedRows.length }}</strong> 项</span>
          <el-button type="success" size="small" @click="handleBatchVerify(true)" :loading="batchLoading">
            批量通过认证
          </el-button>
          <el-button type="danger" size="small" @click="handleBatchVerify(false)" :loading="batchLoading">
            批量拒绝认证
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
        @sort-change="handleSortChange"
        empty-text="暂无数据"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="id" label="ID" width="80" sortable="custom" />
        <el-table-column prop="companyName" label="公司名称" min-width="200" sortable="custom" show-overflow-tooltip />
        <el-table-column prop="industry" label="行业" width="120" />
        <el-table-column prop="scale" label="规模" width="100" />
        <el-table-column prop="verified" label="认证状态" width="120" sortable="custom">
          <template #default="{ row }">
            <el-tag :type="getVerifiedTag(row.verified)" size="small">
              {{ getVerifiedText(row.verified) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="hrCount" label="HR数量" width="100" />
        <el-table-column prop="positionCount" label="职位数量" width="100" />
        <el-table-column prop="createTime" label="创建时间" width="180" sortable="custom" />
        <el-table-column label="操作" width="300" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button type="warning" link @click="handleEdit(row)">编辑</el-button>
            <el-button 
              v-if="!row.verified || row.verified === 'PENDING'"
              type="success" 
              link 
              @click="handleVerify(row, true)"
            >
              通过认证
            </el-button>
            <el-button 
              v-if="!row.verified || row.verified === 'PENDING'"
              type="danger" 
              link 
              @click="handleVerify(row, false)"
            >
              拒绝认证
            </el-button>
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
    <el-dialog v-model="viewDialogVisible" title="公司详情" width="900px">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="基本信息" name="info">
          <el-descriptions v-if="currentRow" :column="2" border>
            <el-descriptions-item label="公司ID">{{ currentRow.id }}</el-descriptions-item>
            <el-descriptions-item label="公司名称">{{ currentRow.companyName }}</el-descriptions-item>
            <el-descriptions-item label="统一社会信用代码">{{ currentRow.creditCode || '-' }}</el-descriptions-item>
            <el-descriptions-item label="行业">{{ currentRow.industry || '-' }}</el-descriptions-item>
            <el-descriptions-item label="规模">{{ currentRow.scale || '-' }}</el-descriptions-item>
            <el-descriptions-item label="地址">{{ currentRow.address || '-' }}</el-descriptions-item>
            <el-descriptions-item label="认证状态">
              <el-tag :type="getVerifiedTag(currentRow.verified)">
                {{ getVerifiedText(currentRow.verified) }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="HR数量">{{ currentRow.hrCount || 0 }}</el-descriptions-item>
            <el-descriptions-item label="职位数量">{{ currentRow.positionCount || 0 }}</el-descriptions-item>
            <el-descriptions-item label="公司简介" :span="2">
              <div class="content-preview">{{ currentRow.description || '-' }}</div>
            </el-descriptions-item>
            <el-descriptions-item label="创建时间">{{ formatDateTime(currentRow.createTime) }}</el-descriptions-item>
            <el-descriptions-item label="更新时间">{{ formatDateTime(currentRow.updateTime) }}</el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>
        <el-tab-pane label="HR列表" name="hrs">
          <el-table :data="hrList" border style="width: 100%">
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="staffName" label="姓名" width="120" />
            <el-table-column prop="staffCode" label="工号" width="120" />
            <el-table-column prop="phone" label="手机号" width="130" />
            <el-table-column prop="department" label="部门" width="120" />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="getStatusTag(row.status)" size="small">
                  {{ getStatusText(row.status) }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-dialog>

    <!-- 编辑对话框 -->
    <el-dialog v-model="editDialogVisible" title="编辑公司" width="700px">
      <el-form 
        :model="editForm" 
        :rules="editRules" 
        ref="editFormRef" 
        label-width="120px"
        v-if="editForm"
      >
        <el-form-item label="公司名称" prop="companyName">
          <el-input v-model="editForm.companyName" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="creditCode">
          <el-input v-model="editForm.creditCode" placeholder="请输入统一社会信用代码" />
        </el-form-item>
        <el-form-item label="行业" prop="industry">
          <el-input v-model="editForm.industry" placeholder="请输入行业" />
        </el-form-item>
        <el-form-item label="规模" prop="scale">
          <el-input v-model="editForm.scale" placeholder="例如: 100-500人" />
        </el-form-item>
        <el-form-item label="地址" prop="address">
          <el-input v-model="editForm.address" type="textarea" :rows="2" placeholder="请输入地址" />
        </el-form-item>
        <el-form-item label="公司简介" prop="description">
          <el-input v-model="editForm.description" type="textarea" :rows="4" placeholder="请输入公司简介" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitEdit" :loading="submitting">确定</el-button>
      </template>
    </el-dialog>

    <!-- 认证审核对话框 -->
    <el-dialog
      v-model="verifyDialogVisible"
      :title="verifyForm.verified ? '通过认证' : '拒绝认证'"
      width="500px"
    >
      <el-form :model="verifyForm" label-width="100px">
        <el-form-item label="公司名称">
          <span>{{ verifyForm.companyName }}</span>
        </el-form-item>
        <el-form-item label="审核结果">
          <el-tag :type="verifyForm.verified ? 'success' : 'danger'">
            {{ verifyForm.verified ? '通过' : '拒绝' }}
          </el-tag>
        </el-form-item>
        <el-form-item label="审核备注">
          <el-input
            v-model="verifyForm.remark"
            type="textarea"
            :rows="4"
            placeholder="请输入审核备注（可选）"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="verifyDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmVerify">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const loading = ref(false)
const batchLoading = ref(false)
const submitting = ref(false)
const tableData = ref([])
const selectedRows = ref([])
const searchForm = reactive({
  keyword: '',
  industry: '',
  verified: null
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const viewDialogVisible = ref(false)
const editDialogVisible = ref(false)
const verifyDialogVisible = ref(false)
const activeTab = ref('info')
const currentRow = ref(null)
const hrList = ref([])
const editFormRef = ref(null)
const editForm = ref(null)
const verifyForm = reactive({
  companyId: null,
  companyName: '',
  verified: true,
  remark: ''
})

const editRules = {
  companyName: [{ required: true, message: '请输入公司名称', trigger: 'blur' }]
}

let searchTimer = null

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  return new Date(dateTime).toLocaleString('zh-CN')
}

// 认证状态标签
const getVerifiedTag = (verified) => {
  if (verified === true || verified === 'true') return 'success'
  if (verified === 'PENDING') return 'warning'
  return 'info'
}

// 认证状态文本
const getVerifiedText = (verified) => {
  if (verified === true || verified === 'true') return '已认证'
  if (verified === 'PENDING') return '待审核'
  return '未认证'
}

// 状态标签
const getStatusTag = (status) => {
  const map = {
    'ACTIVE': 'success',
    'INACTIVE': 'danger',
    'ON_LEAVE': 'warning'
  }
  return map[status] || 'info'
}

// 状态文本
const getStatusText = (status) => {
  const map = {
    'ACTIVE': '活跃',
    'INACTIVE': '禁用',
    'ON_LEAVE': '请假'
  }
  return map[status] || status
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
    const res = await adminAPI.getCompanyList(params)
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

// 搜索输入防抖
const handleSearchInput = () => {
  if (searchTimer) {
    clearTimeout(searchTimer)
  }
  searchTimer = setTimeout(() => {
    handleSearch()
  }, 500)
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchList()
}

// 重置
const handleReset = () => {
  searchForm.keyword = ''
  searchForm.industry = ''
  searchForm.verified = null
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchList()
}

// 导出
const handleExport = async () => {
  try {
    const params = { ...searchForm }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    // 注意：这里可能需要后端提供公司列表导出接口
    // 暂时使用用户导出接口，或者提示功能待实现
    ElMessage.warning('公司列表导出功能需要后端支持')
  } catch (error) {
    handleApiError(error, { defaultMessage: '导出失败' })
  }
}

// 选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 清除选择
const handleClearSelection = () => {
  selectedRows.value = []
}

// 排序变化
const handleSortChange = ({ prop, order }) => {
  fetchList()
}

// 查看详情
const handleView = async (row) => {
  try {
    const res = await adminAPI.getCompanyDetail(row.id)
    if (res.code === 200 && res.data) {
      currentRow.value = res.data
      hrList.value = res.data.hrList || []
      viewDialogVisible.value = true
      activeTab.value = 'info'
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取详情失败' })
  }
}

// 编辑
const handleEdit = async (row) => {
  try {
    const res = await adminAPI.getCompanyDetail(row.id)
    if (res.code === 200 && res.data) {
      const data = res.data
      editForm.value = {
        id: data.id,
        companyName: data.companyName || '',
        creditCode: data.creditCode || '',
        industry: data.industry || '',
        scale: data.scale || '',
        address: data.address || '',
        description: data.description || ''
      }
      editDialogVisible.value = true
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取详情失败' })
  }
}

// 提交编辑
const handleSubmitEdit = async () => {
  if (!editFormRef.value) return
  
  await editFormRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      submitting.value = true
      await adminAPI.updateCompanyInfo(editForm.value.id, editForm.value)
      showSuccess('更新成功')
      editDialogVisible.value = false
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '更新失败' })
    } finally {
      submitting.value = false
    }
  })
}

// 认证审核
const handleVerify = (row, verified) => {
  verifyForm.companyId = row.id
  verifyForm.companyName = row.companyName
  verifyForm.verified = verified
  verifyForm.remark = ''
  verifyDialogVisible.value = true
}

// 确认认证
const handleConfirmVerify = async () => {
  try {
    await adminAPI.verifyCompany(
      verifyForm.companyId,
      verifyForm.verified,
      verifyForm.remark
    )
    showSuccess('审核成功')
    verifyDialogVisible.value = false
    fetchList()
  } catch (error) {
    handleApiError(error, { defaultMessage: '审核失败' })
  }
}

// 批量认证
const handleBatchVerify = async (verified) => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要审核的公司')
    return
  }
  
  const action = verified ? '通过认证' : '拒绝认证'
  ElMessageBox.confirm(
    `确定要批量${action} ${selectedRows.value.length} 个公司吗？`,
    '批量审核确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      batchLoading.value = true
      await adminAPI.batchVerifyCompany({
        ids: selectedRows.value.map(row => row.id),
        verified: verified
      })
      showSuccess(`成功${action} ${selectedRows.value.length} 个公司`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量审核失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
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
.companies-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
    
    .header-actions {
      display: flex;
      gap: 8px;
    }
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
    max-height: 200px;
    overflow-y: auto;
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

