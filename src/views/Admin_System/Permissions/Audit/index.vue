<template>
  <div class="permissions-audit">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>权限审计日志</span>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="权限">
          <el-input v-model="searchForm.permission" placeholder="请输入权限" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="用户名">
          <el-input v-model="searchForm.username" placeholder="请输入用户名" clearable style="width: 150px" />
        </el-form-item>
        <el-form-item label="结果">
          <el-select v-model="searchForm.granted" placeholder="请选择结果" clearable style="width: 120px">
            <el-option label="成功" :value="true" />
            <el-option label="失败" :value="false" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 数据表格 -->
      <el-table v-loading="loading" :data="tableData" border style="width: 100%">
        <el-table-column prop="permission" label="权限" min-width="200" show-overflow-tooltip />
        <el-table-column prop="username" label="用户名" width="150" />
        <el-table-column prop="granted" label="结果" width="100">
          <template #default="{ row }">
            <el-tag :type="row.granted ? 'success' : 'danger'">
              {{ row.granted ? '成功' : '失败' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="method" label="方法" min-width="250" show-overflow-tooltip />
        <el-table-column prop="duration" label="耗时(ms)" width="120">
          <template #default="{ row }">
            <span :style="{ color: row.duration > 100 ? '#f56c6c' : '#67c23a' }">
              {{ row.duration }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="timestamp" label="时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.timestamp) }}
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
          @size-change="fetchList"
          @current-change="fetchList"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'

const loading = ref(false)
const tableData = ref([])
const searchForm = ref({
  permission: '',
  username: '',
  granted: null
})

const pagination = ref({
  page: 1,
  size: 20,
  total: 0
})

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return ''
  const date = new Date(dateTime)
  return date.toLocaleString('zh-CN')
}

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    // 注意：这里需要后端提供审计日志接口
    // 目前先使用模拟数据或从统计接口获取
    const res = await adminAPI.getPermissionAuditLogs({
      page: pagination.value.page,
      size: pagination.value.size,
      ...searchForm.value
    })
    
    if (res.code === 200 && res.data) {
      tableData.value = res.data.items || res.data.list || []
      pagination.value.total = res.data.total || 0
    } else {
      // 如果没有接口，显示提示
      tableData.value = []
      pagination.value.total = 0
      ElMessage.warning('审计日志接口暂未实现，请联系后端开发人员')
    }
  } catch (error) {
    console.error('获取审计日志失败:', error)
    ElMessage.error('获取数据失败')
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
    permission: '',
    username: '',
    granted: null
  }
  handleSearch()
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.permissions-audit {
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
}
</style>

