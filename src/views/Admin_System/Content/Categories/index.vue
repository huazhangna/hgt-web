<template>
  <div class="admin-content-categories">
    <el-row :gutter="20">
      <!-- 分类树 -->
      <el-col :span="8">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>分类树</span>
              <el-button type="primary" size="small" @click="handleAddRoot">添加根分类</el-button>
            </div>
          </template>
          
          <el-input
            v-model="treeSearchKeyword"
            placeholder="搜索分类"
            clearable
            style="margin-bottom: 16px;"
            @input="handleTreeSearch"
          />
          
          <el-tree
            ref="categoryTreeRef"
            :data="categoryTree"
            :props="{ children: 'children', label: 'name' }"
            node-key="id"
            default-expand-all
            :expand-on-click-node="false"
            :filter-node-method="filterNode"
            @node-click="handleNodeClick"
            v-loading="treeLoading"
          >
            <template #default="{ node, data }">
              <div class="tree-node">
                <el-icon v-if="data.iconUrl" style="margin-right: 8px;">
                  <Picture />
                </el-icon>
                <span>{{ node.label }}</span>
                <el-tag v-if="data.isHot === 1" type="danger" size="small" style="margin-left: 8px;">
                  热门
                </el-tag>
                <span class="node-actions">
                  <el-button type="primary" link size="small" @click.stop="handleAddChild(data)">
                    添加子分类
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

      <!-- 分类列表/编辑 -->
      <el-col :span="16">
        <el-tabs v-model="activeTab">
          <!-- 分类列表 -->
          <el-tab-pane label="分类列表" name="list">
            <el-card>
              <template #header>
                <div class="card-header">
                  <span>分类列表</span>
                  <el-button type="primary" @click="handleRefreshList">刷新</el-button>
                </div>
              </template>
              
              <!-- 搜索表单 -->
              <el-form :inline="true" :model="searchForm" class="search-form">
                <el-form-item label="关键词">
                  <el-input v-model="searchForm.keyword" placeholder="分类名称/编码" clearable />
                </el-form-item>
                <el-form-item label="父分类">
                  <el-tree-select
                    v-model="searchForm.parentId"
                    :data="categoryTree"
                    :props="{ children: 'children', label: 'name', value: 'id' }"
                    placeholder="请选择父分类"
                    check-strictly
                    clearable
                    style="width: 200px"
                  />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="handleSearch">搜索</el-button>
                  <el-button @click="handleReset">重置</el-button>
                </el-form-item>
              </el-form>

              <!-- 数据表格 -->
              <el-table v-loading="listLoading" :data="tableData" border style="width: 100%">
                <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
                <el-table-column prop="id" label="ID" width="80" />
                <el-table-column prop="name" label="分类名称" min-width="150" />
                <el-table-column prop="code" label="分类编码" width="120" />
                <el-table-column prop="keyWord" label="关键字" width="120" />
                <el-table-column prop="parentId" label="父分类ID" width="100">
                  <template #default="{ row }">
                    {{ row.parentId === 0 ? '根分类' : row.parentId }}
                  </template>
                </el-table-column>
                <el-table-column prop="level" label="层级" width="80" />
                <el-table-column prop="sortOrder" label="排序" width="80" sortable="custom" />
                <el-table-column prop="status" label="状态" width="100">
                  <template #default="{ row }">
                    <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
                      {{ row.status === 1 ? '启用' : '禁用' }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="isHot" label="热门" width="80">
                  <template #default="{ row }">
                    <el-tag v-if="row.isHot === 1" type="danger" size="small">是</el-tag>
                    <span v-else>否</span>
                  </template>
                </el-table-column>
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
                  v-model:page-size="pagination.size"
                  :total="pagination.total"
                  :page-sizes="[10, 20, 50, 100]"
                  layout="total, sizes, prev, pager, next, jumper"
                  @size-change="handleSizeChange"
                  @current-change="handlePageChange"
                />
              </div>
            </el-card>
          </el-tab-pane>

          <!-- 分类编辑 -->
          <el-tab-pane label="分类编辑" name="edit">
            <el-card>
              <template #header>
                <div class="card-header">
                  <span>{{ currentCategory?.id ? '编辑分类' : '添加分类' }}</span>
                  <el-button v-if="currentCategory?.id" @click="handleCancel">取消编辑</el-button>
                </div>
              </template>
              
              <el-form 
                :model="categoryForm" 
                :rules="categoryRules" 
                ref="categoryFormRef" 
                label-width="120px"
                v-loading="formLoading"
              >
                <el-form-item label="分类名称" prop="name">
                  <el-input v-model="categoryForm.name" placeholder="请输入分类名称" />
                </el-form-item>
                <el-form-item label="分类编码" prop="code">
                  <el-input v-model="categoryForm.code" placeholder="请输入分类编码（唯一）" />
                </el-form-item>
                <el-form-item label="分类关键字" prop="keyWord">
                  <el-input v-model="categoryForm.keyWord" placeholder="请输入分类关键字" />
                </el-form-item>
                <el-form-item label="分类描述">
                  <el-input
                    v-model="categoryForm.description"
                    type="textarea"
                    :rows="3"
                    placeholder="请输入分类描述"
                  />
                </el-form-item>
                <el-form-item label="父分类" prop="parentId">
                  <el-tree-select
                    v-model="categoryForm.parentId"
                    :data="categoryTree"
                    :props="{ children: 'children', label: 'name', value: 'id' }"
                    placeholder="请选择父分类（留空为根分类）"
                    check-strictly
                    clearable
                    style="width: 100%"
                  />
                </el-form-item>
                <el-form-item label="排序权重" prop="sortOrder">
                  <el-input-number v-model="categoryForm.sortOrder" :min="0" :max="999" />
                </el-form-item>
                <el-form-item label="图标URL">
                  <el-input v-model="categoryForm.iconUrl" placeholder="请输入图标URL" />
                </el-form-item>
                <el-form-item label="是否热门">
                  <el-switch v-model="categoryForm.isHot" :active-value="1" :inactive-value="0" />
                </el-form-item>
                <el-form-item v-if="currentCategory?.id" label="状态">
                  <el-switch v-model="categoryForm.status" :active-value="1" :inactive-value="0" />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="handleSubmit" :loading="submitting">保存</el-button>
                  <el-button @click="handleResetForm">重置</el-button>
                </el-form-item>
              </el-form>
            </el-card>
          </el-tab-pane>
        </el-tabs>
      </el-col>
    </el-row>

    <!-- 查看详情对话框 -->
    <el-dialog v-model="viewDialogVisible" title="分类详情" width="700px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="分类ID">{{ currentRow.id }}</el-descriptions-item>
        <el-descriptions-item label="分类名称">{{ currentRow.name }}</el-descriptions-item>
        <el-descriptions-item label="分类编码">{{ currentRow.code }}</el-descriptions-item>
        <el-descriptions-item label="分类关键字">{{ currentRow.keyWord }}</el-descriptions-item>
        <el-descriptions-item label="父分类ID">{{ currentRow.parentId === 0 ? '根分类' : currentRow.parentId }}</el-descriptions-item>
        <el-descriptions-item label="层级">{{ currentRow.level }}</el-descriptions-item>
        <el-descriptions-item label="排序权重">{{ currentRow.sortOrder }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow.status === 1 ? 'success' : 'danger'">
            {{ currentRow.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="是否热门">
          <el-tag v-if="currentRow.isHot === 1" type="danger">是</el-tag>
          <span v-else>否</span>
        </el-descriptions-item>
        <el-descriptions-item label="图标URL">{{ currentRow.iconUrl || '-' }}</el-descriptions-item>
        <el-descriptions-item label="分类描述" :span="2">
          <div class="content-preview">{{ currentRow.description || '-' }}</div>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ formatDateTime(currentRow.createTime) }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ formatDateTime(currentRow.updateTime) }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch, nextTick } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Picture } from '@element-plus/icons-vue'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const categoryTreeRef = ref(null)
const categoryFormRef = ref(null)

const activeTab = ref('list')
const treeLoading = ref(false)
const listLoading = ref(false)
const formLoading = ref(false)
const submitting = ref(false)

const categoryTree = ref([])
const tableData = ref([])
const currentCategory = ref(null)
const currentRow = ref(null)
const viewDialogVisible = ref(false)
const treeSearchKeyword = ref('')

const searchForm = reactive({
  keyword: '',
  parentId: null
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const categoryForm = reactive({
  id: null,
  name: '',
  code: '',
  keyWord: '',
  description: '',
  parentId: 0,
  sortOrder: 0,
  iconUrl: '',
  isHot: 0,
  status: 1
})

const categoryRules = {
  name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入分类编码', trigger: 'blur' }],
  keyWord: [{ required: true, message: '请输入分类关键字', trigger: 'blur' }]
}

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  return new Date(dateTime).toLocaleString('zh-CN')
}

// 树节点过滤
const filterNode = (value, data) => {
  if (!value) return true
  return data.name.toLowerCase().includes(value.toLowerCase()) ||
         data.code.toLowerCase().includes(value.toLowerCase())
}

// 监听树搜索
watch(treeSearchKeyword, (val) => {
  if (categoryTreeRef.value) {
    categoryTreeRef.value.filter(val)
  }
})

// 树搜索
const handleTreeSearch = () => {
  if (categoryTreeRef.value) {
    categoryTreeRef.value.filter(treeSearchKeyword.value)
  }
}

// 获取分类树
const fetchCategoryTree = async () => {
  try {
    treeLoading.value = true
    const res = await adminAPI.getCategoryTree()
    if (res.code === 200) {
      categoryTree.value = res.data || []
    } else {
      handleApiError(new Error(res.message || '获取分类树失败'))
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取分类树失败' })
  } finally {
    treeLoading.value = false
  }
}

// 获取分类列表
const fetchCategoryList = async () => {
  try {
    listLoading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      ...searchForm
    }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getCategoryList(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || res.data?.records || []
      pagination.value.total = res.data?.total || 0
    } else {
      handleApiError(new Error(res.message || '获取数据失败'))
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取数据失败' })
  } finally {
    listLoading.value = false
  }
}

// 节点点击
const handleNodeClick = async (data) => {
  try {
    formLoading.value = true
    const res = await adminAPI.getCategoryDetail(data.id)
    if (res.code === 200 && res.data) {
      currentCategory.value = res.data
      Object.assign(categoryForm, {
        id: res.data.id,
        name: res.data.name || '',
        code: res.data.code || '',
        keyWord: res.data.keyWord || '',
        description: res.data.description || '',
        parentId: res.data.parentId || 0,
        sortOrder: res.data.sortOrder || 0,
        iconUrl: res.data.iconUrl || '',
        isHot: res.data.isHot || 0,
        status: res.data.status !== undefined ? res.data.status : 1
      })
      activeTab.value = 'edit'
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取分类详情失败' })
  } finally {
    formLoading.value = false
  }
}

// 添加根分类
const handleAddRoot = () => {
  currentCategory.value = null
  handleResetForm()
  activeTab.value = 'edit'
}

// 添加子分类
const handleAddChild = (parent) => {
  currentCategory.value = null
  handleResetForm()
  categoryForm.parentId = parent.id
  activeTab.value = 'edit'
}

// 编辑分类
const handleEdit = (data) => {
  handleNodeClick(data)
}

// 查看详情
const handleView = async (row) => {
  try {
    const res = await adminAPI.getCategoryDetail(row.id)
    if (res.code === 200 && res.data) {
      currentRow.value = res.data
      viewDialogVisible.value = true
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取详情失败' })
  }
}

// 删除分类
const handleDelete = (data) => {
  ElMessageBox.confirm(
    `确定要删除分类 "${data.name}" 吗？删除后其子分类也会被删除！`,
    '删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      await adminAPI.deleteCategory(data.id)
      showSuccess('删除成功')
      fetchCategoryTree()
      fetchCategoryList()
      if (currentCategory.value?.id === data.id) {
        handleCancel()
      }
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

// 取消编辑
const handleCancel = () => {
  currentCategory.value = null
  handleResetForm()
  activeTab.value = 'list'
}

// 重置表单
const handleResetForm = () => {
  categoryFormRef.value?.resetFields()
  Object.assign(categoryForm, {
    id: null,
    name: '',
    code: '',
    keyWord: '',
    description: '',
    parentId: 0,
    sortOrder: 0,
    iconUrl: '',
    isHot: 0,
    status: 1
  })
}

// 提交表单
const handleSubmit = async () => {
  if (!categoryFormRef.value) return
  
  await categoryFormRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      submitting.value = true
      const data = { ...categoryForm }
      // 移除id（如果是新建）
      if (!data.id) {
        delete data.id
      }
      
      // 确保parentId是数字
      if (data.parentId === null || data.parentId === undefined) {
        data.parentId = 0
      }
      
      if (data.id) {
        await adminAPI.updateCategory(data.id, data)
        showSuccess('更新成功')
      } else {
        await adminAPI.createCategory(data)
        showSuccess('创建成功')
      }
      fetchCategoryTree()
      fetchCategoryList()
      handleCancel()
    } catch (error) {
      handleApiError(error, { defaultMessage: data.id ? '更新失败' : '创建失败' })
    } finally {
      submitting.value = false
    }
  })
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchCategoryList()
}

// 重置搜索
const handleReset = () => {
  searchForm.keyword = ''
  searchForm.parentId = null
  handleSearch()
}

// 刷新列表
const handleRefreshList = () => {
  fetchCategoryList()
}

// 分页
const handleSizeChange = (size) => {
  pagination.value.size = size
  pagination.value.page = 1
  fetchCategoryList()
}

const handlePageChange = (page) => {
  pagination.value.page = page
  fetchCategoryList()
}

onMounted(() => {
  fetchCategoryTree()
  fetchCategoryList()
})
</script>

<style lang="scss" scoped>
.admin-content-categories {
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

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  
  .content-preview {
    padding: 10px;
    background-color: #f5f7fa;
    border-radius: 4px;
    white-space: pre-wrap;
    line-height: 1.6;
  }
}
</style>
