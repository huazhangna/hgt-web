<template>
  <div class="customer-service-staff">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>客服人员管理</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            新增客服
          </el-button>
        </div>
      </template>

      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 150px">
            <el-option label="活跃" value="ACTIVE" />
            <el-option label="禁用" value="INACTIVE" />
            <el-option label="请假" value="ON_LEAVE" />
          </el-select>
        </el-form-item>
        <el-form-item label="在线状态">
          <el-select v-model="searchForm.isOnline" placeholder="请选择" clearable style="width: 150px">
            <el-option label="在线" :value="true" />
            <el-option label="离线" :value="false" />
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
        <el-table-column prop="staffName" label="客服姓名" width="120" />
        <el-table-column prop="staffCode" label="工号" width="120" />
        <el-table-column prop="department" label="部门" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="isOnline" label="在线状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isOnline ? 'success' : 'info'">
              {{ row.isOnline ? '在线' : '离线' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="currentSessions" label="当前会话数" width="120" />
        <el-table-column prop="maxConcurrentSessions" label="最大并发数" width="120" />
        <el-table-column prop="totalServedCount" label="累计服务次数" width="120" />
        <el-table-column prop="avgResponseTime" label="平均响应时间" width="120">
          <template #default="{ row }">
            {{ row.avgResponseTime ? `${row.avgResponseTime}秒` : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="satisfactionScore" label="满意度" width="100">
          <template #default="{ row }">
            {{ row.satisfactionScore ? row.satisfactionScore.toFixed(2) : '-' }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleOnline(row)" v-if="!row.isOnline">
              上线
            </el-button>
            <el-button type="warning" link @click="handleOffline(row)" v-if="row.isOnline">
              下线
            </el-button>
            <el-button type="info" link @click="handleView(row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="客服详情" width="600px">
      <el-descriptions v-if="currentDetail" :column="2" border>
        <el-descriptions-item label="ID">{{ currentDetail.id }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ currentDetail.userId }}</el-descriptions-item>
        <el-descriptions-item label="客服姓名">{{ currentDetail.staffName }}</el-descriptions-item>
        <el-descriptions-item label="工号">{{ currentDetail.staffCode }}</el-descriptions-item>
        <el-descriptions-item label="部门">{{ currentDetail.department || '-' }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentDetail.status)">
            {{ getStatusText(currentDetail.status) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="在线状态">
          <el-tag :type="currentDetail.isOnline ? 'success' : 'info'">
            {{ currentDetail.isOnline ? '在线' : '离线' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="最大并发数">{{ currentDetail.maxConcurrentSessions }}</el-descriptions-item>
        <el-descriptions-item label="当前会话数">{{ currentDetail.currentSessions }}</el-descriptions-item>
        <el-descriptions-item label="累计服务次数">{{ currentDetail.totalServedCount }}</el-descriptions-item>
        <el-descriptions-item label="平均响应时间">
          {{ currentDetail.avgResponseTime ? `${currentDetail.avgResponseTime}秒` : '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="满意度">
          {{ currentDetail.satisfactionScore ? currentDetail.satisfactionScore.toFixed(2) : '-' }}
        </el-descriptions-item>
        <el-descriptions-item label="最后在线时间">
          {{ formatDateTime(currentDetail.lastOnlineTime) }}
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- 添加对话框 -->
    <el-dialog v-model="formDialogVisible" title="新增客服" width="600px">
      <el-form :model="formData" :rules="formRules" ref="formRef" label-width="100px">
        <el-form-item label="用户ID" prop="userId">
          <el-input-number v-model="formData.userId" :min="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="客服姓名" prop="staffName">
          <el-input v-model="formData.staffName" placeholder="请输入客服姓名" />
        </el-form-item>
        <el-form-item label="工号" prop="staffCode">
          <el-input v-model="formData.staffCode" placeholder="留空则自动生成" />
        </el-form-item>
        <el-form-item label="部门" prop="department">
          <el-input v-model="formData.department" placeholder="请输入部门" />
        </el-form-item>
        <el-form-item label="最大并发数" prop="maxConcurrentSessions">
          <el-input-number v-model="formData.maxConcurrentSessions" :min="1" :max="100" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="活跃" value="ACTIVE" />
            <el-option label="禁用" value="INACTIVE" />
            <el-option label="请假" value="ON_LEAVE" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm" :loading="formLoading">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { customerServiceAPI } from '@/apis/customerService'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const loading = ref(false)
const tableData = ref([])
const searchForm = ref({
  status: '',
  isOnline: null
})

// 详情对话框
const detailDialogVisible = ref(false)
const currentDetail = ref(null)

// 表单对话框
const formDialogVisible = ref(false)
const formRef = ref(null)
const formLoading = ref(false)
const formData = ref({
  userId: null,
  staffName: '',
  staffCode: '',
  department: '',
  maxConcurrentSessions: 5,
  status: 'ACTIVE'
})

const formRules = {
  userId: [{ required: true, message: '请输入用户ID', trigger: 'blur' }],
  staffName: [{ required: true, message: '请输入客服姓名', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const res = await customerServiceAPI.getStaffList()
    if (res.code === 200) {
      let data = res.data || []
      
      // 应用搜索过滤
      if (searchForm.value.status) {
        data = data.filter(item => item.status === searchForm.value.status)
      }
      if (searchForm.value.isOnline !== null) {
        data = data.filter(item => item.isOnline === searchForm.value.isOnline)
      }
      
      tableData.value = data
    } else {
      ElMessage.error(res.message || '获取数据失败')
    }
  } catch (error) {
    console.error('获取客服列表失败:', error)
    ElMessage.error(error.message || '获取数据失败')
  } finally {
    loading.value = false
  }
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  return new Date(dateTime).toLocaleString('zh-CN')
}

// 获取状态类型
const getStatusType = (status) => {
  const map = {
    'ACTIVE': 'success',
    'INACTIVE': 'danger',
    'ON_LEAVE': 'warning'
  }
  return map[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const map = {
    'ACTIVE': '活跃',
    'INACTIVE': '禁用',
    'ON_LEAVE': '请假'
  }
  return map[status] || status
}

// 搜索
const handleSearch = () => {
  fetchList()
}

// 重置
const handleReset = () => {
  searchForm.value = {
    status: '',
    isOnline: null
  }
  fetchList()
}

// 查看详情
const handleView = (row) => {
  currentDetail.value = row
  detailDialogVisible.value = true
}

// 新增
const handleAdd = () => {
  formData.value = {
    userId: null,
    staffName: '',
    staffCode: '',
    department: '',
    maxConcurrentSessions: 5,
    status: 'ACTIVE'
  }
  formDialogVisible.value = true
}

// 客服上线
const handleOnline = async (row) => {
  try {
    const res = await customerServiceAPI.setStaffOnline(row.id)
    if (res.code === 200) {
      ElMessage.success('客服上线成功')
      fetchList()
    }
  } catch (error) {
    ElMessage.error('客服上线失败')
  }
}

// 客服下线
const handleOffline = async (row) => {
  try {
    const res = await customerServiceAPI.setStaffOffline(row.id)
    if (res.code === 200) {
      ElMessage.success('客服下线成功')
      fetchList()
    }
  } catch (error) {
    ElMessage.error('客服下线失败')
  }
}

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        formLoading.value = true
        const res = await customerServiceAPI.createStaff(formData.value)
        if (res.code === 200) {
          ElMessage.success('添加成功')
          formDialogVisible.value = false
          fetchList()
        }
      } catch (error) {
        ElMessage.error(error.message || '添加失败')
      } finally {
        formLoading.value = false
      }
    }
  })
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.customer-service-staff {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .search-form {
    margin-bottom: 20px;
  }
}
</style>

