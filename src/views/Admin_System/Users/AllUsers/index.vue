<template>
  <div class="admin-users-all">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>用户管理</span>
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
            placeholder="用户名/昵称/手机号/邮箱" 
            clearable
            @input="handleSearchInput"
            @clear="handleSearch"
          />
        </el-form-item>
        <el-form-item label="用户类型">
          <el-select v-model="searchForm.userType" placeholder="请选择" clearable>
            <el-option label="全部" value="" />
            <el-option label="求职者" value="JOBSEEKER" />
            <el-option label="招聘者" value="RECRUITER" />
            <el-option label="企业" value="ENTERPRISE" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="全部" :value="null" />
            <el-option label="启用" :value="1" />
            <el-option label="禁用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch" :loading="loading">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 数据表格 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        empty-text="暂无数据"
      >
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="userId" label="ID" width="80" />
        <el-table-column prop="username" label="用户名" width="150" show-overflow-tooltip />
        <el-table-column prop="nickname" label="昵称" width="150" show-overflow-tooltip />
        <el-table-column prop="avatar" label="头像" width="80">
          <template #default="{ row }">
            <el-image :src="row.avatar" style="width: 32px; height: 32px;" />
          </template>
        </el-table-column>
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="email" label="邮箱" width="180" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
              {{ row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="注册时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button 
              :type="row.status === 1 ? 'warning' : 'success'"
              link 
              @click="handleToggleStatus(row)"
            >
              {{ row.status === 1 ? '禁用' : '启用' }}
            </el-button>
            <el-button type="danger" link @click="handleResetPassword(row)">重置密码</el-button>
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
    <el-dialog v-model="viewDialogVisible" title="用户详情" width="900px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="用户ID">{{ currentRow.id }}</el-descriptions-item>
        <el-descriptions-item label="用户名">{{ currentRow.username }}</el-descriptions-item>
        <el-descriptions-item label="昵称">{{ currentRow.nickname || '-' }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentRow.phone || '-' }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentRow.email || '-' }}</el-descriptions-item>
        <el-descriptions-item label="微信">{{ currentRow.wechat || '-' }}</el-descriptions-item>
        <el-descriptions-item label="用户类型">
          <el-tag :type="getUserTypeTag(currentRow.userType)" size="small">
            {{ getUserTypeText(currentRow.userType) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow.status === 1 ? 'success' : 'danger'" size="small">
            {{ currentRow.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="注册时间">{{ formatDateTime(currentRow.createTime) }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ formatDateTime(currentRow.updateTime) }}</el-descriptions-item>
      </el-descriptions>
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
const tableData = ref([])
const selectedRows = ref([])
const searchForm = reactive({
  keyword: '',
  userType: '',
  status: null
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const viewDialogVisible = ref(false)
const currentRow = ref(null)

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

// 用户类型标签
const getUserTypeTag = (userType) => {
  const map = {
    'JOBSEEKER': 'success',
    'RECRUITER': 'warning',
    'ENTERPRISE': 'info'
  }
  return map[userType] || 'info'
}

// 用户类型文本
const getUserTypeText = (userType) => {
  const map = {
    'JOBSEEKER': '求职者',
    'RECRUITER': '招聘者',
    'ENTERPRISE': '企业'
  }
  return map[userType] || userType || '-'
}

// 获取用户列表
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      keyword: searchForm.keyword,
      userType: searchForm.userType,
      status: searchForm.status
    }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getUserList(params)
    if (res.code === 200 && res.data) {
      const users = res.data.items || res.data.records || []
      // AdminUserVO 返回的是 userId，需要映射为 id 以兼容现有代码
      // 为每个用户处理字段兼容
      for (const user of users) {
        // 确保有 id 字段（兼容 userId 和 id）
        if (!user.id && user.userId) {
          user.id = user.userId
        }
        // 兼容字段名：status 和 enabled
        if (user.enabled === undefined && user.status !== undefined) {
          user.enabled = user.status === 1 || user.status === '1'
        }
        // 兼容字段名：createTime 和 registerTime
        if (!user.registerTime && user.createTime) {
          user.registerTime = user.createTime
        }
      }
      tableData.value = users
      pagination.value.total = res.data.total || 0
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取用户列表失败' })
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
  Object.assign(searchForm, {
    keyword: '',
    userType: '',
    status: null
  })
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
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    // 注意：这里可能需要后端提供用户列表导出接口
    ElMessage.warning('用户列表导出功能需要后端支持')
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

// 获取用户ID（兼容 userId 和 id）
const getUserId = (row) => {
  return row.userId || row.id
}


// 查看详情
const handleView = async (row) => {
  try {
    const userId = getUserId(row)
    if (!userId) {
      ElMessage.error('用户ID不存在')
      return
    }
    const res = await adminAPI.getUserDetail(userId)
    if (res.code === 200 && res.data) {
      currentRow.value = res.data
      viewDialogVisible.value = true
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取用户详情失败' })
  }
}

// 切换状态
const handleToggleStatus = (row) => {
  const userId = getUserId(row)
  if (!userId) {
    ElMessage.error('用户ID不存在')
    return
  }
  const newStatus = row.status === 1 ? 0 : 1
  ElMessageBox.confirm(`确定要${newStatus === 1 ? '启用' : '禁用'}该用户吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.updateUserStatus(userId, newStatus === 1)
      showSuccess('操作成功')
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '操作失败' })
    }
  }).catch(() => {})
}

// 重置密码
const handleResetPassword = (row) => {
  const userId = getUserId(row)
  if (!userId) {
    ElMessage.error('用户ID不存在')
    return
  }
  
  // 构建用户信息提示
  const userInfo = []
  if (row.nickname) {
    userInfo.push(`昵称：${row.nickname}`)
  }
  if (row.phone) {
    userInfo.push(`手机号：${row.phone}`)
  }
  const userInfoText = userInfo.length > 0 ? `\n用户信息：${userInfo.join('，')}` : ''
  
  ElMessageBox.confirm(
    `确定要重置用户"${row.username || row.nickname}"的密码吗？${userInfoText}\n重置后将生成随机密码，请妥善保存。`,
    '重置密码',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      const res = await adminAPI.resetUserPassword(userId)
      // 后端返回格式：{"code":200,"message":"重置密码成功，随机密码为：hOpV0zuE"}
      // 密码在message字段中
      if (res.message) {
        ElMessage.success(res.message)
      } else if (res.data) {
        // 兼容处理：如果data字段存在，也尝试使用
        ElMessage.success(`重置密码成功，随机密码为：${res.data}`)
      } else {
        ElMessage.success('重置密码成功')
      }
    } catch (error) {
      handleApiError(error, { defaultMessage: '重置密码失败' })
    }
  }).catch(() => {})
}

// 批量启用/禁用
const handleBatchEnable = (enabled) => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要操作的用户')
    return
  }
  ElMessageBox.confirm(`确定要批量${enabled ? '启用' : '禁用'}选中的用户吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      batchLoading.value = true
      const ids = selectedRows.value.map(row => getUserId(row)).filter(id => id != null)
      if (ids.length === 0) {
        ElMessage.error('没有有效的用户ID')
        return
      }
      await adminAPI.batchUpdateUserStatus({ ids, enabled })
      showSuccess('批量操作成功')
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

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.admin-users-all {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
    
    .header-actions {
      display: flex;
      gap: 12px;
    }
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

