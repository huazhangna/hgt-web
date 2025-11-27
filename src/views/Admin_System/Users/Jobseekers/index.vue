<template>
  <div class="jobseekers-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>求职者列表</span>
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
            placeholder="姓名/手机号" 
            clearable
            @input="handleSearchInput"
            @clear="handleSearch"
          />
        </el-form-item>
        <el-form-item label="地区">
          <el-input v-model="searchForm.region" placeholder="地区" clearable />
        </el-form-item>
        <el-form-item label="性别">
          <el-select v-model="searchForm.gender" placeholder="请选择" clearable>
            <el-option label="全部" :value="null" />
            <el-option label="男" :value="1" />
            <el-option label="女" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="全部" :value="null" />
            <el-option label="启用" :value="true" />
            <el-option label="禁用" :value="false" />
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
          <el-button type="success" size="small" @click="handleBatchEnable" :loading="batchLoading">
            批量启用
          </el-button>
          <el-button type="warning" size="small" @click="handleBatchDisable" :loading="batchLoading">
            批量禁用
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
        <el-table-column prop="nickname" label="姓名" width="120" sortable="custom" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="gender" label="性别" width="80" sortable="custom">
          <template #default="{ row }">
            <el-tag v-if="row.gender === 1" type="primary" size="small">男</el-tag>
            <el-tag v-else-if="row.gender === 2" type="danger" size="small">女</el-tag>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column prop="region" label="地区" width="120" />
        <el-table-column prop="enabled" label="状态" width="100" sortable="custom">
          <template #default="{ row }">
            <el-tag :type="row.enabled ? 'success' : 'danger'" size="small">
              {{ row.enabled ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="registerTime" label="注册时间" width="180" sortable="custom" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button type="warning" link @click="handleEdit(row)">编辑</el-button>
            <el-button 
              :type="row.enabled ? 'danger' : 'success'" 
              link 
              @click="handleToggleStatus(row)"
            >
              {{ row.enabled ? '禁用' : '启用' }}
            </el-button>
            <el-dropdown @command="(cmd) => handleBatchAction(cmd, row)">
              <el-button type="text">
                更多 <el-icon><ArrowDown /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="resetPassword">重置密码</el-dropdown-item>
                  <el-dropdown-item command="deactivate">注销账号</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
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
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowDown } from '@element-plus/icons-vue'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

// 防抖函数
const debounce = (fn, delay = 500) => {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

const router = useRouter()

const loading = ref(false)
const batchLoading = ref(false)
const tableData = ref([])
const selectedRows = ref([])
const searchForm = ref({
  keyword: '',
  region: '',
  gender: null,
  status: null,
  role: 'JOBSEEKER' // 固定为求职者角色
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

// 排序参数
const sortParams = ref({
  prop: null,
  order: null
})

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      ...searchForm.value
    }
    
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    
    // 添加排序参数
    if (sortParams.value.prop) {
      params.sortBy = sortParams.value.prop
      params.sortOrder = sortParams.value.order === 'ascending' ? 'asc' : 'desc'
    }
    
    // 使用新的API接口
    const res = await adminAPI.getUserList(params)
    if (res.code === 200) {
      // 后端返回的是 items，不是 records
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
const handleSearchInput = debounce(() => {
  pagination.value.page = 1
  fetchList()
}, 500)

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchList()
}

// 重置
const handleReset = () => {
  searchForm.value = {
    keyword: '',
    region: '',
    gender: null,
    status: null,
    role: 'JOBSEEKER'
  }
  sortParams.value = { prop: null, order: null }
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchList()
}

// 查看详情
const handleView = (row) => {
  router.push(`/admin/users/jobseekers/${row.id}`)
}

// 编辑
const handleEdit = async (row) => {
  // 打开编辑对话框
  ElMessageBox.prompt('编辑用户信息', '编辑用户', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入备注信息（可选）'
  }).then(async ({ value }) => {
    try {
      await adminAPI.updateUserInfo(row.id, { remark: value || '' })
      ElMessage.success('更新成功')
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '更新失败' })
    }
  }).catch(() => {})
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该用户吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteUser(row.id)
      showSuccess('删除成功')
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

// 导出
const handleExport = async () => {
  try {
    loading.value = true
    const params = {
      ...searchForm.value
    }
    const blob = await adminAPI.exportUserList(params)
    // 创建下载链接
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `求职者列表_${new Date().toISOString().split('T')[0]}.xlsx`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    ElMessage.success('导出成功')
  } catch (error) {
    handleApiError(error, { defaultMessage: '导出失败' })
  } finally {
    loading.value = false
  }
}

// 选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 切换状态
const handleToggleStatus = async (row) => {
  try {
    await adminAPI.updateUserStatus(row.id, !row.enabled)
    ElMessage.success(row.enabled ? '禁用成功' : '启用成功')
    fetchList()
  } catch (error) {
    handleApiError(error, { defaultMessage: '操作失败' })
  }
}

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}

// 表格排序
const handleSortChange = ({ prop, order }) => {
  sortParams.value = { prop, order }
  pagination.value.page = 1
  fetchList()
}

// 清除选择
const handleClearSelection = () => {
  selectedRows.value = []
}

// 批量启用
const handleBatchEnable = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要操作的用户')
    return
  }
  try {
    batchLoading.value = true
    const ids = selectedRows.value.map(row => row.id)
    await adminAPI.batchUpdateUserStatus({ ids, enabled: true })
    showSuccess(`成功启用 ${ids.length} 个用户`)
    selectedRows.value = []
    fetchList()
  } catch (error) {
    handleApiError(error, { defaultMessage: '批量操作失败' })
  } finally {
    batchLoading.value = false
  }
}

// 批量禁用
const handleBatchDisable = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要操作的用户')
    return
  }
  ElMessageBox.confirm(
    `确定要批量禁用选中的 ${selectedRows.value.length} 个用户吗？`,
    '批量操作确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      batchLoading.value = true
      const ids = selectedRows.value.map(row => row.id)
      await adminAPI.batchUpdateUserStatus({ ids, enabled: false })
      showSuccess(`成功禁用 ${ids.length} 个用户`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量操作失败' })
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

// 批量操作
const handleBatchAction = async (command, row) => {
  if (command === 'resetPassword') {
    ElMessageBox.prompt('请输入新密码', '重置密码', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputType: 'password'
    }).then(async ({ value }) => {
      try {
        await adminAPI.resetUserPassword(row.id, { newPassword: value })
        ElMessage.success('密码重置成功')
      } catch (error) {
        ElMessage.error('密码重置失败')
      }
    }).catch(() => {})
  } else if (command === 'deactivate') {
    ElMessageBox.confirm('确定要注销该用户账号吗？此操作不可恢复。', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      inputPlaceholder: '请输入注销原因'
    }).then(async ({ value }) => {
      try {
        await adminAPI.deactivateUser(row.id, { reason: value || '管理员注销' })
        ElMessage.success('账号注销成功')
        fetchList()
      } catch (error) {
        ElMessage.error('账号注销失败')
      }
    }).catch(() => {})
  }
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.jobseekers-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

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
  
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s, transform 0.3s;
  }
  
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>

