<template>
  <div class="menu-management">
    <el-row :gutter="20">
      <!-- 菜单树 -->
      <el-col :span="8">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>菜单树</span>
              <el-button type="primary" size="small" @click="handleAddRoot">添加根菜单</el-button>
            </div>
          </template>
          
          <el-tree
            ref="menuTreeRef"
            :data="menuTree"
            :props="{ children: 'children', label: 'menuName' }"
            node-key="id"
            default-expand-all
            :expand-on-click-node="false"
            draggable
            @node-drop="handleNodeDrop"
            @node-click="handleNodeClick"
          >
            <template #default="{ node, data }">
              <div class="tree-node">
                <el-icon v-if="data.menuType === 'MENU'"><Menu /></el-icon>
                <el-icon v-else><Document /></el-icon>
                <span style="margin-left: 8px;">{{ node.label }}</span>
                <span class="node-actions">
                  <el-button type="primary" link size="small" @click.stop="handleAddChild(data)">
                    添加子菜单
                  </el-button>
                  <el-button type="warning" link size="small" @click.stop="handleEdit(data)">
                    编辑
                  </el-button>
                  <el-button type="danger" link size="small" @click.stop="handleDelete(data)">
                    删除
                  </el-button>
                </span>
              </div>
            </template>
          </el-tree>
        </el-card>
      </el-col>

      <!-- 菜单详情/编辑 -->
      <el-col :span="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>{{ currentMenu?.id ? '编辑菜单' : '添加菜单' }}</span>
              <el-button v-if="currentMenu?.id" @click="handleCancel">取消编辑</el-button>
            </div>
          </template>
          
          <el-form 
            :model="menuForm" 
            :rules="menuRules" 
            ref="menuFormRef" 
            label-width="120px"
            v-loading="formLoading"
          >
            <el-form-item label="菜单名称" prop="menuName">
              <el-input v-model="menuForm.menuName" placeholder="请输入菜单名称" />
            </el-form-item>
            <el-form-item label="菜单类型" prop="menuType">
              <el-radio-group v-model="menuForm.menuType">
                <el-radio label="MENU">菜单</el-radio>
                <el-radio label="BUTTON">按钮</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="父菜单" prop="parentId">
              <el-tree-select
                v-model="menuForm.parentId"
                :data="menuTree"
                :props="{ children: 'children', label: 'menuName', value: 'id' }"
                placeholder="请选择父菜单（留空为根菜单）"
                check-strictly
                clearable
                style="width: 100%"
              />
            </el-form-item>
            <el-form-item label="路由路径" prop="path">
              <el-input v-model="menuForm.path" placeholder="例如: /admin/users" />
            </el-form-item>
            <el-form-item label="组件路径" prop="component">
              <el-input v-model="menuForm.component" placeholder="例如: views/Admin/Users/index" />
            </el-form-item>
            <el-form-item label="菜单图标" prop="icon">
              <el-input v-model="menuForm.icon" placeholder="例如: el-icon-user" />
            </el-form-item>
            <el-form-item label="权限标识" prop="permission">
              <el-input v-model="menuForm.permission" placeholder="例如: ADMIN_USER_LIST" />
            </el-form-item>
            <el-form-item label="排序" prop="sortOrder">
              <el-input-number v-model="menuForm.sortOrder" :min="0" :max="999" />
            </el-form-item>
            <el-form-item label="是否显示">
              <el-switch v-model="menuForm.visible" />
            </el-form-item>
            <el-form-item label="是否启用">
              <el-switch v-model="menuForm.enabled" />
            </el-form-item>
            <el-form-item label="备注">
              <el-input v-model="menuForm.remark" type="textarea" :rows="3" placeholder="请输入备注" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSubmit" :loading="submitting">保存</el-button>
              <el-button @click="handleReset">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Menu, Document } from '@element-plus/icons-vue'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const menuTreeRef = ref(null)
const menuFormRef = ref(null)

const menuTree = ref([])
const currentMenu = ref(null)
const formLoading = ref(false)
const submitting = ref(false)

const menuForm = reactive({
  id: null,
  menuName: '',
  menuType: 'MENU',
  parentId: null,
  path: '',
  component: '',
  icon: '',
  permission: '',
  sortOrder: 0,
  visible: true,
  enabled: true,
  remark: ''
})

const menuRules = {
  menuName: [{ required: true, message: '请输入菜单名称', trigger: 'blur' }],
  menuType: [{ required: true, message: '请选择菜单类型', trigger: 'change' }],
  path: [{ required: true, message: '请输入路由路径', trigger: 'blur' }]
}

// 获取菜单树
const fetchMenuTree = async () => {
  try {
    formLoading.value = true
    const res = await adminAPI.getMenuTree()
    if (res.code === 200) {
      menuTree.value = res.data || []
    } else {
      handleApiError(new Error(res.message || '获取菜单树失败'))
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取菜单树失败' })
  } finally {
    formLoading.value = false
  }
}

// 节点点击
const handleNodeClick = async (data) => {
  try {
    formLoading.value = true
    const res = await adminAPI.getMenuDetail(data.id)
    if (res.code === 200 && res.data) {
      currentMenu.value = res.data
      Object.assign(menuForm, {
        id: res.data.id,
        menuName: res.data.menuName || '',
        menuType: res.data.menuType || 'MENU',
        parentId: res.data.parentId || null,
        path: res.data.path || '',
        component: res.data.component || '',
        icon: res.data.icon || '',
        permission: res.data.permission || '',
        sortOrder: res.data.sortOrder || 0,
        visible: res.data.visible !== undefined ? res.data.visible : true,
        enabled: res.data.enabled !== undefined ? res.data.enabled : true,
        remark: res.data.remark || ''
      })
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取菜单详情失败' })
  } finally {
    formLoading.value = false
  }
}

// 添加根菜单
const handleAddRoot = () => {
  currentMenu.value = null
  handleReset()
}

// 添加子菜单
const handleAddChild = (parent) => {
  currentMenu.value = null
  handleReset()
  menuForm.parentId = parent.id
}

// 编辑菜单
const handleEdit = (data) => {
  handleNodeClick(data)
}

// 删除菜单
const handleDelete = (data) => {
  ElMessageBox.confirm(
    `确定要删除菜单 "${data.menuName}" 吗？删除后其子菜单也会被删除！`,
    '删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      await adminAPI.deleteMenu(data.id)
      showSuccess('删除成功')
      fetchMenuTree()
      handleCancel()
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

// 取消编辑
const handleCancel = () => {
  currentMenu.value = null
  handleReset()
}

// 重置表单
const handleReset = () => {
  menuFormRef.value?.resetFields()
  Object.assign(menuForm, {
    id: null,
    menuName: '',
    menuType: 'MENU',
    parentId: null,
    path: '',
    component: '',
    icon: '',
    permission: '',
    sortOrder: 0,
    visible: true,
    enabled: true,
    remark: ''
  })
}

// 提交表单
const handleSubmit = async () => {
  if (!menuFormRef.value) return
  
  await menuFormRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      submitting.value = true
      const data = { ...menuForm }
      // 移除id（如果是新建）
      if (!data.id) {
        delete data.id
      }
      
      if (data.id) {
        await adminAPI.updateMenu(data.id, data)
        showSuccess('更新成功')
      } else {
        await adminAPI.createMenu(data)
        showSuccess('创建成功')
      }
      fetchMenuTree()
      handleCancel()
    } catch (error) {
      handleApiError(error, { defaultMessage: data.id ? '更新失败' : '创建失败' })
    } finally {
      submitting.value = false
    }
  })
}

// 节点拖拽
const handleNodeDrop = async (draggingNode, dropNode, dropType) => {
  try {
    // 收集所有菜单ID（按树形顺序）
    const getAllMenuIds = (nodes) => {
      const ids = []
      const traverse = (nodeList) => {
        nodeList.forEach(node => {
          ids.push(node.id)
          if (node.children && node.children.length > 0) {
            traverse(node.children)
          }
        })
      }
      traverse(nodes)
      return ids
    }
    
    const menuIds = getAllMenuIds(menuTree.value)
    await adminAPI.updateMenuSort(menuIds)
    showSuccess('排序更新成功')
  } catch (error) {
    handleApiError(error, { defaultMessage: '排序更新失败' })
    // 刷新菜单树以恢复原状态
    fetchMenuTree()
  }
}

onMounted(() => {
  fetchMenuTree()
})
</script>

<style lang="scss" scoped>
.menu-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }
  
  .tree-node {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    padding-right: 8px;
    
    .node-actions {
      display: none;
      margin-left: auto;
    }
    
    &:hover .node-actions {
      display: block;
    }
  }
  
  :deep(.el-tree-node__content) {
    height: 36px;
    
    &:hover {
      background-color: #f5f7fa;
    }
  }
}
</style>

