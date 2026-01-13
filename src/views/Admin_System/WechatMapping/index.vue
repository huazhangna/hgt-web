<template>
  <div class="wechat-mapping-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>企微用户映射管理</span>
          <div>
            <el-button type="info" @click="handleShowStats">统计信息</el-button>
            <el-button type="success" @click="handleBatchAdd">批量添加</el-button>
            <el-button type="primary" @click="handleAdd">新增映射</el-button>
            <el-button @click="handleRefresh">刷新</el-button>
          </div>
        </div>
      </template>

      <!-- 统计卡片 -->
      <div v-if="statsVisible" class="stats-cards">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-label">顾问总数</div>
            <div class="stat-value">{{ stats.totalConsultants || 0 }}</div>
          </div>
        </el-card>
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-label">已映射</div>
            <div class="stat-value success">{{ stats.mappedConsultants || 0 }}</div>
          </div>
        </el-card>
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-label">未映射</div>
            <div class="stat-value warning">{{ stats.unmappedConsultants || 0 }}</div>
          </div>
        </el-card>
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-label">映射率</div>
            <div class="stat-value">{{ (stats.mappingRate || 0).toFixed(2) }}%</div>
          </div>
        </el-card>
      </div>

      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input 
            v-model="searchForm.keyword" 
            placeholder="用户名/真实姓名/手机号/企微用户ID" 
            clearable
            style="width: 250px"
            @input="handleSearchInput"
            @clear="handleSearch"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 150px">
            <el-option label="全部" :value="null" />
            <el-option label="启用" :value="1" />
            <el-option label="禁用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="用户类型">
          <el-checkbox v-model="searchForm.consultantOnly">仅显示顾问用户</el-checkbox>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch" :loading="loading">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 批量操作栏 -->
      <transition name="fade">
        <div v-if="selectedRows.length > 0" class="batch-actions">
          <span>已选择 {{ selectedRows.length }} 项</span>
          <div>
            <el-button type="success" size="small" @click="handleBatchEnable">批量启用</el-button>
            <el-button type="warning" size="small" @click="handleBatchDisable">批量禁用</el-button>
            <el-button type="danger" size="small" @click="handleBatchDelete">批量删除</el-button>
          </div>
        </div>
      </transition>

      <!-- 数据表格 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="username" label="用户名" min-width="120" show-overflow-tooltip />
        <el-table-column prop="realName" label="真实姓名" min-width="100" show-overflow-tooltip />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="wechatUserId" label="企微用户ID" min-width="150" show-overflow-tooltip />
        <el-table-column prop="wechatName" label="企微用户名" min-width="120" show-overflow-tooltip />
        <el-table-column prop="isConsultant" label="是否顾问" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.isConsultant" type="success" size="small">是</el-tag>
            <el-tag v-else type="info" size="small">否</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
              {{ row.statusText }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180">
          <template #default="{ row }">
            <span v-if="row.createTime">{{ formatDateTime(row.createTime) }}</span>
            <span v-else>--</span>
          </template>
        </el-table-column>
        <el-table-column prop="updateTime" label="更新时间" width="180">
          <template #default="{ row }">
            <span v-if="row.updateTime">{{ formatDateTime(row.updateTime) }}</span>
            <span v-else>--</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button 
              :type="row.status === 1 ? 'danger' : 'success'" 
              link 
              size="small" 
              @click="handleToggleStatus(row)"
            >
              {{ row.status === 1 ? '禁用' : '启用' }}
            </el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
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
    <el-dialog 
      v-model="viewDialogVisible" 
      title="映射关系详情" 
      width="800px"
    >
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="映射ID">{{ currentRow.id }}</el-descriptions-item>
        <el-descriptions-item label="系统用户ID">{{ currentRow.userId }}</el-descriptions-item>
        <el-descriptions-item label="用户名">{{ currentRow.username || '--' }}</el-descriptions-item>
        <el-descriptions-item label="真实姓名">{{ currentRow.realName || '--' }}</el-descriptions-item>
        <el-descriptions-item label="昵称">{{ currentRow.nickname || '--' }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentRow.phone || '--' }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentRow.email || '--' }}</el-descriptions-item>
        <el-descriptions-item label="是否顾问">
          <el-tag v-if="currentRow.isConsultant" type="success" size="small">是</el-tag>
          <el-tag v-else type="info" size="small">否</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="企微用户ID">{{ currentRow.wechatUserId }}</el-descriptions-item>
        <el-descriptions-item label="企微用户名">{{ currentRow.wechatName || '--' }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow.status === 1 ? 'success' : 'danger'" size="small">
            {{ currentRow.statusText }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          <span v-if="currentRow.createTime">{{ formatDateTime(currentRow.createTime) }}</span>
          <span v-else>--</span>
        </el-descriptions-item>
        <el-descriptions-item label="更新时间">
          <span v-if="currentRow.updateTime">{{ formatDateTime(currentRow.updateTime) }}</span>
          <span v-else>--</span>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- 表单对话框 -->
    <el-dialog 
      v-model="formVisible" 
      :title="formMode === 'add' ? '新增映射关系' : '编辑映射关系'" 
      width="600px"
      @close="handleFormClose"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
        <el-form-item label="选择用户" prop="userId" v-if="formMode === 'add'">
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
                  <span v-if="item.realName" class="user-real-name">姓名: {{ item.realName }}</span>
                </div>
              </div>
            </template>
          </el-autocomplete>
          <div v-if="selectedUser" class="selected-user-info">
            <el-icon><Check /></el-icon>
            <span>已选择：{{ selectedUser.nickname || selectedUser.username || `用户${selectedUser.id}` }}</span>
            <span style="color: #909399; margin-left: 8px;">(ID: {{ selectedUser.id || selectedUser.userId }})</span>
            <span v-if="selectedUser.phone" style="color: #909399; margin-left: 8px;">手机: {{ selectedUser.phone }}</span>
          </div>
          <div class="form-tip">可通过用户名、昵称、手机号或邮箱搜索并选择用户</div>
        </el-form-item>
        <el-form-item v-else label="系统用户ID">
          <el-input :value="currentRow?.userId" disabled />
        </el-form-item>
        <el-form-item label="企微用户ID" prop="wechatUserId">
          <el-input 
            v-model="form.wechatUserId" 
            placeholder="请输入企业微信用户ID" 
          />
          <div class="form-tip">企业微信管理后台中用户的账号/用户ID</div>
        </el-form-item>
        <el-form-item label="企微用户名">
          <el-input 
            v-model="form.wechatName" 
            placeholder="请输入企业微信用户名（可选）" 
          />
          <div class="form-tip">可选，用于显示和识别</div>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm" :loading="formLoading">确定</el-button>
      </template>
    </el-dialog>

    <!-- 批量添加对话框 -->
    <el-dialog 
      v-model="batchFormVisible" 
      title="批量添加映射关系" 
      width="800px"
      @close="handleBatchFormClose"
    >
      <el-form :model="batchForm" ref="batchFormRef" label-width="120px">
        <el-form-item label="批量数据">
          <el-input 
            v-model="batchForm.data" 
            type="textarea" 
            :rows="10"
            placeholder="请输入批量数据，每行一条，格式：系统用户ID,企微用户ID,企微用户名（可选）&#10;示例：&#10;1,zhangsan,张三&#10;2,lisi,李四"
          />
          <div class="form-tip">
            每行一条数据，格式：系统用户ID,企微用户ID,企微用户名（可选）<br>
            示例：<br>
            1,zhangsan,张三<br>
            2,lisi,李四
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="batchFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitBatchForm" :loading="batchFormLoading">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'

const loading = ref(false)
const tableData = ref([])
const selectedRows = ref([])
const statsVisible = ref(false)
const stats = ref({})

// 搜索表单
const searchForm = reactive({
  keyword: '',
  status: null,
  consultantOnly: false
})

// 分页
const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 详情对话框
const viewDialogVisible = ref(false)
const currentRow = ref(null)

// 表单对话框
const formVisible = ref(false)
const formRef = ref(null)
const formLoading = ref(false)
const formMode = ref('add')
const form = reactive({
  userId: null,
  wechatUserId: '',
  wechatName: '',
  status: 1
})

// 用户搜索相关
const userSearchKeyword = ref('')
const userSearchLoading = ref(false)
const selectedUser = ref(null)

const rules = {
  userId: [
    { required: true, message: '请选择用户', trigger: 'change' },
    { validator: (rule, value, callback) => {
        if (!value || value === null) {
          callback(new Error('请选择用户'))
        } else {
          callback()
        }
      }, trigger: 'change' }
  ],
  wechatUserId: [
    { required: true, message: '请输入企微用户ID', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
}

// 批量添加对话框
const batchFormVisible = ref(false)
const batchFormRef = ref(null)
const batchFormLoading = ref(false)
const batchForm = reactive({
  data: ''
})

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.page,
      size: pagination.size,
      ...searchForm
    }
    
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    
    const res = await adminAPI.getWechatMappingList(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || []
      pagination.total = res.data?.total || 0
    } else {
      ElMessage.error(res.message || '获取数据失败')
    }
  } catch (error) {
    console.error('获取数据失败:', error)
    ElMessage.error('获取数据失败')
  } finally {
    loading.value = false
  }
}

// 获取统计信息
const fetchStats = async () => {
  try {
    const res = await adminAPI.getConsultantMappingStats()
    if (res.code === 200) {
      stats.value = res.data || {}
    }
  } catch (error) {
    console.error('获取统计信息失败:', error)
  }
}

// 搜索输入防抖
let searchTimer = null
const handleSearchInput = () => {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    pagination.page = 1
    fetchList()
  }, 500)
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  fetchList()
}

// 重置
const handleReset = () => {
  searchForm.keyword = ''
  searchForm.status = null
  searchForm.consultantOnly = false
  pagination.page = 1
  fetchList()
}

// 刷新
const handleRefresh = () => {
  fetchList()
  fetchStats()
}

// 显示统计信息
const handleShowStats = () => {
  statsVisible.value = !statsVisible.value
  if (statsVisible.value) {
    fetchStats()
  }
}

// 序号计算
const indexMethod = (index) => {
  return (pagination.page - 1) * pagination.size + index + 1
}

// 选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 分页变化
const handleSizeChange = (size) => {
  pagination.size = size
  pagination.page = 1
  fetchList()
}

const handlePageChange = (page) => {
  pagination.page = page
  fetchList()
}

// 查看详情
const handleView = (row) => {
  currentRow.value = row
  viewDialogVisible.value = true
}

// 新增
const handleAdd = () => {
  formMode.value = 'add'
  Object.assign(form, {
    userId: null,
    wechatUserId: '',
    wechatName: '',
    status: 1
  })
  formVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  formMode.value = 'edit'
  currentRow.value = row
  Object.assign(form, {
    wechatUserId: row.wechatUserId,
    wechatName: row.wechatName || '',
    status: row.status
  })
  formVisible.value = true
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该映射关系吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await adminAPI.deleteWechatMapping(row.id)
      if (res.code === 200) {
        ElMessage.success('删除成功')
        fetchList()
      } else {
        ElMessage.error(res.message || '删除失败')
      }
    } catch (error) {
      console.error('删除失败:', error)
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

// 切换状态
const handleToggleStatus = (row) => {
  const newStatus = row.status === 1 ? 0 : 1
  const action = newStatus === 1 ? '启用' : '禁用'
  
  ElMessageBox.confirm(`确定要${action}该映射关系吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await adminAPI.updateWechatMappingStatus(row.id, newStatus)
      if (res.code === 200) {
        ElMessage.success(`${action}成功`)
        fetchList()
      } else {
        ElMessage.error(res.message || `${action}失败`)
      }
    } catch (error) {
      console.error(`${action}失败:`, error)
      ElMessage.error(`${action}失败`)
    }
  }).catch(() => {})
}

// 批量启用
const handleBatchEnable = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要操作的数据')
    return
  }
  
  ElMessageBox.confirm(`确定要启用选中的 ${selectedRows.value.length} 条映射关系吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      let successCount = 0
      for (const row of selectedRows.value) {
        try {
          const res = await adminAPI.updateWechatMappingStatus(row.id, 1)
          if (res.code === 200) {
            successCount++
          }
        } catch (error) {
          console.error('启用失败:', error)
        }
      }
      ElMessage.success(`成功启用 ${successCount} 条`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      ElMessage.error('批量启用失败')
    }
  }).catch(() => {})
}

// 批量禁用
const handleBatchDisable = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要操作的数据')
    return
  }
  
  ElMessageBox.confirm(`确定要禁用选中的 ${selectedRows.value.length} 条映射关系吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      let successCount = 0
      for (const row of selectedRows.value) {
        try {
          const res = await adminAPI.updateWechatMappingStatus(row.id, 0)
          if (res.code === 200) {
            successCount++
          }
        } catch (error) {
          console.error('禁用失败:', error)
        }
      }
      ElMessage.success(`成功禁用 ${successCount} 条`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      ElMessage.error('批量禁用失败')
    }
  }).catch(() => {})
}

// 批量删除
const handleBatchDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要删除的数据')
    return
  }
  
  ElMessageBox.confirm(`确定要删除选中的 ${selectedRows.value.length} 条映射关系吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const ids = selectedRows.value.map(row => row.id)
      const res = await adminAPI.batchDeleteWechatMapping(ids)
      if (res.code === 200) {
        ElMessage.success(`成功删除 ${res.data?.successCount || 0} 条`)
        selectedRows.value = []
        fetchList()
      } else {
        ElMessage.error(res.message || '批量删除失败')
      }
    } catch (error) {
      console.error('批量删除失败:', error)
      ElMessage.error('批量删除失败')
    }
  }).catch(() => {})
}

// 批量添加
const handleBatchAdd = () => {
  batchForm.data = ''
  batchFormVisible.value = true
}

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      formLoading.value = true
      
      if (formMode.value === 'add') {
        const res = await adminAPI.createWechatMapping(form)
        if (res.code === 200) {
          ElMessage.success('创建成功')
          formVisible.value = false
          fetchList()
        } else {
          ElMessage.error(res.message || '创建失败')
        }
      } else {
        const res = await adminAPI.updateWechatMapping(currentRow.value.id, form)
        if (res.code === 200) {
          ElMessage.success('更新成功')
          formVisible.value = false
          fetchList()
        } else {
          ElMessage.error(res.message || '更新失败')
        }
      }
    } catch (error) {
      console.error('提交表单失败:', error)
      ElMessage.error('操作失败')
    } finally {
      formLoading.value = false
    }
  })
}

// 提交批量表单
const submitBatchForm = async () => {
  if (!batchFormRef.value) return
  
  if (!batchForm.data || !batchForm.data.trim()) {
    ElMessage.warning('请输入批量数据')
    return
  }
  
  try {
    batchFormLoading.value = true
    
    // 解析批量数据
    const lines = batchForm.data.trim().split('\n').filter(line => line.trim())
    const mappings = []
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()
      const parts = line.split(',').map(p => p.trim())
      
      if (parts.length < 2) {
        ElMessage.error(`第 ${i + 1} 行数据格式错误，至少需要：系统用户ID,企微用户ID`)
        return
      }
      
      const userId = parseInt(parts[0])
      if (isNaN(userId) || userId <= 0) {
        ElMessage.error(`第 ${i + 1} 行系统用户ID格式错误`)
        return
      }
      
      mappings.push({
        userId: userId,
        wechatUserId: parts[1],
        wechatName: parts[2] || '',
        status: 1
      })
    }
    
    if (mappings.length === 0) {
      ElMessage.warning('没有有效的数据')
      return
    }
    
    const res = await adminAPI.batchCreateWechatMapping({ mappings })
    if (res.code === 200) {
      ElMessage.success(`成功创建 ${res.data?.successCount || 0} 条映射关系`)
      batchFormVisible.value = false
      fetchList()
    } else {
      ElMessage.error(res.message || '批量创建失败')
    }
  } catch (error) {
    console.error('批量创建失败:', error)
    ElMessage.error('批量创建失败')
  } finally {
    batchFormLoading.value = false
  }
}

// 搜索用户（用于自动完成）
const searchUsers = async (queryString, cb) => {
  if (!queryString || queryString.trim() === '' || queryString.trim().length < 1) {
    cb([])
    return
  }
  
  try {
    userSearchLoading.value = true
    const res = await adminAPI.getUserList({
      keyword: queryString.trim(),
      page: 1,
      size: 20
    })
    
    if (res.code === 200 && res.data) {
      const users = res.data.items || res.data.records || []
      
      // 格式化用户数据，添加显示文本
      const formattedUsers = users.map(user => {
        const userId = user.userId || user.id
        const displayName = user.nickname || user.username || `用户${userId}`
        const meta = []
        if (user.phone) meta.push(`手机: ${user.phone}`)
        if (user.email) meta.push(`邮箱: ${user.email}`)
        if (user.realName) meta.push(`姓名: ${user.realName}`)
        
        return {
          ...user,
          id: userId,
          userId: userId,
          displayText: `${displayName} (ID: ${userId})${meta.length > 0 ? ' - ' + meta.join(', ') : ''}`
        }
      })
      
      cb(formattedUsers)
    } else {
      cb([])
    }
  } catch (error) {
    console.error('搜索用户失败:', error)
    cb([])
  } finally {
    userSearchLoading.value = false
  }
}

// 选择用户
const handleUserSelect = (user) => {
  selectedUser.value = user
  form.userId = user.id || user.userId
  // 如果用户有真实姓名，可以自动填充到企微用户名
  if (!form.wechatName && user.realName) {
    form.wechatName = user.realName
  }
  userSearchKeyword.value = user.nickname || user.username || `用户${user.id}`
}

// 清空用户搜索
const handleClearUserSearch = () => {
  selectedUser.value = null
  form.userId = null
  userSearchKeyword.value = ''
}

// 表单关闭
const handleFormClose = () => {
  formRef.value?.resetFields()
  currentRow.value = null
  userSearchKeyword.value = ''
  selectedUser.value = null
}

// 批量表单关闭
const handleBatchFormClose = () => {
  batchForm.data = ''
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '--'
  return dayjs(dateTime).format('YYYY-MM-DD HH:mm:ss')
}

onMounted(() => {
  fetchList()
  fetchStats()
})
</script>

<style lang="scss" scoped>
.wechat-mapping-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .stats-cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 20px;
    
    .stat-item {
      text-align: center;
      
      .stat-label {
        font-size: 14px;
        color: #909399;
        margin-bottom: 8px;
      }
      
      .stat-value {
        font-size: 24px;
        font-weight: bold;
        color: #303133;
        
        &.success {
          color: #67c23a;
        }
        
        &.warning {
          color: #e6a23c;
        }
      }
    }
  }
  
  .search-form {
    margin-bottom: 20px;
  }
  
  .batch-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background-color: #f5f7fa;
    border-radius: 4px;
    margin-bottom: 16px;
    
    span {
      color: #606266;
      font-size: 14px;
    }
  }
  
  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  
  .form-tip {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
    line-height: 1.5;
  }
  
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
      display: flex;
      gap: 12px;
      font-size: 12px;
      color: #909399;
      
      .user-phone,
      .user-email,
      .user-real-name {
        flex-shrink: 0;
      }
    }
  }
  
  .selected-user-info {
    display: flex;
    align-items: center;
    margin-top: 8px;
    padding: 8px 12px;
    background: #f0f9ff;
    border: 1px solid #b3d8ff;
    border-radius: 4px;
    font-size: 14px;
    color: #303133;
    
    .el-icon {
      color: #67c23a;
      margin-right: 6px;
    }
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

