<template>
  <div class="admin-content-collaboration">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>共创管理（项目合作）</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="项目标题/描述" clearable />
        </el-form-item>
        <el-form-item label="项目类型">
          <el-input v-model="searchForm.type" placeholder="项目类型" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.isOpen" placeholder="请选择" clearable>
            <el-option label="全部" :value="null" />
            <el-option label="开启" :value="1" />
            <el-option label="关闭" :value="0" />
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
          <el-button type="success" size="small" @click="handleBatchOpen(true)" :loading="batchLoading">
            批量开启
          </el-button>
          <el-button type="warning" size="small" @click="handleBatchOpen(false)" :loading="batchLoading">
            批量关闭
          </el-button>
          <el-button type="danger" size="small" @click="handleBatchDelete" :loading="batchLoading">
            批量删除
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
        <el-table-column prop="title" label="项目标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="type" label="项目类型" width="120" />
        <el-table-column prop="place" label="工作地点" width="150" />
        <el-table-column prop="capacityTags" label="能力标签" width="150" show-overflow-tooltip />
        <el-table-column prop="isOpen" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isOpen === 1 ? 'success' : 'info'">
              {{ row.isOpen === 1 ? '开启' : '关闭' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createTime, 'YYYY-MM-DD HH:mm') }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button type="warning" link @click="handleEdit(row)">编辑</el-button>
            <el-button 
              :type="row.isOpen === 1 ? 'warning' : 'success'"
              link 
              @click="handleToggleStatus(row)"
            >
              {{ row.isOpen === 1 ? '关闭' : '开启' }}
            </el-button>
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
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

    <!-- 详情对话框 -->
    <el-dialog v-model="viewDialogVisible" title="项目详情" width="900px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="项目ID">{{ currentRow.id }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ currentRow.userId || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="项目标题">{{ currentRow.title || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="项目类型">{{ currentRow.type || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="工作地点">{{ currentRow.place || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="详细地址">{{ currentRow.detail1 || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="能力标签">{{ currentRow.capacityTags || '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="标志">{{ currentRow.flag !== null && currentRow.flag !== undefined ? currentRow.flag : '未设置' }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow.isOpen === 1 ? 'success' : 'info'">
            {{ currentRow.isOpen === 1 ? '开启' : currentRow.isOpen === 0 ? '关闭' : '未设置' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="项目描述" :span="2" v-if="currentRow.description">
          <div class="content-preview">{{ currentRow.description }}</div>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ formatDate(currentRow.createTime) }}</el-descriptions-item>
        <el-descriptions-item label="更新时间" v-if="currentRow.updateTime">{{ formatDate(currentRow.updateTime) }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- 编辑对话框 -->
    <el-dialog v-model="editDialogVisible" title="编辑项目" width="700px">
      <el-form 
        :model="editForm" 
        :rules="editRules" 
        ref="editFormRef" 
        label-width="120px"
        v-if="editForm"
      >
        <el-form-item label="项目标题" prop="title">
          <el-input v-model="editForm.title" placeholder="请输入项目标题" />
        </el-form-item>
        <el-form-item label="项目类型" prop="type">
          <el-input v-model="editForm.type" placeholder="请输入项目类型" />
        </el-form-item>
        <el-form-item label="工作地点" prop="place">
          <el-input v-model="editForm.place" placeholder="请输入工作地点" />
        </el-form-item>
        <el-form-item label="详细地址" prop="detail1">
          <el-input v-model="editForm.detail1" placeholder="请输入详细地址" />
        </el-form-item>
        <el-form-item label="能力标签" prop="capacityTags">
          <el-input v-model="editForm.capacityTags" placeholder="请输入能力标签，多个用逗号分隔" />
        </el-form-item>
        <el-form-item label="项目描述" prop="description">
          <el-input v-model="editForm.description" type="textarea" :rows="6" placeholder="请输入项目描述" />
        </el-form-item>
        <el-form-item label="状态" prop="isOpen">
          <el-switch v-model="editForm.isOpen" :active-value="1" :inactive-value="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitEdit" :loading="submitting">确定</el-button>
      </template>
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
const submitting = ref(false)
const tableData = ref([])
const selectedRows = ref([])
const searchForm = reactive({
  keyword: '',
  type: '',
  isOpen: null
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const viewDialogVisible = ref(false)
const editDialogVisible = ref(false)
const currentRow = ref(null)
const editFormRef = ref(null)
const editForm = ref(null)

const editRules = {
  title: [{ required: true, message: '请输入项目标题', trigger: 'blur' }]
}

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}


// 获取项目列表
const fetchProjects = async () => {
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
    const res = await adminAPI.getProjectsPage(params)
    if (res.code === 200 && res.data) {
      tableData.value = res.data.items || res.data.records || []
      pagination.value.total = res.data.total || 0
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取项目列表失败' })
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchProjects()
}

// 重置
const handleReset = () => {
  Object.assign(searchForm, {
    keyword: '',
    type: '',
    isOpen: null
  })
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchProjects()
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

// 编辑
const handleEdit = (row) => {
  editForm.value = {
    id: row.id,
    title: row.title || '',
    type: row.type || '',
    place: row.place || '',
    detail1: row.detail1 || '',
    capacityTags: row.capacityTags || '',
    description: row.description || '',
    isOpen: row.isOpen !== undefined ? row.isOpen : 1
  }
  editDialogVisible.value = true
}

// 提交编辑
const handleSubmitEdit = async () => {
  if (!editFormRef.value) return
  await editFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        submitting.value = true
        await adminAPI.updateProject(editForm.value.id, editForm.value)
        showSuccess('更新成功')
        editDialogVisible.value = false
        fetchProjects()
      } catch (error) {
        handleApiError(error, { defaultMessage: '更新失败' })
      } finally {
        submitting.value = false
      }
    }
  })
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该项目吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteProject(row.id)
      showSuccess('删除成功')
      fetchProjects()
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

// 切换状态
const handleToggleStatus = (row) => {
  const newStatus = row.isOpen === 1 ? 0 : 1
  ElMessageBox.confirm(`确定要${newStatus === 1 ? '开启' : '关闭'}该项目吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.updateProjectStatus(row.id, newStatus)
      showSuccess('操作成功')
      fetchProjects()
    } catch (error) {
      handleApiError(error, { defaultMessage: '操作失败' })
    }
  }).catch(() => {})
}

// 批量开启/关闭
const handleBatchOpen = (isOpen) => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要操作的项目')
    return
  }
  ElMessageBox.confirm(`确定要批量${isOpen ? '开启' : '关闭'}选中的项目吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      batchLoading.value = true
      const promises = selectedRows.value.map(row => 
        adminAPI.updateProjectStatus(row.id, isOpen ? 1 : 0)
      )
      await Promise.all(promises)
      showSuccess('批量操作成功')
      selectedRows.value = []
      fetchProjects()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量操作失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
}

// 批量删除
const handleBatchDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要删除的项目')
    return
  }
  ElMessageBox.confirm('确定要批量删除选中的项目吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      batchLoading.value = true
      const ids = selectedRows.value.map(row => row.id)
      await adminAPI.batchDeleteProjects({ ids })
      showSuccess('批量删除成功')
      selectedRows.value = []
      fetchProjects()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量删除失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
}

// 分页
const handleSizeChange = (size) => {
  pagination.value.size = size
  pagination.value.page = 1
  fetchProjects()
}

const handlePageChange = (page) => {
  pagination.value.page = page
  fetchProjects()
}

onMounted(() => {
  fetchProjects()
})
</script>

<style lang="scss" scoped>
.admin-content-collaboration {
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
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background-color: #f5f7fa;
    border-radius: 4px;
    margin-bottom: 20px;
    
    .selected-count {
      margin-right: auto;
      color: #606266;
      
      strong {
        color: #409eff;
      }
    }
  }
  
  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  
  .content-preview {
    max-height: 200px;
    overflow-y: auto;
    white-space: pre-wrap;
    word-break: break-word;
  }
  
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s;
  }
  
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
}
</style>

