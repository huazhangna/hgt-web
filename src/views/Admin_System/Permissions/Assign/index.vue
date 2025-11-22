<template>
  <div class="permissions-assign">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>权限分配</span>
        </div>
      </template>
      
      <el-row :gutter="20">
        <!-- 左侧：角色列表 -->
        <el-col :span="8">
          <el-card shadow="hover">
            <template #header>
              <div style="display: flex; justify-content: space-between; align-items: center">
                <span>角色列表</span>
                <el-button type="primary" size="small" @click="handleRefreshRoles">刷新</el-button>
              </div>
            </template>
            <el-input
              v-model="roleSearchKeyword"
              placeholder="搜索角色"
              clearable
              style="margin-bottom: 10px"
            />
            <el-table
              :data="filteredRoles"
              border
              highlight-current-row
              @current-change="handleRoleSelect"
              style="width: 100%"
            >
              <el-table-column prop="roleName" label="角色名称" />
              <el-table-column prop="roleCode" label="角色编码" />
            </el-table>
          </el-card>
        </el-col>
        
        <!-- 右侧：权限树 -->
        <el-col :span="16">
          <el-card shadow="hover" v-loading="permissionLoading">
            <template #header>
              <div style="display: flex; justify-content: space-between; align-items: center">
                <span>权限分配</span>
                <div v-if="selectedRole">
                  <el-button type="primary" size="small" @click="handleSavePermissions" :loading="saving">
                    保存
                  </el-button>
                  <el-button size="small" @click="handleExpandAll">展开全部</el-button>
                  <el-button size="small" @click="handleCollapseAll">收起全部</el-button>
                </div>
              </div>
            </template>
            
            <div v-if="!selectedRole" class="empty-tip">
              <el-empty description="请先选择一个角色" />
            </div>
            
            <div v-else>
              <div class="role-info">
                <el-tag type="info">{{ selectedRole.roleName }}</el-tag>
                <el-tag>{{ selectedRole.roleCode }}</el-tag>
              </div>
              
              <el-divider />
              
              <el-tree
                ref="permissionTreeRef"
                :data="permissionTree"
                :props="{ label: 'permissionName', children: 'children' }"
                show-checkbox
                node-key="id"
                :default-checked-keys="checkedPermissions"
                :default-expand-all="expandAll"
                style="margin-top: 10px"
              >
                <template #default="{ data }">
                  <span class="tree-node">
                    <el-tag :type="getTypeTagType(data.type)" size="small" style="margin-right: 8px">
                      {{ getTypeName(data.type) }}
                    </el-tag>
                    <span>{{ data.permissionName }}</span>
                    <span style="color: #909399; margin-left: 8px; font-size: 12px">
                      ({{ data.permissionCode }})
                    </span>
                  </span>
                </template>
              </el-tree>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'

const roleSearchKeyword = ref('')
const roles = ref([])
const selectedRole = ref(null)
const permissionTree = ref([])
const checkedPermissions = ref([])
const permissionLoading = ref(false)
const saving = ref(false)
const expandAll = ref(false)
const permissionTreeRef = ref(null)

// 过滤后的角色列表
const filteredRoles = computed(() => {
  if (!Array.isArray(roles.value)) {
    return []
  }
  if (!roleSearchKeyword.value) {
    return roles.value
  }
  return roles.value.filter(role => 
    role.roleName?.includes(roleSearchKeyword.value) ||
    role.roleCode?.includes(roleSearchKeyword.value)
  )
})

// 获取角色列表
const fetchRoles = async () => {
  try {
    const res = await adminAPI.getRoles({ page: 1, size: 1000 })
    if (res.code === 200) {
      const roleList = res.data?.items || res.data?.list || []
      roles.value = Array.isArray(roleList) ? roleList : []
    } else {
      roles.value = []
    }
  } catch (error) {
    console.error('获取角色列表失败:', error)
    ElMessage.error('获取角色列表失败')
    roles.value = []
  }
}

// 获取权限树
const fetchPermissionTree = async () => {
  try {
    permissionLoading.value = true
    const res = await adminAPI.getPermissionTree()
    if (res.code === 200 || res.data) {
      permissionTree.value = Array.isArray(res.data) ? res.data : []
    } else {
      // 如果没有树形接口，尝试获取列表并转换为树形
      const listRes = await adminAPI.getPermissions()
      if (listRes.code === 200 || listRes.data) {
        const list = Array.isArray(listRes.data) ? listRes.data : (listRes.data?.list || [])
        permissionTree.value = Array.isArray(list) && list.length > 0 ? buildTree(list) : []
      } else {
        permissionTree.value = []
      }
    }
  } catch (error) {
    console.error('获取权限树失败:', error)
    ElMessage.error('获取权限树失败')
    permissionTree.value = []
  } finally {
    permissionLoading.value = false
  }
}

// 构建树形结构
const buildTree = (list) => {
  if (!Array.isArray(list) || list.length === 0) {
    return []
  }
  
  const map = {}
  const roots = []
  
  // 创建映射
  list.forEach(item => {
    if (item && item.id) {
      map[item.id] = { ...item, children: [] }
    }
  })
  
  // 构建树
  list.forEach(item => {
    if (item && item.id) {
      if (item.parentId && map[item.parentId]) {
        map[item.parentId].children.push(map[item.id])
      } else {
        roots.push(map[item.id])
      }
    }
  })
  
  return roots
}

// 选择角色
const handleRoleSelect = async (role) => {
  if (!role) return
  
  selectedRole.value = role
  checkedPermissions.value = []
  
  try {
    permissionLoading.value = true
    const res = await adminAPI.getRolePermissions(role.id)
    if (res.code === 200) {
      // 后端返回的是权限ID数组
      const permissions = res.data || []
      checkedPermissions.value = Array.isArray(permissions) ? permissions : []
    } else {
      checkedPermissions.value = []
    }
  } catch (error) {
    console.error('获取角色权限失败:', error)
    ElMessage.error('获取角色权限失败')
    checkedPermissions.value = []
  } finally {
    permissionLoading.value = false
  }
}

// 保存权限
const handleSavePermissions = async () => {
  if (!selectedRole.value || !permissionTreeRef.value) return
  
  try {
    saving.value = true
    const checkedKeys = permissionTreeRef.value.getCheckedKeys() || []
    const halfCheckedKeys = permissionTreeRef.value.getHalfCheckedKeys() || []
    const allKeys = Array.isArray(checkedKeys) && Array.isArray(halfCheckedKeys) 
      ? [...checkedKeys, ...halfCheckedKeys] 
      : []
    
    await adminAPI.assignPermissions(selectedRole.value.id, {
      permissionIds: allKeys
    })
    
    ElMessage.success('权限分配成功')
  } catch (error) {
    console.error('权限分配失败:', error)
    ElMessage.error('权限分配失败')
  } finally {
    saving.value = false
  }
}

// 展开全部
const handleExpandAll = () => {
  expandAll.value = true
  if (permissionTreeRef.value) {
    const nodes = permissionTreeRef.value.store.nodesMap
    Object.keys(nodes).forEach(key => {
      nodes[key].expanded = true
    })
  }
}

// 收起全部
const handleCollapseAll = () => {
  expandAll.value = false
  if (permissionTreeRef.value) {
    const nodes = permissionTreeRef.value.store.nodesMap
    Object.keys(nodes).forEach(key => {
      nodes[key].expanded = false
    })
  }
}

// 刷新角色列表
const handleRefreshRoles = () => {
  fetchRoles()
}

// 获取类型名称
const getTypeName = (type) => {
  const typeMap = {
    1: '菜单',
    2: '按钮',
    3: '接口'
  }
  return typeMap[type] || '未知'
}

// 获取类型标签类型
const getTypeTagType = (type) => {
  const typeMap = {
    1: 'primary',
    2: 'success',
    3: 'info'
  }
  return typeMap[type] || ''
}

onMounted(() => {
  fetchRoles()
  fetchPermissionTree()
})
</script>

<style lang="scss" scoped>
.permissions-assign {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }
  
  .empty-tip {
    text-align: center;
    padding: 40px 0;
  }
  
  .role-info {
    display: flex;
    gap: 10px;
    align-items: center;
  }
  
  .tree-node {
    display: flex;
    align-items: center;
    flex: 1;
  }
}
</style>
