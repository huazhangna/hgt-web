<template>
  <div class="path-role-mapping-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>路径角色映射管理</span>
          <div>
            <el-button type="info" @click="handleRefreshCache" :loading="cacheLoading">
              刷新缓存
            </el-button>
            <el-button type="primary" @click="handleAdd">新增映射</el-button>
          </div>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="路径模式">
          <el-input 
            v-model="searchForm.pathPattern" 
            placeholder="请输入路径模式" 
            clearable 
            style="width: 200px" 
          />
        </el-form-item>
        <el-form-item label="HTTP方法">
          <el-select 
            v-model="searchForm.httpMethod" 
            placeholder="请选择HTTP方法" 
            clearable 
            style="width: 150px"
          >
            <el-option label="所有方法" value="" />
            <el-option label="GET" value="GET" />
            <el-option label="POST" value="POST" />
            <el-option label="PUT" value="PUT" />
            <el-option label="DELETE" value="DELETE" />
            <el-option label="PATCH" value="PATCH" />
          </el-select>
        </el-form-item>
        <el-form-item label="允许的角色">
          <el-select 
            v-model="searchForm.roleCode" 
            placeholder="请选择角色" 
            clearable 
            style="width: 150px"
          >
            <el-option 
              v-for="role in roles" 
              :key="role.id"
              :label="role.roleName" 
              :value="role.roleCode" 
            />
          </el-select>
        </el-form-item>
        <el-form-item label="匹配类型">
          <el-select 
            v-model="searchForm.matchType" 
            placeholder="请选择匹配类型" 
            clearable 
            style="width: 150px"
          >
            <el-option label="前缀匹配" :value="1" />
            <el-option label="精确匹配" :value="2" />
            <el-option label="正则匹配" :value="3" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select 
            v-model="searchForm.status" 
            placeholder="请选择状态" 
            clearable 
            style="width: 120px"
          >
            <el-option label="启用" :value="1" />
            <el-option label="禁用" :value="0" />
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
        <el-table-column prop="pathPattern" label="路径模式" min-width="250" show-overflow-tooltip />
        <el-table-column prop="httpMethod" label="HTTP方法" width="120">
          <template #default="{ row }">
            <el-tag v-if="row.httpMethod" type="info">{{ row.httpMethod }}</el-tag>
            <el-tag v-else type="success">所有方法</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="roleCodes" label="允许的角色" min-width="200">
          <template #default="{ row }">
            <div v-if="row.roleCodes && row.roleCodes.length > 0">
              <el-tag 
                v-for="roleCode in row.roleCodes" 
                :key="roleCode"
                :type="getRoleTagType(roleCode)"
                style="margin-right: 4px; margin-bottom: 4px"
              >
                {{ getRoleName(roleCode) }}
            </el-tag>
            </div>
            <span v-else class="text-gray">无限制</span>
          </template>
        </el-table-column>
        <el-table-column prop="priority" label="优先级" width="100" sortable />
        <el-table-column prop="matchType" label="匹配类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getMatchTypeTagType(row.matchType)">
              {{ getMatchTypeName(row.matchType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="{ row }">
            <el-button type="warning" link @click="handleEdit(row)">编辑</el-button>
            <el-button 
              :type="row.status === 1 ? 'danger' : 'success'" 
              link 
              @click="handleToggleStatus(row)"
            >
              {{ row.status === 1 ? '禁用' : '启用' }}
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

    <!-- 添加/编辑对话框 -->
    <el-dialog 
      v-model="formDialogVisible" 
      :title="formMode === 'add' ? '新增路径角色映射' : '编辑路径角色映射'" 
      width="700px"
    >
      <el-form 
        ref="formRef" 
        :model="formData" 
        :rules="formRules" 
        label-width="120px"
      >
        <el-form-item label="路径模式" prop="pathPattern">
          <el-input 
            v-model="formData.pathPattern" 
            placeholder="请输入路径模式，如 /api/v1/admin" 
          />
          <div class="form-tip">支持前缀匹配、精确匹配或正则匹配</div>
        </el-form-item>
        <el-form-item label="HTTP方法" prop="httpMethod">
          <el-select 
            v-model="formData.httpMethod" 
            placeholder="请选择HTTP方法（留空表示所有方法）" 
            clearable
            style="width: 100%"
          >
            <el-option label="所有方法" value="" />
            <el-option label="GET" value="GET" />
            <el-option label="POST" value="POST" />
            <el-option label="PUT" value="PUT" />
            <el-option label="DELETE" value="DELETE" />
            <el-option label="PATCH" value="PATCH" />
          </el-select>
        </el-form-item>
        <el-form-item label="允许的角色" prop="roleCodes">
          <el-select 
            v-model="formData.roleCodes" 
            multiple
            placeholder="请选择允许的角色（可多选，留空表示无限制）" 
            style="width: 100%"
            clearable
          >
            <el-option 
              v-for="role in roles" 
              :key="role.id"
              :label="role.roleName" 
              :value="role.roleCode" 
            />
          </el-select>
          <div class="form-tip">可多选多个角色，留空表示所有已登录用户都可以访问</div>
        </el-form-item>
        <el-form-item label="优先级" prop="priority">
          <el-input-number 
            v-model="formData.priority" 
            :min="0" 
            :max="1000" 
            style="width: 100%" 
          />
          <div class="form-tip">数字越大优先级越高，范围：0-1000</div>
        </el-form-item>
        <el-form-item label="匹配类型" prop="matchType">
          <el-radio-group v-model="formData.matchType">
            <el-radio :label="1">前缀匹配</el-radio>
            <el-radio :label="2">精确匹配</el-radio>
            <el-radio :label="3">正则匹配</el-radio>
          </el-radio-group>
          <div class="form-tip">
            前缀匹配：路径以该模式开头；精确匹配：路径完全相等；正则匹配：使用正则表达式
          </div>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input 
            v-model="formData.description" 
            type="textarea" 
            :rows="3" 
            placeholder="请输入描述说明（可选）" 
          />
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
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { adminAPI } from '@/apis/admin'

// 响应式数据
const loading = ref(false)
const cacheLoading = ref(false)
const formLoading = ref(false)
const tableData = ref([])
const formDialogVisible = ref(false)
const formMode = ref('add') // 'add' | 'edit'
const currentEditId = ref(null)
const formRef = ref(null)
const roles = ref([]) // 角色列表

// 搜索表单
const searchForm = reactive({
  pathPattern: '',
  httpMethod: '',
  roleCode: '',
  matchType: null,
  status: null
})

// 分页
const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 表单数据
const formData = reactive({
  pathPattern: '',
  httpMethod: '',
  roleCodes: [],
  priority: 100,
  matchType: 1,
  status: 1,
  description: ''
})

// 表单验证规则
const formRules = {
  pathPattern: [
    { required: true, message: '请输入路径模式', trigger: 'blur' }
  ],
  priority: [
    { required: true, message: '请输入优先级', trigger: 'blur' },
    { type: 'number', min: 0, max: 1000, message: '优先级范围：0-1000', trigger: 'blur' }
  ],
  matchType: [
    { required: true, message: '请选择匹配类型', trigger: 'change' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
}

// 获取角色标签类型
const getRoleTagType = (role) => {
  const map = {
    'ADMIN': 'primary',
    'SUPER_ADMIN': 'danger',
    'JOBSEEKER': 'success',
    'RECRUITER': 'warning',
    'SUPPORT': 'info'
  }
  return map[role] || 'info'
}

// 获取角色名称
const getRoleName = (roleCode) => {
  if (!roleCode) return ''
  const role = roles.value.find(r => r.roleCode === roleCode)
  return role ? role.roleName : roleCode
}

// 获取匹配类型标签类型
const getMatchTypeTagType = (type) => {
  const map = {
    1: 'primary',
    2: 'success',
    3: 'warning'
  }
  return map[type] || 'info'
}

// 获取匹配类型名称
const getMatchTypeName = (type) => {
  const map = {
    1: '前缀匹配',
    2: '精确匹配',
    3: '正则匹配'
  }
  return map[type] || '未知'
}

// 获取角色列表
const fetchRoles = async () => {
  try {
    const res = await adminAPI.getPathRoleMappingRoles()
    if (res?.code === 200 || res?.data?.code === 200) {
      roles.value = res.data?.data || res.data || []
    } else {
      roles.value = []
    }
  } catch (error) {
    console.error('获取角色列表失败:', error)
    roles.value = []
  }
}

// 获取列表数据
const fetchList = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      size: pagination.size,
      ...searchForm
    }
    
    // 清理空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    
    const res = await adminAPI.getPathRoleMappingList(params)
    if (res?.code === 200 || res?.data?.code === 200) {
      const data = res.data || res
      tableData.value = data.data?.items || data.items || []
      pagination.total = data.data?.total || data.total || 0
    } else {
      ElMessage.error(res?.data?.message || res?.message || '获取列表失败')
    }
  } catch (error) {
    console.error('获取列表失败:', error)
    ElMessage.error('获取列表失败: ' + (error.message || '未知错误'))
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  fetchList()
}

// 重置
const handleReset = () => {
  Object.assign(searchForm, {
    pathPattern: '',
    httpMethod: '',
    roleCode: '',
    matchType: null,
    status: null
  })
  handleSearch()
}

// 新增
const handleAdd = () => {
  formMode.value = 'add'
  currentEditId.value = null
  Object.assign(formData, {
    pathPattern: '',
    httpMethod: '',
    roleCodes: [],
    priority: 100,
    matchType: 1,
    status: 1,
    description: ''
  })
  formDialogVisible.value = true
}

// 编辑
const handleEdit = async (row) => {
  formMode.value = 'edit'
  currentEditId.value = row.id
  
  try {
    const res = await adminAPI.getPathRoleMappingDetail(row.id)
    if (res?.code === 200 || res?.data?.code === 200) {
      // 兼容多种响应格式
      const data = res.data?.data || res.data || res
      Object.assign(formData, {
        pathPattern: data.pathPattern || '',
        httpMethod: data.httpMethod || '',
        roleCodes: Array.isArray(data.roleCodes) ? data.roleCodes : (data.roleCodes ? [data.roleCodes] : []),
        priority: data.priority || 100,
        matchType: data.matchType || 1,
        status: data.status !== undefined ? data.status : 1,
        description: data.description || ''
      })
      formDialogVisible.value = true
    } else {
      ElMessage.error(res?.data?.message || res?.message || '获取详情失败')
    }
  } catch (error) {
    console.error('获取详情失败:', error)
    ElMessage.error('获取详情失败: ' + (error.message || '未知错误'))
  }
}

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      formLoading.value = true
      try {
        const data = {
          pathPattern: formData.pathPattern,
          httpMethod: formData.httpMethod || null, // 空字符串转为null
          roleCodes: Array.isArray(formData.roleCodes) && formData.roleCodes.length > 0 
            ? formData.roleCodes 
            : null, // 空数组转为null
          priority: formData.priority,
          matchType: formData.matchType,
          status: formData.status,
          description: formData.description || null
        }
        
        let res
        if (formMode.value === 'add') {
          res = await adminAPI.createPathRoleMapping(data)
        } else {
          res = await adminAPI.updatePathRoleMapping(currentEditId.value, data)
        }
        
        if (res?.code === 200 || res?.data?.code === 200) {
          ElMessage.success(formMode.value === 'add' ? '创建成功' : '更新成功')
          formDialogVisible.value = false
          fetchList()
        } else {
          ElMessage.error(res?.data?.message || res?.message || '操作失败')
        }
      } catch (error) {
        console.error('提交失败:', error)
        ElMessage.error('操作失败: ' + (error.message || '未知错误'))
      } finally {
        formLoading.value = false
      }
    }
  })
}

// 删除
const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除路径映射 "${row.pathPattern}" 吗？`,
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const res = await adminAPI.deletePathRoleMapping(row.id)
    if (res?.code === 200 || res?.data?.code === 200) {
      ElMessage.success('删除成功')
      fetchList()
    } else {
      ElMessage.error(res?.data?.message || res?.message || '删除失败')
    }
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error('删除失败: ' + (error.message || '未知错误'))
    }
  }
}

// 启用/禁用
const handleToggleStatus = async (row) => {
  const newStatus = row.status === 1 ? 0 : 1
  const action = newStatus === 1 ? '启用' : '禁用'
  
  try {
    await ElMessageBox.confirm(
      `确定要${action}路径映射 "${row.pathPattern}" 吗？`,
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const res = await adminAPI.updatePathRoleMappingStatus(row.id, newStatus)
    if (res?.code === 200 || res?.data?.code === 200) {
      ElMessage.success(`${action}成功`)
      fetchList()
    } else {
      ElMessage.error(res?.data?.message || res?.message || `${action}失败`)
    }
  } catch (error) {
    if (error !== 'cancel') {
      console.error(`${action}失败:`, error)
      ElMessage.error(`${action}失败: ` + (error.message || '未知错误'))
    }
  }
}

// 刷新缓存
const handleRefreshCache = async () => {
  cacheLoading.value = true
  try {
    const res = await adminAPI.refreshPathRoleMappingCache()
    if (res?.code === 200 || res?.data?.code === 200) {
      ElMessage.success('缓存刷新成功')
    } else {
      ElMessage.error(res?.data?.message || res?.message || '缓存刷新失败')
    }
  } catch (error) {
    console.error('刷新缓存失败:', error)
    ElMessage.error('刷新缓存失败: ' + (error.message || '未知错误'))
  } finally {
    cacheLoading.value = false
  }
}

// 分页大小改变
const handleSizeChange = (size) => {
  pagination.size = size
  pagination.page = 1
  fetchList()
}

// 页码改变
const handlePageChange = (page) => {
  pagination.page = page
  fetchList()
}

// 初始化
onMounted(() => {
  fetchRoles()
  fetchList()
})
</script>

<style scoped lang="scss">
.path-role-mapping-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    span {
      font-size: 16px;
      font-weight: 500;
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
  
  .form-tip {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
  }
  
  .text-gray {
    color: #909399;
    font-size: 12px;
  }
}
</style>
