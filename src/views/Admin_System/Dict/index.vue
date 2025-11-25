<template>
  <div class="dict-management">
    <el-row :gutter="20">
      <!-- 字典类型列表 -->
      <el-col :span="8">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>字典类型</span>
              <el-button type="primary" size="small" @click="handleAddType">新增类型</el-button>
            </div>
          </template>
          <el-table 
            v-loading="typeLoading" 
            :data="typeList" 
            border 
            highlight-current-row
            @current-change="handleTypeSelect"
            style="width: 100%"
          >
            <el-table-column prop="typeCode" label="编码" width="120" />
            <el-table-column prop="typeName" label="名称" />
            <el-table-column prop="enabled" label="状态" width="80">
              <template #default="{ row }">
                <el-tag :type="row.enabled === 1 ? 'success' : 'danger'" size="small">
                  {{ row.enabled === 1 ? '启用' : '禁用' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="120">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click.stop="handleEditType(row)">编辑</el-button>
                <el-button type="danger" link size="small" @click.stop="handleDeleteType(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <!-- 字典项列表 -->
      <el-col :span="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>字典项 - {{ currentType?.typeName || '请选择字典类型' }}</span>
              <el-button 
                v-if="currentType" 
                type="primary" 
                size="small" 
                @click="handleAddItem"
              >
                新增项
              </el-button>
            </div>
          </template>
          <el-table v-loading="itemLoading" :data="itemList" border style="width: 100%">
            <el-table-column prop="itemCode" label="编码" width="150" />
            <el-table-column prop="itemLabel" label="名称" width="150" />
            <el-table-column prop="itemValue" label="值" width="120" />
            <el-table-column prop="description" label="描述" min-width="150" show-overflow-tooltip />
            <el-table-column prop="sort" label="排序" width="80" />
            <el-table-column prop="enabled" label="状态" width="80">
              <template #default="{ row }">
                <el-tag :type="row.enabled === 1 ? 'success' : 'danger'" size="small">
                  {{ row.enabled === 1 ? '启用' : '禁用' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleEditItem(row)">编辑</el-button>
                <el-button type="danger" link size="small" @click="handleDeleteItem(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <!-- 字典类型表单对话框 -->
    <el-dialog 
      v-model="typeFormVisible" 
      :title="typeFormMode === 'add' ? '新增字典类型' : '编辑字典类型'" 
      width="600px"
    >
      <el-form :model="typeForm" :rules="typeRules" ref="typeFormRef" label-width="100px">
        <el-form-item label="类型编码" prop="typeCode">
          <el-input v-model="typeForm.typeCode" placeholder="请输入类型编码" :disabled="typeFormMode === 'edit'" />
        </el-form-item>
        <el-form-item label="类型名称" prop="typeName">
          <el-input v-model="typeForm.typeName" placeholder="请输入类型名称" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="typeForm.description" type="textarea" :rows="3" placeholder="请输入描述" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="typeForm.sort" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态" prop="enabled">
          <el-radio-group v-model="typeForm.enabled">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="typeFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitTypeForm" :loading="typeFormLoading">确定</el-button>
      </template>
    </el-dialog>

    <!-- 字典项表单对话框 -->
    <el-dialog 
      v-model="itemFormVisible" 
      :title="itemFormMode === 'add' ? '新增字典项' : '编辑字典项'" 
      width="600px"
    >
      <el-form :model="itemForm" :rules="itemRules" ref="itemFormRef" label-width="100px">
        <el-form-item label="类型编码">
          <el-input v-model="itemForm.typeCode" disabled />
        </el-form-item>
        <el-form-item label="项编码" prop="itemCode">
          <el-input v-model="itemForm.itemCode" placeholder="请输入项编码" :disabled="itemFormMode === 'edit'" />
        </el-form-item>
        <el-form-item label="项名称" prop="itemLabel">
          <el-input v-model="itemForm.itemLabel" placeholder="请输入项名称" />
        </el-form-item>
        <el-form-item label="项值" prop="itemValue">
          <el-input v-model="itemForm.itemValue" placeholder="请输入项值（可选）" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input v-model="itemForm.description" type="textarea" :rows="3" placeholder="请输入描述" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="itemForm.sort" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态" prop="enabled">
          <el-radio-group v-model="itemForm.enabled">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="itemFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitItemForm" :loading="itemFormLoading">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'

const typeLoading = ref(false)
const itemLoading = ref(false)
const typeList = ref([])
const itemList = ref([])
const currentType = ref(null)

// 字典类型表单
const typeFormVisible = ref(false)
const typeFormRef = ref(null)
const typeFormLoading = ref(false)
const typeFormMode = ref('add')
const typeForm = ref({
  typeCode: '',
  typeName: '',
  description: '',
  sort: 0,
  enabled: 1
})
const currentTypeId = ref(null)

const typeRules = {
  typeCode: [{ required: true, message: '请输入类型编码', trigger: 'blur' }],
  typeName: [{ required: true, message: '请输入类型名称', trigger: 'blur' }],
  enabled: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 字典项表单
const itemFormVisible = ref(false)
const itemFormRef = ref(null)
const itemFormLoading = ref(false)
const itemFormMode = ref('add')
const itemForm = ref({
  typeCode: '',
  itemCode: '',
  itemLabel: '',
  itemValue: '',
  description: '',
  sort: 0,
  enabled: 1
})
const currentItemId = ref(null)

const itemRules = {
  itemCode: [{ required: true, message: '请输入项编码', trigger: 'blur' }],
  itemLabel: [{ required: true, message: '请输入项名称', trigger: 'blur' }],
  enabled: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 获取字典类型列表
const fetchTypeList = async () => {
  try {
    typeLoading.value = true
    const res = await adminAPI.getDictTypes()
    if (res && Array.isArray(res)) {
      typeList.value = res
    } else if (res.code === 200) {
      typeList.value = res.data || []
    }
  } catch (error) {
    console.error('获取字典类型列表失败:', error)
    ElMessage.error('获取数据失败')
  } finally {
    typeLoading.value = false
  }
}

// 获取字典项列表
const fetchItemList = async (typeCode) => {
  if (!typeCode) {
    itemList.value = []
    return
  }
  try {
    itemLoading.value = true
    const res = await adminAPI.getDictItemsByType(typeCode)
    if (res && Array.isArray(res)) {
      itemList.value = res
    } else if (res.code === 200) {
      itemList.value = res.data || []
    }
  } catch (error) {
    console.error('获取字典项列表失败:', error)
    ElMessage.error('获取数据失败')
  } finally {
    itemLoading.value = false
  }
}

// 选择字典类型
const handleTypeSelect = (row) => {
  if (row) {
    currentType.value = row
    fetchItemList(row.typeCode)
  }
}

// 新增字典类型
const handleAddType = () => {
  typeFormMode.value = 'add'
  typeForm.value = {
    typeCode: '',
    typeName: '',
    description: '',
    sort: 0,
    enabled: 1
  }
  typeFormVisible.value = true
}

// 编辑字典类型
const handleEditType = (row) => {
  typeFormMode.value = 'edit'
  currentTypeId.value = row.id
  typeForm.value = {
    typeCode: row.typeCode,
    typeName: row.typeName,
    description: row.description || '',
    sort: row.sort || 0,
    enabled: row.enabled
  }
  typeFormVisible.value = true
}

// 删除字典类型
const handleDeleteType = (row) => {
  ElMessageBox.confirm('确定要删除该字典类型吗？删除后该类型下的所有字典项也会被删除。', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteDictType(row.id)
      ElMessage.success('删除成功')
      fetchTypeList()
      if (currentType.value?.id === row.id) {
        currentType.value = null
        itemList.value = []
      }
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

// 提交字典类型表单
const submitTypeForm = async () => {
  if (!typeFormRef.value) return
  
  await typeFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        typeFormLoading.value = true
        if (typeFormMode.value === 'add') {
          await adminAPI.createDictType(typeForm.value)
          ElMessage.success('添加成功')
        } else {
          await adminAPI.updateDictType(currentTypeId.value, typeForm.value)
          ElMessage.success('更新成功')
        }
        typeFormVisible.value = false
        fetchTypeList()
      } catch (error) {
        ElMessage.error(typeFormMode.value === 'add' ? '添加失败' : '更新失败')
      } finally {
        typeFormLoading.value = false
      }
    }
  })
}

// 新增字典项
const handleAddItem = () => {
  if (!currentType.value) {
    ElMessage.warning('请先选择字典类型')
    return
  }
  itemFormMode.value = 'add'
  itemForm.value = {
    typeCode: currentType.value.typeCode,
    itemCode: '',
    itemLabel: '',
    itemValue: '',
    description: '',
    sort: 0,
    enabled: 1
  }
  itemFormVisible.value = true
}

// 编辑字典项
const handleEditItem = (row) => {
  itemFormMode.value = 'edit'
  currentItemId.value = row.id
  itemForm.value = {
    typeCode: row.typeCode,
    itemCode: row.itemCode,
    itemLabel: row.itemLabel,
    itemValue: row.itemValue || '',
    description: row.description || '',
    sort: row.sort || 0,
    enabled: row.enabled
  }
  itemFormVisible.value = true
}

// 删除字典项
const handleDeleteItem = (row) => {
  ElMessageBox.confirm('确定要删除该字典项吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteDictItem(row.id)
      ElMessage.success('删除成功')
      fetchItemList(currentType.value.typeCode)
    } catch (error) {
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

// 提交字典项表单
const submitItemForm = async () => {
  if (!itemFormRef.value) return
  
  await itemFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        itemFormLoading.value = true
        if (itemFormMode.value === 'add') {
          await adminAPI.createDictItem(itemForm.value)
          ElMessage.success('添加成功')
        } else {
          await adminAPI.updateDictItem(currentItemId.value, itemForm.value)
          ElMessage.success('更新成功')
        }
        itemFormVisible.value = false
        fetchItemList(currentType.value.typeCode)
      } catch (error) {
        ElMessage.error(itemFormMode.value === 'add' ? '添加失败' : '更新失败')
      } finally {
        itemFormLoading.value = false
      }
    }
  })
}

onMounted(() => {
  fetchTypeList()
})
</script>

<style lang="scss" scoped>
.dict-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
