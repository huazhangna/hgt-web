<template>
  <div class="jobseekers-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>求职者列表</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="姓名/手机号" clearable />
        </el-form-item>
        <el-form-item label="地区">
          <el-input v-model="searchForm.region" placeholder="地区" clearable />
        </el-form-item>
        <el-form-item label="性别">
          <el-select v-model="searchForm.gender" placeholder="请选择" clearable>
            <el-option label="男" :value="1" />
            <el-option label="女" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 数据表格 -->
      <el-table v-loading="loading" :data="tableData" border style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="nickname" label="姓名" width="120" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="gender" label="性别" width="80">
          <template #default="{ row }">
            {{ row.gender === 1 ? '男' : row.gender === 2 ? '女' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="region" label="地区" width="120" />
        <el-table-column prop="registerTime" label="注册时间" width="180" />
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button type="warning" link @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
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
          v-model:page-size="pagination.count"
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
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowDown } from '@element-plus/icons-vue'
import { exportToCSV } from '@/utils/export'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const router = useRouter()

const loading = ref(false)
const tableData = ref([])
const searchForm = ref({
  keyword: '',
  region: '',
  gender: null
})

const pagination = ref({
  page: 1,
  count: 10,
  total: 0
})

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      count: pagination.value.count,
      ...searchForm.value
    }
    const res = await adminAPI.getJobseekerList(params)
    if (res.code === 200) {
      tableData.value = res.data?.list || []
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
    keyword: '',
    region: '',
    gender: null
  }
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
const handleEdit = (row) => {
  ElMessage.info('编辑功能待实现')
  // TODO: 打开编辑对话框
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
const handleExport = () => {
  if (tableData.value.length === 0) {
    ElMessage.warning('没有数据可导出')
    return
  }
  
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'nickname', label: '姓名' },
    { key: 'phone', label: '手机号' },
    { key: 'gender', label: '性别' },
    { key: 'region', label: '地区' },
    { key: 'registerTime', label: '注册时间' }
  ]
  
  const exportData = tableData.value.map(item => ({
    ...item,
    gender: item.gender === 1 ? '男' : item.gender === 2 ? '女' : '-'
  }))
  
  const filename = `求职者列表_${new Date().toISOString().split('T')[0]}.csv`
  exportToCSV(exportData, columns, filename)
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

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>

