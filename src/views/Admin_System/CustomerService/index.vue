<template>
  <div class="customer-service-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>客服管理</span>
          <el-button type="primary" @click="handleAdd">新增客服</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 150px">
            <el-option label="启用" value="active" />
            <el-option label="禁用" value="inactive" />
          </el-select>
        </el-form-item>
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="用户名/昵称/手机号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 数据表格 -->
      <el-table v-loading="loading" :data="tableData" border style="width: 100%" empty-text="暂无数据">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="nickname" label="昵称" width="120" />
        <el-table-column prop="avatar" label="头像" width="80">
          <template #default="{ row }">
            <el-avatar :src="row.avatar" :size="40" />
          </template>
        </el-table-column>
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="email" label="邮箱" width="180" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'danger'">
              {{ row.status === 'active' ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="maxConcurrentChats" label="最大并发数" width="120" />
        <el-table-column prop="currentChatCount" label="当前服务数" width="120" />
        <el-table-column prop="totalServedUsers" label="总服务用户" width="120" />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button type="warning" link @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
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

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="客服详情" width="600px">
      <div v-if="currentDetail" class="detail-content">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="ID">{{ currentDetail.id }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="currentDetail.status === 'active' ? 'success' : 'danger'">
              {{ currentDetail.status === 'active' ? '启用' : '禁用' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="用户名">{{ currentDetail.username }}</el-descriptions-item>
          <el-descriptions-item label="昵称">{{ currentDetail.nickname }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ currentDetail.phone || '-' }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ currentDetail.email || '-' }}</el-descriptions-item>
          <el-descriptions-item label="最大并发数">{{ currentDetail.maxConcurrentChats || 0 }}</el-descriptions-item>
          <el-descriptions-item label="当前服务数">{{ currentDetail.currentChatCount || 0 }}</el-descriptions-item>
          <el-descriptions-item label="总服务用户">{{ currentDetail.totalServedUsers || 0 }}</el-descriptions-item>
          <el-descriptions-item label="平均响应时间">{{ currentDetail.avgResponseTime || 0 }}ms</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ currentDetail.createTime }}</el-descriptions-item>
          <el-descriptions-item label="更新时间">{{ currentDetail.updateTime }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>

    <!-- 添加/编辑对话框 -->
    <el-dialog 
      v-model="formDialogVisible" 
      :title="formMode === 'add' ? '新增客服' : '编辑客服'" 
      width="600px"
    >
      <el-form :model="formData" :rules="formRules" ref="formRef" label-width="100px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" :disabled="formMode === 'edit'" />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="formData.nickname" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <el-input v-model="formData.avatar" placeholder="请输入头像URL" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="启用" value="active" />
            <el-option label="禁用" value="inactive" />
          </el-select>
        </el-form-item>
        <el-form-item label="最大并发数" prop="maxConcurrentChats">
          <el-input-number v-model="formData.maxConcurrentChats" :min="1" :max="100" style="width: 100%" />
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
import { ElMessage, ElMessageBox } from 'element-plus'

const loading = ref(false)
const tableData = ref([])
const searchForm = ref({
  status: '',
  keyword: ''
})

const pagination = ref({
  page: 1,
  count: 10,
  total: 0
})

// 详情对话框
const detailDialogVisible = ref(false)
const currentDetail = ref(null)

// 表单对话框
const formDialogVisible = ref(false)
const formRef = ref(null)
const formLoading = ref(false)
const formMode = ref('add') // 'add' | 'edit'
const formData = ref({
  username: '',
  nickname: '',
  avatar: '',
  phone: '',
  email: '',
  status: 'active',
  maxConcurrentChats: 5
})
const currentEditId = ref(null)

const formRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  maxConcurrentChats: [{ required: true, message: '请输入最大并发数', trigger: 'blur' }]
}

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      count: pagination.value.count,
      ...searchForm.value
    }
    // 清理空值参数
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getCustomerServiceList(params)
    if (res.code === 200) {
      // 后端返回的字段是 items，不是 list
      tableData.value = res.data?.items || res.data?.list || []
      pagination.value.total = res.data?.total || 0
      // 格式化日期
      tableData.value.forEach(item => {
        if (item.createTime) {
          item.createTime = formatDateTime(item.createTime)
        }
        if (item.updateTime) {
          item.updateTime = formatDateTime(item.updateTime)
        }
      })
      if (tableData.value.length === 0) {
        ElMessage.info('暂无数据')
      }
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
  if (!dateTime) return ''
  const date = new Date(dateTime)
  if (isNaN(date.getTime())) return dateTime
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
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
    keyword: ''
  }
  handleSearch()
}

// 查看详情
const handleView = async (row) => {
  try {
    const res = await adminAPI.getCustomerServiceDetail(row.id)
    if (res.code === 200) {
      currentDetail.value = res.data
      detailDialogVisible.value = true
    }
  } catch (error) {
    ElMessage.error('获取详情失败')
  }
}

// 新增
const handleAdd = () => {
  formMode.value = 'add'
  formData.value = {
    username: '',
    nickname: '',
    avatar: '',
    phone: '',
    email: '',
    status: 'active',
    maxConcurrentChats: 5
  }
  formDialogVisible.value = true
}

// 编辑
const handleEdit = async (row) => {
  try {
    const res = await adminAPI.getCustomerServiceDetail(row.id)
    if (res.code === 200) {
      formMode.value = 'edit'
      currentEditId.value = row.id
      formData.value = {
        username: res.data.username,
        nickname: res.data.nickname,
        avatar: res.data.avatar || '',
        phone: res.data.phone || '',
        email: res.data.email || '',
        status: res.data.status,
        maxConcurrentChats: res.data.maxConcurrentChats || 5
      }
      formDialogVisible.value = true
    }
  } catch (error) {
    ElMessage.error('获取详情失败')
  }
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该客服吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteCustomerService(row.id)
      ElMessage.success('删除成功')
      fetchList()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        formLoading.value = true
        if (formMode.value === 'add') {
          const res = await adminAPI.addCustomerService(formData.value)
          if (res.code === 200) {
            ElMessage.success('添加成功')
            formDialogVisible.value = false
            fetchList()
          }
        } else {
          const res = await adminAPI.updateCustomerService(currentEditId.value, formData.value)
          if (res.code === 200) {
            ElMessage.success('更新成功')
            formDialogVisible.value = false
            fetchList()
          }
        }
      } catch (error) {
        ElMessage.error(formMode.value === 'add' ? '添加失败' : '更新失败')
      } finally {
        formLoading.value = false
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

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.customer-service-management {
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
}
</style>
