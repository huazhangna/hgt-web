<template>
  <div class="user-list-management" v-if="config && config.title">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>{{ config.title }}</span>
          <div class="header-actions">
            <el-button type="success" @click="handleExport">导出</el-button>
            <el-button type="primary" @click="handleRefresh">刷新</el-button>
          </div>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form" v-if="config && config.searchFields">
        <el-form-item 
          v-for="field in config.searchFields" 
          :key="field.key" 
          :label="field.label"
        >
          <el-input 
            v-if="field.type === 'input'"
            v-model="searchForm[field.key]" 
            :placeholder="field.placeholder" 
            clearable
            @input="handleSearchInput"
            @clear="handleSearch"
          />
          <el-select 
            v-else-if="field.type === 'select'"
            v-model="searchForm[field.key]" 
            :placeholder="field.placeholder || '请选择'" 
            clearable
          >
            <el-option 
              v-for="option in field.options" 
              :key="option.value" 
              :label="option.label" 
              :value="option.value" 
            />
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
        <el-table-column 
          v-for="column in (config && config.tableColumns ? config.tableColumns : [])" 
          :key="column.prop || column.label"
          :prop="column.prop" 
          :label="column.label" 
          :width="column.width"
          :sortable="column.sortable ? 'custom' : false"
          :show-overflow-tooltip="column.showOverflowTooltip"
        >
          <template #default="{ row }">
            <span 
              v-if="column.prop === 'hasResume' && column.render"
              @click="handleResumeStatusClick(row)"
              style="cursor: pointer;"
            >
              <component :is="column.render(row)" />
            </span>
            <component v-else-if="column.render" :is="column.render(row)" />
            <span v-else-if="column.formatter">{{ column.formatter(row[column.prop], row) }}</span>
            <span v-else>{{ row[column.prop] }}</span>
          </template>
        </el-table-column>
        <el-table-column 
          v-if="config.showOperations !== false"
          label="操作" 
          :width="config.operationWidth || 280" 
          fixed="right"
        >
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
            <el-dropdown 
              v-if="config.extraActions && config.extraActions.length > 0"
              @command="(cmd) => handleExtraAction(cmd, row)"
            >
              <el-button type="text">
                更多 <el-icon><ArrowDown /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item 
                    v-for="action in config.extraActions" 
                    :key="action.command"
                    :command="action.command"
                  >
                    {{ action.label }}
                  </el-dropdown-item>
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

    <!-- 详情对话框 -->
    <el-dialog 
      v-if="config.showDetailDialog"
      v-model="viewDialogVisible" 
      :title="config.detailDialogTitle || '用户详情'" 
      width="800px"
    >
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item 
          v-for="item in config.detailFields" 
          :key="item.key"
          :label="item.label"
        >
          <component v-if="item.render" :is="item.render(currentRow)" />
          <span v-else-if="item.formatter">{{ item.formatter(currentRow[item.key], currentRow) }}</span>
          <span v-else>{{ currentRow[item.key] || '-' }}</span>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- 编辑对话框 -->
    <el-dialog 
      v-if="config.showEditDialog"
      v-model="editDialogVisible" 
      :title="config.editDialogTitle || '编辑用户'" 
      width="600px"
    >
      <el-form 
        :model="editForm" 
        :rules="editRules" 
        ref="editFormRef" 
        label-width="100px"
        v-if="editForm"
      >
        <el-form-item 
          v-for="field in config.editFields" 
          :key="field.key"
          :label="field.label" 
          :prop="field.key"
        >
          <el-input 
            v-if="field.type === 'input'"
            v-model="editForm[field.key]" 
            :placeholder="field.placeholder" 
          />
          <el-switch 
            v-else-if="field.type === 'switch'"
            v-model="editForm[field.key]" 
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitEdit" :loading="submitting">确定</el-button>
      </template>
    </el-dialog>

    <!-- 密码重置对话框 -->
    <el-dialog 
      v-model="resetPasswordDialogVisible" 
      title="重置密码" 
      width="500px"
    >
      <el-form 
        :model="resetPasswordForm" 
        :rules="resetPasswordRules" 
        ref="resetPasswordFormRef" 
        label-width="100px"
      >
        <el-form-item label="新密码" prop="newPassword">
          <el-input 
            v-model="resetPasswordForm.newPassword" 
            type="password"
            placeholder="请输入新密码（6-22位，支持字母、数字和特殊字符）"
            show-password
            clearable
          />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input 
            v-model="resetPasswordForm.confirmPassword" 
            type="password"
            placeholder="请再次输入新密码"
            show-password
            clearable
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="resetPasswordDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitResetPassword" :loading="resetPasswordLoading">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch, h, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox, ElTag } from 'element-plus'
import { ArrowDown } from '@element-plus/icons-vue'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const props = defineProps({
  config: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.title && value.searchFields && value.tableColumns && value.apiParam
    }
  }
})

const emit = defineEmits(['view-resume', 'view-company'])

const router = useRouter()

const loading = ref(false)
const batchLoading = ref(false)
const submitting = ref(false)
const tableData = ref([])
const selectedRows = ref([])
const viewDialogVisible = ref(false)
const editDialogVisible = ref(false)
const currentRow = ref(null)
const editFormRef = ref(null)
const editForm = ref(null)

// 密码重置相关
const resetPasswordDialogVisible = ref(false)
const resetPasswordLoading = ref(false)
const resetPasswordFormRef = ref(null)
const resetPasswordForm = reactive({
  newPassword: '',
  confirmPassword: ''
})
const resetPasswordUserId = ref(null)

// 密码验证规则
const validateConfirmPassword = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请再次输入密码'))
  } else if (value !== resetPasswordForm.newPassword) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const resetPasswordRules = {
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 22, message: '密码长度在 6 到 22 个字符', trigger: 'blur' },
    { pattern: /^[A-Za-z0-9_*&$#@]{6,22}$/, message: '密码只能包含字母、数字和特殊字符(_*&$#@)', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

// 初始化搜索表单
const initSearchForm = () => {
  if (!props.config || !props.config.searchFields) {
    console.warn('UserList: config or searchFields is missing, using empty form', props.config)
    return {}
  }
  const form = {}
  props.config.searchFields.forEach(field => {
    form[field.key] = field.defaultValue !== undefined ? field.defaultValue : (field.type === 'select' ? null : '')
  })
  // 添加 API 参数（必须保留）
  if (props.config.apiParam) {
    Object.assign(form, props.config.apiParam)
  }
  return form
}

// 使用 computed 确保配置变化时重新初始化
const searchForm = reactive(initSearchForm())

// 监听配置变化，重新初始化表单
watch(() => props.config, (newConfig) => {
  if (newConfig && newConfig.searchFields) {
    const newForm = initSearchForm()
    Object.keys(newForm).forEach(key => {
      searchForm[key] = newForm[key]
    })
    // 添加新字段
    Object.keys(newForm).forEach(key => {
      if (!(key in searchForm)) {
        searchForm[key] = newForm[key]
      }
    })
  }
}, { immediate: false, deep: true })

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const sortParams = ref({
  prop: null,
  order: null
})

// 编辑表单验证规则
const editRules = computed(() => {
  const rules = {}
  if (props.config.editFields) {
    props.config.editFields.forEach(field => {
      if (field.required) {
        rules[field.key] = [
          { required: true, message: field.message || `请输入${field.label}`, trigger: 'blur' }
        ]
      }
    })
  }
  return rules
})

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

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      ...searchForm
    }
    
    // 保留 API 参数（role 或 userType）
    const apiParamKeys = Object.keys(props.config.apiParam || {})
    
    // 移除空值（但保留 API 参数）
    Object.keys(params).forEach(key => {
      if (!apiParamKeys.includes(key) && (params[key] === '' || params[key] === null || params[key] === undefined)) {
        delete params[key]
      }
    })
    
    // 添加排序参数
    if (sortParams.value.prop) {
      params.sortBy = sortParams.value.prop
      params.sortOrder = sortParams.value.order === 'ascending' ? 'asc' : 'desc'
    }
    
    const res = await adminAPI.getUserList(params)
    if (res.code === 200) {
      const items = res.data?.items || res.data?.records || []
      // 确保每个数据项都有 id 字段（兼容 userId 和 id）
      // AdminUserVO 返回的是 userId，需要映射为 id 以兼容现有代码
      tableData.value = items.map(item => ({
        ...item,
        id: item.userId || item.id,
        // 兼容字段名：status 和 enabled
        enabled: item.status === 1 || item.status === '1' || item.enabled === true || item.enabled === 'true',
        // 兼容字段名：createTime 和 registerTime
        registerTime: item.createTime || item.registerTime
      }))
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
  const resetForm = initSearchForm()
  Object.keys(resetForm).forEach(key => {
    searchForm[key] = resetForm[key]
  })
  sortParams.value = { prop: null, order: null }
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchList()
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

// 选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 清除选择
const handleClearSelection = () => {
  selectedRows.value = []
}

// 处理简历状态点击
const handleResumeStatusClick = (row) => {
  emit('view-resume', row)
}

// 查看详情
const handleView = async (row) => {
  const userId = row.userId || row.id
  if (props.config.onView) {
    props.config.onView(row, userId, router)
  } else if (props.config.showDetailDialog) {
    try {
      const res = await adminAPI.getUserDetail(userId)
      if (res.code === 200 && res.data) {
        currentRow.value = res.data
        viewDialogVisible.value = true
      }
    } catch (error) {
      handleApiError(error, { defaultMessage: '获取详情失败' })
    }
  } else {
    // 默认跳转到详情页
    router.push(`${props.config.detailPath}/${userId}`)
  }
}

// 编辑
const handleEdit = async (row) => {
  const userId = row.userId || row.id
  if (props.config.onEdit) {
    props.config.onEdit(row, userId)
  } else if (props.config.showEditDialog) {
    try {
      const res = await adminAPI.getUserDetail(userId)
      if (res.code === 200 && res.data) {
        const data = res.data
        const form = {}
        props.config.editFields.forEach(field => {
          form[field.key] = data[field.key] !== undefined ? data[field.key] : field.defaultValue
        })
        form.id = data.userId || data.id
        editForm.value = form
        editDialogVisible.value = true
      }
    } catch (error) {
      handleApiError(error, { defaultMessage: '获取详情失败' })
    }
  } else {
    // 默认使用 prompt
    ElMessageBox.prompt('编辑用户信息', '编辑用户', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      inputType: 'textarea',
      inputPlaceholder: '请输入备注信息（可选）'
    }).then(async ({ value }) => {
      try {
        await adminAPI.updateUserInfo(userId, { remark: value || '' })
        ElMessage.success('更新成功')
        fetchList()
      } catch (error) {
        handleApiError(error, { defaultMessage: '更新失败' })
      }
    }).catch(() => {})
  }
}

// 提交编辑
const handleSubmitEdit = async () => {
  if (!editFormRef.value) return
  
  await editFormRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      submitting.value = true
      const userId = editForm.value.id
      await adminAPI.updateUserInfo(userId, editForm.value)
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

// 切换状态
const handleToggleStatus = async (row) => {
  try {
    const userId = row.userId || row.id
    await adminAPI.updateUserStatus(userId, !row.enabled)
    ElMessage.success(row.enabled ? '禁用成功' : '启用成功')
    fetchList()
  } catch (error) {
    handleApiError(error, { defaultMessage: '操作失败' })
  }
}

// 批量启用
const handleBatchEnable = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要操作的用户')
    return
  }
  try {
    batchLoading.value = true
    const ids = selectedRows.value.map(row => row.userId || row.id)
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
      const ids = selectedRows.value.map(row => row.userId || row.id)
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

// 额外操作
const handleExtraAction = async (command, row) => {
  const userId = row.userId || row.id
  if (props.config.onExtraAction) {
    props.config.onExtraAction(command, row, userId, fetchList)
  } else {
    // 默认处理
    if (command === 'resetPassword') {
      // 打开密码重置对话框
      resetPasswordUserId.value = userId
      resetPasswordForm.newPassword = ''
      resetPasswordForm.confirmPassword = ''
      resetPasswordDialogVisible.value = true
      // 等待DOM更新后清除表单验证状态
      await nextTick()
      if (resetPasswordFormRef.value) {
        resetPasswordFormRef.value.clearValidate()
        }
    } else if (command === 'deactivate') {
      ElMessageBox.confirm('确定要注销该用户账号吗？此操作不可恢复。', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        inputPlaceholder: '请输入注销原因'
      }).then(async ({ value }) => {
        try {
          await adminAPI.deactivateUser(userId, { reason: value || '管理员注销' })
          ElMessage.success('账号注销成功')
          fetchList()
        } catch (error) {
          ElMessage.error('账号注销失败')
        }
      }).catch(() => {})
    }
  }
}

// 提交密码重置
const handleSubmitResetPassword = async () => {
  if (!resetPasswordFormRef.value) return
  
  try {
    await resetPasswordFormRef.value.validate()
    resetPasswordLoading.value = true
    
    await adminAPI.resetUserPassword(resetPasswordUserId.value, {
      newPassword: resetPasswordForm.newPassword,
      confirmPassword: resetPasswordForm.confirmPassword
    })
    
    ElMessage.success('密码重置成功')
    resetPasswordDialogVisible.value = false
    resetPasswordForm.newPassword = ''
    resetPasswordForm.confirmPassword = ''
  } catch (error) {
    if (error !== false) { // 表单验证失败时 error 为 false
      handleApiError(error, { defaultMessage: '密码重置失败' })
    }
  } finally {
    resetPasswordLoading.value = false
  }
}

// 导出
const handleExport = async () => {
  try {
    loading.value = true
    const params = { ...searchForm }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const blob = await adminAPI.exportUserList(params)
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${props.config.exportFileName || '用户列表'}_${new Date().toISOString().split('T')[0]}.xlsx`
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
  // 确保配置已加载
  if (!props.config) {
    console.error('UserList: config prop is missing')
    return
  }
  if (!props.config.searchFields) {
    console.error('UserList: config.searchFields is missing', props.config)
    return
  }
  if (!props.config.tableColumns) {
    console.error('UserList: config.tableColumns is missing', props.config)
    return
  }
  if (!props.config.apiParam) {
    console.warn('UserList: config.apiParam is missing, API calls may fail', props.config)
  }
  console.log('UserList: Config loaded successfully', {
    title: props.config.title,
    searchFieldsCount: props.config.searchFields?.length,
    tableColumnsCount: props.config.tableColumns?.length,
    apiParam: props.config.apiParam
  })
  fetchList()
})
</script>

<style lang="scss" scoped>
.user-list-management {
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

