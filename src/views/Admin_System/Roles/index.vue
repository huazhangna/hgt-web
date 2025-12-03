<template>
  <div class="roles-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>角色权限管理</span>
          <el-button type="primary" @click="handleAdd">新增角色</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="角色名称">
          <el-input v-model="searchForm.roleName" placeholder="请输入角色名称" clearable style="width: 150px" />
        </el-form-item>
        <el-form-item label="角色编码">
          <el-input v-model="searchForm.roleCode" placeholder="请输入角色编码" clearable style="width: 150px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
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
        <el-table-column prop="roleCode" label="角色编码" width="150" />
        <el-table-column prop="roleName" label="角色名称" width="150" />
        <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sortOrder" label="排序" width="80" />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="300" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleViewPermissions(row)">权限</el-button>
            <el-button type="info" link @click="handleViewUsers(row)">用户</el-button>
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

    <!-- 添加/编辑对话框 -->
    <el-dialog 
      v-model="formDialogVisible" 
      :title="formMode === 'add' ? '新增角色' : '编辑角色'" 
      width="600px"
    >
      <el-form :model="formData" :rules="formRules" ref="formRef" label-width="100px">
        <el-form-item label="角色编码" prop="roleCode">
          <el-input v-model="formData.roleCode" placeholder="请输入角色编码" :disabled="formMode === 'edit'" />
        </el-form-item>
        <el-form-item label="角色名称" prop="roleName">
          <el-input v-model="formData.roleName" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="请输入角色描述" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="排序" prop="sortOrder">
          <el-input-number v-model="formData.sortOrder" :min="0" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm" :loading="formLoading">确定</el-button>
      </template>
    </el-dialog>

    <!-- 权限分配对话框 -->
    <el-dialog v-model="permissionDialogVisible" title="分配权限" width="800px">
      <div v-if="currentRole">
        <p><strong>角色：</strong>{{ currentRole.roleName }} ({{ currentRole.roleCode }})</p>
        <el-divider />
        <el-tree
          ref="permissionTreeRef"
          :data="permissionTree"
          :props="{ label: 'name', children: 'children' }"
          show-checkbox
          node-key="id"
          :default-checked-keys="checkedPermissions"
          :default-expand-all="true"
        />
      </div>
      <template #footer>
        <el-button @click="permissionDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitPermissions" :loading="permissionLoading">确定</el-button>
      </template>
    </el-dialog>

    <!-- 用户列表对话框 -->
    <el-dialog v-model="userDialogVisible" title="角色用户管理" width="900px">
      <div v-if="currentRole">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <div>
            <p style="margin: 0;"><strong>角色：</strong>{{ currentRole.roleName }} ({{ currentRole.roleCode }})</p>
            <p style="margin: 4px 0 0 0; color: #909399; font-size: 12px;">共 {{ roleUsers.length }} 个用户</p>
          </div>
          <el-button type="primary" @click="handleAddUser">添加用户</el-button>
        </div>
        <el-divider />
        <el-table :data="roleUsers" border style="width: 100%" v-loading="userListLoading">
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column label="头像" width="80">
            <template #default="{ row }">
              <el-avatar :size="40" :src="row.avatar">
                {{ (row.nickname || row.username || 'U')?.charAt(0) }}
              </el-avatar>
            </template>
          </el-table-column>
          <el-table-column prop="username" label="用户名" width="150" />
          <el-table-column prop="nickname" label="昵称" width="150" />
          <el-table-column prop="email" label="邮箱" min-width="180" show-overflow-tooltip />
          <el-table-column prop="phone" label="手机号" width="130" />
          <el-table-column prop="userType" label="用户类型" width="100">
            <template #default="{ row }">
              <el-tag size="small" :type="row.userType === 'recruiter' ? 'success' : 'info'">
                {{ row.userType === 'recruiter' ? '招聘者' : row.userType === 'jobseeker' ? '求职者' : '普通用户' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="150" fixed="right">
            <template #default="{ row }">
              <el-button type="danger" link @click="handleRemoveUser(row)">移除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <div v-if="roleUsers.length === 0" style="text-align: center; padding: 40px; color: #909399;">
          暂无用户，请点击"添加用户"按钮添加
        </div>
      </div>
      <template #footer>
        <el-button @click="userDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 添加用户对话框 -->
    <el-dialog v-model="addUserDialogVisible" title="添加用户到角色" width="700px">
      <div v-if="currentRole">
        <p style="margin-bottom: 16px;"><strong>角色：</strong>{{ currentRole.roleName }} ({{ currentRole.roleCode }})</p>
        <el-form :inline="true" :model="userSearchForm" class="search-form">
          <el-form-item label="用户名">
            <el-input v-model="userSearchForm.keyword" placeholder="请输入用户名或手机号" clearable style="width: 200px" @keyup.enter="handleSearchUsers" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearchUsers" :loading="searchUserLoading">搜索</el-button>
            <el-button @click="handleResetUserSearch">重置</el-button>
          </el-form-item>
        </el-form>
        <el-divider />
        <el-table 
          :data="availableUsers" 
          border 
          style="width: 100%" 
          v-loading="searchUserLoading"
          max-height="400"
          @selection-change="handleUserSelectionChange"
        >
          <el-table-column type="selection" width="55" />
          <el-table-column label="头像" width="80">
            <template #default="{ row }">
              <el-avatar :size="40" :src="row.avatar">
                {{ (row.nickname || row.username || 'U')?.charAt(0) }}
              </el-avatar>
            </template>
          </el-table-column>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="username" label="用户名" width="150" />
          <el-table-column prop="nickname" label="昵称" width="150" />
          <el-table-column prop="phone" label="手机号" width="130" />
          <el-table-column prop="email" label="邮箱" min-width="150" show-overflow-tooltip />
        </el-table>
        <div v-if="availableUsers.length === 0 && !searchUserLoading" style="text-align: center; padding: 40px; color: #909399;">
          暂无用户，请搜索用户
        </div>
      </div>
      <template #footer>
        <el-button @click="addUserDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitAddUsers" :loading="addUserLoading" :disabled="selectedUsers.length === 0">
          确定添加 ({{ selectedUsers.length }})
        </el-button>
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
  roleName: '',
  roleCode: '',
  status: null
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

// 表单对话框
const formDialogVisible = ref(false)
const formRef = ref(null)
const formLoading = ref(false)
const formMode = ref('add')
const formData = ref({
  roleCode: '',
  roleName: '',
  description: '',
  status: 1,
  sortOrder: 0
})
const currentEditId = ref(null)

const formRules = {
  roleCode: [{ required: true, message: '请输入角色编码', trigger: 'blur' }],
  roleName: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 权限分配对话框
const permissionDialogVisible = ref(false)
const permissionTreeRef = ref(null)
const permissionLoading = ref(false)
const currentRole = ref(null)
const permissionTree = ref([])
const checkedPermissions = ref([])

// 用户列表对话框
const userDialogVisible = ref(false)
const userListLoading = ref(false)
const roleUsers = ref([])

// 添加用户对话框
const addUserDialogVisible = ref(false)
const addUserLoading = ref(false)
const searchUserLoading = ref(false)
const userSearchForm = ref({
  keyword: ''
})
const availableUsers = ref([])
const selectedUsers = ref([])

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      ...searchForm.value
    }
    const res = await adminAPI.getRoles(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || res.data?.list || []
      pagination.value.total = res.data?.total || 0
    }
  } catch (error) {
    console.error('获取角色列表失败:', error)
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
    roleName: '',
    roleCode: '',
    status: null
  }
  handleSearch()
}

// 新增
const handleAdd = () => {
  formMode.value = 'add'
  formData.value = {
    roleCode: '',
    roleName: '',
    description: '',
    status: 1,
    sortOrder: 0
  }
  formDialogVisible.value = true
}

// 编辑
const handleEdit = async (row) => {
  try {
    const res = await adminAPI.getRoleDetail(row.id)
    if (res.code === 200) {
      formMode.value = 'edit'
      currentEditId.value = row.id
      formData.value = {
        roleCode: res.data.roleCode,
        roleName: res.data.roleName,
        description: res.data.description || '',
        status: res.data.status,
        sortOrder: res.data.sortOrder || 0
      }
      formDialogVisible.value = true
    }
  } catch (error) {
    ElMessage.error('获取角色详情失败')
  }
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该角色吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteRole(row.id)
      ElMessage.success('删除成功')
      fetchList()
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

// 切换状态
const handleToggleStatus = async (row) => {
  const newStatus = row.status === 1 ? 0 : 1
  try {
    await adminAPI.updateRoleStatus(row.id, newStatus)
    ElMessage.success('状态更新成功')
    fetchList()
  } catch (error) {
    ElMessage.error('状态更新失败')
  }
}

// 查看权限
const handleViewPermissions = async (row) => {
  currentRole.value = row
  try {
    // 获取所有权限
    const permissionsRes = await adminAPI.getPermissions()
    if (permissionsRes.code === 200 || permissionsRes.data) {
      const allPermissions = permissionsRes.data || permissionsRes
      // 转换为树形结构（这里简化处理，实际可能需要根据后端返回的树形结构）
      permissionTree.value = Array.isArray(allPermissions) ? allPermissions : []
    }
    
    // 获取角色已有权限
    const rolePermsRes = await adminAPI.getRolePermissions(row.id)
    if (rolePermsRes.code === 200) {
      checkedPermissions.value = rolePermsRes.data || []
    }
    
    permissionDialogVisible.value = true
  } catch (error) {
    ElMessage.error('获取权限数据失败')
  }
}

// 提交权限
const submitPermissions = async () => {
  if (!permissionTreeRef.value) return
  
  try {
    permissionLoading.value = true
    const checkedKeys = permissionTreeRef.value.getCheckedKeys()
    const halfCheckedKeys = permissionTreeRef.value.getHalfCheckedKeys()
    const allKeys = [...checkedKeys, ...halfCheckedKeys]
    
    await adminAPI.assignPermissions(currentRole.value.id, {
      permissionIds: allKeys
    })
    ElMessage.success('权限分配成功')
    permissionDialogVisible.value = false
  } catch (error) {
    ElMessage.error('权限分配失败')
  } finally {
    permissionLoading.value = false
  }
}

// 查看用户
const handleViewUsers = async (row) => {
  currentRole.value = row
  userListLoading.value = true
  try {
    const res = await adminAPI.getRoleUsers(row.id)
    if (res.code === 200) {
      roleUsers.value = res.data || []
      userDialogVisible.value = true
    } else {
      ElMessage.error(res.message || '获取用户列表失败')
    }
  } catch (error) {
    console.error('获取用户列表失败:', error)
    ElMessage.error('获取用户列表失败')
  } finally {
    userListLoading.value = false
  }
}

// 添加用户
const handleAddUser = () => {
  addUserDialogVisible.value = true
  availableUsers.value = []
  selectedUsers.value = []
  userSearchForm.value.keyword = ''
}

// 搜索用户
const handleSearchUsers = async () => {
  if (!userSearchForm.value.keyword || !userSearchForm.value.keyword.trim()) {
    ElMessage.warning('请输入搜索关键词')
    return
  }
  
  searchUserLoading.value = true
  try {
    // 使用用户管理API搜索用户
    const res = await adminAPI.getUserList({
      keyword: userSearchForm.value.keyword,
      page: 1,
      size: 50
    })
    
    if (res.code === 200) {
      const users = res.data?.items || res.data?.list || []
      // 过滤掉已经拥有该角色的用户
      const existingUserIds = roleUsers.value.map(u => u.id)
      availableUsers.value = users.filter(u => !existingUserIds.includes(u.id || u.userId))
      
      if (availableUsers.value.length === 0) {
        ElMessage.info('未找到可添加的用户，或用户已拥有该角色')
      }
    } else {
      ElMessage.error(res.message || '搜索用户失败')
    }
  } catch (error) {
    console.error('搜索用户失败:', error)
    ElMessage.error('搜索用户失败')
  } finally {
    searchUserLoading.value = false
  }
}

// 重置用户搜索
const handleResetUserSearch = () => {
  userSearchForm.value.keyword = ''
  availableUsers.value = []
  selectedUsers.value = []
}

// 用户选择变化
const handleUserSelectionChange = (selection) => {
  selectedUsers.value = selection
}

// 提交添加用户
const handleSubmitAddUsers = async () => {
  if (selectedUsers.value.length === 0) {
    ElMessage.warning('请至少选择一个用户')
    return
  }
  
  addUserLoading.value = true
  try {
    let successCount = 0
    let failCount = 0
    
    for (const user of selectedUsers.value) {
      try {
        await adminAPI.assignUserRole({
          userId: user.id || user.userId,
          roleId: currentRole.value.id
        })
        successCount++
      } catch (error) {
        console.error(`添加用户 ${user.username} 失败:`, error)
        failCount++
      }
    }
    
    if (successCount > 0) {
      ElMessage.success(`成功添加 ${successCount} 个用户${failCount > 0 ? `，${failCount} 个失败` : ''}`)
      addUserDialogVisible.value = false
      // 刷新用户列表
      await handleViewUsers(currentRole.value)
    } else {
      ElMessage.error('添加用户失败')
    }
  } catch (error) {
    console.error('添加用户失败:', error)
    ElMessage.error('添加用户失败')
  } finally {
    addUserLoading.value = false
  }
}

// 移除用户
const handleRemoveUser = (user) => {
  ElMessageBox.confirm('确定要移除该用户的角色吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.removeUserRole(currentRole.value.id, user.id)
      ElMessage.success('移除成功')
      handleViewUsers(currentRole.value)
    } catch (error) {
      ElMessage.error('移除失败')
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
          const res = await adminAPI.createRole(formData.value)
          if (res.code === 200) {
            ElMessage.success('添加成功')
            formDialogVisible.value = false
            fetchList()
          }
        } else {
          const res = await adminAPI.updateRole(currentEditId.value, formData.value)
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
.roles-management {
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
