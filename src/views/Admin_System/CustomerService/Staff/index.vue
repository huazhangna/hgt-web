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
        <el-table-column prop="staffId" label="ID" width="80" />
        <el-table-column label="用户信息" width="200">
          <template #default="{ row }">
            <div class="user-info-cell">
              <div class="user-name" v-if="row.userInfo">
                <el-link 
                  type="primary" 
                  :underline="false" 
                  @click="handleViewUser(row.userId)"
                  style="font-weight: 500;"
                >
                  {{ row.userInfo.nickname || row.userInfo.username || `用户${row.userId}` }}
                </el-link>
              </div>
              <div class="user-meta" v-if="row.userInfo" style="font-size: 12px; color: #909399; margin-top: 4px;">
                <span v-if="row.userInfo.phone">手机: {{ row.userInfo.phone }}</span>
                <span v-if="row.userInfo.email" style="margin-left: 8px;">邮箱: {{ row.userInfo.email }}</span>
              </div>
              <span v-else style="color: #c0c4cc;">用户ID: {{ row.userId }}</span>
            </div>
          </template>
        </el-table-column>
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
        <el-table-column label="操作" width="350" fixed="right">
          <template #default="{ row }">
            <el-button type="info" link @click="handleViewUser(row.userId)" v-if="row.userId">
              查看用户
            </el-button>
            <el-button type="primary" link @click="handleView(row)">查看详情</el-button>
            <el-button type="warning" link @click="handleEdit(row)">编辑</el-button>
            <el-button 
              :type="row.status === 'ACTIVE' ? 'danger' : 'success'" 
              link 
              @click="handleToggleStatus(row)"
            >
              {{ row.status === 'ACTIVE' ? '禁用' : '启用' }}
            </el-button>
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="客服详情" width="700px">
      <el-descriptions v-if="currentDetail" :column="2" border>
        <el-descriptions-item label="ID">{{ currentDetail.staffId || currentDetail.id }}</el-descriptions-item>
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
        <el-descriptions-item label="最大并发数">{{ currentDetail.maxConcurrentSessions || '-' }}</el-descriptions-item>
        <el-descriptions-item label="当前会话数">{{ currentDetail.currentSessions || 0 }}</el-descriptions-item>
        <el-descriptions-item label="累计服务次数">{{ currentDetail.totalServedCount || 0 }}</el-descriptions-item>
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

    <!-- 编辑对话框 -->
    <el-dialog v-model="formDialogVisible" :title="formData.id ? '编辑客服' : '新增客服'" width="600px">
      <el-form :model="formData" :rules="formRules" ref="formRef" label-width="100px">
        <el-form-item label="选择用户" prop="userId" v-if="!formData.id">
          <el-autocomplete
            v-model="userSearchKeyword"
            :fetch-suggestions="searchUsers"
            :loading="userSearchLoading"
            placeholder="请输入用户名、昵称、手机号或邮箱搜索用户（至少1个字符）"
            value-key="displayText"
            style="width: 100%"
            @select="handleUserSelect"
            @clear="handleClearUserSearch"
            clearable
            :trigger-on-focus="false"
          >
            <template #default="{ item }">
              <div class="user-option">
                <div class="user-option-main">
                  <span class="user-name">{{ item.nickname || item.username || `用户${item.id}` }}</span>
                  <span class="user-id">ID: {{ item.id || item.userId }}</span>
                </div>
                <div class="user-option-meta">
                  <span v-if="item.phone" class="user-phone">手机: {{ item.phone }}</span>
                  <span v-if="item.email" class="user-email">邮箱: {{ item.email }}</span>
                </div>
              </div>
            </template>
          </el-autocomplete>
          <div v-if="selectedUser" class="selected-user-info" style="margin-top: 8px; padding: 8px; background: #f5f7fa; border-radius: 4px;">
            <div style="font-size: 12px; color: #909399;">已选择用户：</div>
            <div style="font-weight: 500; margin-top: 4px;">
              {{ selectedUser.nickname || selectedUser.username || `用户${selectedUser.id}` }}
              <span style="color: #909399; margin-left: 8px;">(ID: {{ selectedUser.id || selectedUser.userId }})</span>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="用户ID" prop="userId" v-else>
          <el-input-number v-model="formData.userId" :min="1" style="width: 100%" disabled />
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
import { adminAPI } from '@/apis/admin'
import { customerServiceAPI } from '@/apis/customerService'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const router = useRouter()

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

// 用户搜索相关
const userSearchKeyword = ref('')
const userSearchLoading = ref(false)
const selectedUser = ref(null)

const formRules = {
  userId: [
    { 
      required: true, 
      message: '请选择用户', 
      trigger: 'change',
      validator: (rule, value, callback) => {
        if (!value || value === null || value === undefined) {
          callback(new Error('请选择用户'))
        } else if (typeof value === 'number' && value < 1) {
          callback(new Error('用户ID必须大于0'))
        } else {
          callback()
        }
      }
    }
  ],
  staffName: [
    { required: true, message: '请输入客服姓名', trigger: 'blur' },
    { max: 50, message: '客服姓名长度不能超过50个字符', trigger: 'blur' }
  ],
  staffCode: [
    { max: 50, message: '工号长度不能超过50个字符', trigger: 'blur' }
  ],
  department: [
    { max: 100, message: '部门长度不能超过100个字符', trigger: 'blur' }
  ],
  maxConcurrentSessions: [
    { type: 'number', min: 1, max: 100, message: '最大并发数必须在1-100之间', trigger: 'blur' }
  ],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size
    }
    if (searchForm.value.status) {
      params.status = searchForm.value.status
    }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getCustomerServiceStaffList(params)
    if (res.code === 200) {
      const staffList = res.data?.items || res.data?.records || []
      // 为每个客服获取用户信息
      for (const staff of staffList) {
        await enrichStaffWithUserInfo(staff)
      }
      tableData.value = staffList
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
const handleView = async (row) => {
  try {
    // 兼容不同的字段名：staffId 或 id
    const staffId = row.staffId || row.id
    if (!staffId) {
      ElMessage.error('无法获取客服ID')
      console.error('客服对象:', row)
      return
    }
    const res = await adminAPI.getCustomerServiceStaffDetail(staffId)
    if (res.code === 200 && res.data) {
      currentDetail.value = res.data
      detailDialogVisible.value = true
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取详情失败' })
  }
}

// 搜索用户（用于自动完成）
// 注意：el-autocomplete 的 fetch-suggestions 会在输入时自动调用
// 参数：queryString - 当前输入的值，cb - 回调函数，用于返回搜索结果
const searchUsers = async (queryString, cb) => {
  console.log('🔍 [用户搜索] 搜索关键词:', queryString)
  
  // 如果输入为空，返回空数组
  if (!queryString || queryString.trim() === '') {
    cb([])
    return
  }
  
  // 至少输入1个字符才开始搜索
  if (queryString.trim().length < 1) {
    cb([])
    return
  }
  
  try {
    userSearchLoading.value = true
    console.log('🔍 [用户搜索] 开始搜索，关键词:', queryString.trim())
    
    const res = await adminAPI.getUserList({
      keyword: queryString.trim(),
      page: 1,
      size: 20
    })
    
    console.log('🔍 [用户搜索] 搜索结果:', res)
    
    if (res.code === 200 && res.data) {
      const users = res.data.items || res.data.records || []
      console.log('🔍 [用户搜索] 找到用户数:', users.length)
      
      // 检查每个用户是否已经是客服，并过滤掉（异步检查，但为了性能，先不过滤，让后端处理）
      // 如果后端不支持，可以在这里添加过滤逻辑
      const filteredUsers = users
      
      // 格式化用户数据，添加显示文本
      const formattedUsers = filteredUsers.map(user => {
        const userId = user.userId || user.id
        const displayName = user.nickname || user.username || `用户${userId}`
        const meta = []
        if (user.phone) meta.push(`手机: ${user.phone}`)
        if (user.email) meta.push(`邮箱: ${user.email}`)
        
        return {
          ...user,
          id: userId,
          userId: userId,
          displayText: `${displayName} (ID: ${userId})${meta.length > 0 ? ' - ' + meta.join(', ') : ''}`
        }
      })
      
      console.log('🔍 [用户搜索] 格式化后的用户数:', formattedUsers.length)
      cb(formattedUsers)
    } else {
      console.warn('🔍 [用户搜索] 搜索失败:', res.message)
      cb([])
    }
  } catch (error) {
    console.error('🔍 [用户搜索] 搜索异常:', error)
    cb([])
  } finally {
    userSearchLoading.value = false
  }
}

// 选择用户
const handleUserSelect = (user) => {
  selectedUser.value = user
  formData.value.userId = user.id || user.userId
  // 自动填充客服姓名（使用用户昵称或用户名）
  if (!formData.value.staffName) {
    formData.value.staffName = user.nickname || user.username || ''
  }
  userSearchKeyword.value = user.nickname || user.username || `用户${user.id}`
}

// 清空用户搜索
const handleClearUserSearch = () => {
  selectedUser.value = null
  formData.value.userId = null
  formData.value.staffName = ''
}

// 新增
const handleAdd = () => {
  formData.value = {
    id: null,
    userId: null,
    staffName: '',
    staffCode: '',
    department: '',
    maxConcurrentSessions: 5,
    status: 'ACTIVE'
  }
  userSearchKeyword.value = ''
  selectedUser.value = null
  formDialogVisible.value = true
}

// 编辑
const handleEdit = async (row) => {
  try {
    // 兼容不同的字段名：staffId 或 id
    const staffId = row.staffId || row.id
    if (!staffId) {
      ElMessage.error('无法获取客服ID')
      console.error('客服对象:', row)
      return
    }
    const res = await adminAPI.getCustomerServiceStaffDetail(staffId)
    if (res.code === 200 && res.data) {
      const data = res.data
      formData.value = {
        id: data.staffId || data.id,
        userId: data.userId,
        staffName: data.staffName || '',
        staffCode: data.staffCode || '',
        department: data.department || '',
        maxConcurrentSessions: data.maxConcurrentSessions || 5,
        status: data.status || 'ACTIVE'
      }
      // 编辑模式下，尝试获取用户信息
      if (data.userId) {
        try {
          const userRes = await adminAPI.getUserDetail(data.userId)
          if (userRes.code === 200 && userRes.data) {
            selectedUser.value = userRes.data
            userSearchKeyword.value = userRes.data.nickname || userRes.data.username || `用户${data.userId}`
          }
        } catch (error) {
          console.warn('获取用户信息失败:', error)
        }
      }
      formDialogVisible.value = true
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取详情失败' })
  }
}

// 切换状态
const handleToggleStatus = async (row) => {
  const newStatus = row.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
  try {
    // 兼容不同的字段名：staffId 或 id
    const staffId = row.staffId || row.id
    if (!staffId) {
      ElMessage.error('无法获取客服ID')
      console.error('客服对象:', row)
      return
    }
    await adminAPI.updateCustomerServiceStaffStatus(staffId, newStatus)
    showSuccess(newStatus === 'ACTIVE' ? '启用成功' : '禁用成功')
    fetchList()
  } catch (error) {
    handleApiError(error, { defaultMessage: '操作失败' })
  }
}

// 删除客服
const handleDelete = async (row) => {
  // 兼容不同的字段名：staffId 或 id
  const staffId = row.staffId || row.id
  if (!staffId) {
    ElMessage.error('无法获取客服ID')
    console.error('客服对象:', row)
    return
  }
  
  try {
    await ElMessageBox.confirm(
      `确定要删除客服"${row.staffName || '未知'}"吗？如果该客服有正在服务的会话，将无法删除。`,
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const res = await adminAPI.deleteCustomerServiceStaff(staffId)
    if (res.code === 200) {
      showSuccess('删除成功')
      fetchList()
    }
  } catch (error) {
    if (error !== 'cancel') {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }
}

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return
  
  // 新增时，检查是否已选择用户
  if (!formData.value.id && !formData.value.userId) {
    ElMessage.warning('请先选择用户')
    return
  }
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        formLoading.value = true
        
        if (formData.value.id) {
          // 更新客服
          const updateData = {
            staffName: formData.value.staffName,
            staffCode: formData.value.staffCode,
            department: formData.value.department,
            maxConcurrentSessions: formData.value.maxConcurrentSessions,
            status: formData.value.status
          }
          // 移除空值
          Object.keys(updateData).forEach(key => {
            if (updateData[key] === '' || updateData[key] === null || updateData[key] === undefined) {
              delete updateData[key]
            }
          })
          
          const res = await adminAPI.updateCustomerServiceStaff(formData.value.id, updateData)
          if (res.code === 200) {
            showSuccess('更新成功')
            formDialogVisible.value = false
            fetchList()
          }
        } else {
          // 创建客服
          const createData = {
            userId: formData.value.userId,
            staffName: formData.value.staffName,
            staffCode: formData.value.staffCode || undefined, // 空字符串转为undefined，让后端自动生成
            department: formData.value.department || undefined,
            maxConcurrentSessions: formData.value.maxConcurrentSessions || 5,
            status: formData.value.status || 'ACTIVE'
          }
          
          const res = await adminAPI.createCustomerServiceStaff(createData)
          if (res.code === 200) {
            showSuccess('创建成功')
            formDialogVisible.value = false
            // 清空表单和搜索状态
            userSearchKeyword.value = ''
            selectedUser.value = null
            fetchList()
          }
        }
      } catch (error) {
        handleApiError(error, { defaultMessage: '操作失败' })
      } finally {
        formLoading.value = false
      }
    }
  })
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

// 为客服添加用户信息
const enrichStaffWithUserInfo = async (staff) => {
  try {
    if (!staff.userId) return
    
    const res = await adminAPI.getUserDetail(staff.userId)
    if (res.code === 200 && res.data) {
      staff.userInfo = res.data
    }
  } catch (error) {
    // 静默失败，不影响客服列表显示
    console.warn('获取客服用户信息失败:', error)
  }
}

// 查看用户
const handleViewUser = (userId) => {
  if (!userId) {
    ElMessage.warning('用户ID不存在')
    return
  }
  // 跳转到用户管理页面并显示该用户详情
  router.push({
    path: '/admin/users/all',
    query: { userId, view: 'detail' }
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

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }

  .user-info-cell {
    .user-name {
      margin-bottom: 4px;
    }
    
    .user-meta {
      line-height: 1.5;
    }
  }

  // 用户选择器样式
  .user-option {
    padding: 8px 0;
    
    .user-option-main {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
      
      .user-name {
        font-weight: 500;
        color: #303133;
      }
      
      .user-id {
        font-size: 12px;
        color: #909399;
      }
    }
    
    .user-option-meta {
      font-size: 12px;
      color: #909399;
      display: flex;
      gap: 12px;
      
      .user-phone,
      .user-email {
        display: inline-block;
      }
    }
  }

  .selected-user-info {
    font-size: 13px;
    line-height: 1.5;
  }
}
</style>

