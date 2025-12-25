<template>
  <div class="config-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>系统配置管理</span>
          <div>
            <el-button type="primary" @click="handleAdd">新增配置</el-button>
            <el-button type="success" @click="handleRefreshAllCache">刷新所有缓存</el-button>
          </div>
        </div>
      </template>

      <!-- 搜索栏 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="配置分组">
          <el-select v-model="searchForm.group" placeholder="请选择分组" clearable style="width: 200px">
            <el-option label="全部" value="" />
            <el-option label="默认分组" value="DEFAULT" />
            <el-option label="系统配置" value="SYSTEM" />
            <el-option label="业务配置" value="BUSINESS" />
            <el-option label="功能开关" value="FEATURE" />
            <el-option label="限制配置" value="LIMIT" />
            <el-option label="通知配置" value="NOTIFICATION" />
            <el-option label="上传配置" value="UPLOAD" />
            <el-option label="用户模块配置" value="USER" />
            <el-option label="企业模块配置" value="ENTERPRISE" />
            <el-option label="招聘模块配置" value="RECRUITMENT" />
            <el-option label="内容模块配置" value="CONTENT" />
            <el-option label="沟通模块配置" value="COMMUNICATION" />
            <el-option label="合作共创模块配置" value="COLLABORATION" />
            <el-option label="支付配置" value="PAYMENT" />
            <el-option label="短信配置" value="SMS" />
            <el-option label="第三方集成配置" value="INTEGRATION" />
            <el-option label="安全配置" value="SECURITY" />
            <el-option label="性能配置" value="PERFORMANCE" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.enabled" placeholder="请选择状态" clearable style="width: 150px">
            <el-option label="全部" value="" />
            <el-option label="启用" :value="1" />
            <el-option label="禁用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="配置键/名称/描述" clearable style="width: 250px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 配置列表 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        :default-sort="{ prop: 'sort', order: 'descending' }"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="configKey" label="配置键" min-width="200" show-overflow-tooltip />
        <el-table-column prop="configName" label="配置名称" min-width="150" />
        <el-table-column prop="configValue" label="配置值" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row.configType === 'BOOLEAN'">
              <el-tag :type="row.configValue === 'true' || row.configValue === '1' ? 'success' : 'info'">
                {{ row.configValue === 'true' || row.configValue === '1' ? '是' : '否' }}
              </el-tag>
            </span>
            <span v-else>{{ row.configValue || '--' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="configType" label="类型" width="100">
          <template #default="{ row }">
            <el-tag size="small">{{ row.configType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="configGroup" label="分组" width="120">
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.configGroup }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="enabled" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.enabled === 1 ? 'success' : 'danger'" size="small">
              {{ row.enabled === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="80" sortable />
        <el-table-column prop="effectiveTime" label="生效时间" width="180">
          <template #default="{ row }">
            <span v-if="row.effectiveTime">{{ row.effectiveTime }}</span>
            <el-tag v-else type="info" size="small">立即生效</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="expireTime" label="过期时间" width="180">
          <template #default="{ row }">
            <span v-if="row.expireTime">
              <el-tag 
                :type="isExpired(row.expireTime) ? 'danger' : (isExpiring(row.expireTime) ? 'warning' : 'success')" 
                size="small"
              >
                {{ row.expireTime }}
              </el-tag>
            </span>
            <el-tag v-else type="info" size="small">永不过期</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="success" link size="small" @click="handleRefreshCache(row)">刷新缓存</el-button>
            <el-button 
              v-if="row.isSystem !== 1" 
              type="danger" 
              link 
              size="small" 
              @click="handleDelete(row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 配置表单对话框 -->
    <el-dialog 
      v-model="formVisible" 
      :title="formMode === 'add' ? '新增配置' : '编辑配置'" 
      width="700px"
      @close="handleFormClose"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
        <el-form-item label="配置键" prop="configKey">
          <el-input 
            v-model="form.configKey" 
            placeholder="请输入配置键（如：business.max.retry.count）" 
            :disabled="formMode === 'edit'"
          />
          <div class="form-tip">配置键只能包含小写字母、数字、点、下划线和横线</div>
        </el-form-item>
        <el-form-item label="配置类型" prop="configType">
          <el-select v-model="form.configType" placeholder="请选择配置类型" style="width: 100%">
            <el-option label="字符串" value="STRING" />
            <el-option label="整数" value="INTEGER" />
            <el-option label="长整数" value="LONG" />
            <el-option label="浮点数" value="DOUBLE" />
            <el-option label="布尔值" value="BOOLEAN" />
            <el-option label="JSON对象" value="JSON" />
            <el-option label="数组" value="ARRAY" />
          </el-select>
        </el-form-item>
        <el-form-item label="配置分组" prop="configGroup">
          <el-select v-model="form.configGroup" placeholder="请选择配置分组" style="width: 100%">
            <el-option label="默认分组" value="DEFAULT" />
            <el-option label="系统配置" value="SYSTEM" />
            <el-option label="业务配置" value="BUSINESS" />
            <el-option label="功能开关" value="FEATURE" />
            <el-option label="限制配置" value="LIMIT" />
            <el-option label="通知配置" value="NOTIFICATION" />
            <el-option label="上传配置" value="UPLOAD" />
            <el-option label="用户模块配置" value="USER" />
            <el-option label="企业模块配置" value="ENTERPRISE" />
            <el-option label="招聘模块配置" value="RECRUITMENT" />
            <el-option label="内容模块配置" value="CONTENT" />
            <el-option label="沟通模块配置" value="COMMUNICATION" />
            <el-option label="合作共创模块配置" value="COLLABORATION" />
            <el-option label="支付配置" value="PAYMENT" />
            <el-option label="短信配置" value="SMS" />
            <el-option label="第三方集成配置" value="INTEGRATION" />
            <el-option label="安全配置" value="SECURITY" />
            <el-option label="性能配置" value="PERFORMANCE" />
          </el-select>
        </el-form-item>
        <el-form-item label="配置名称" prop="configName">
          <el-input v-model="form.configName" placeholder="请输入配置名称（中文描述）" />
        </el-form-item>
        <el-form-item label="配置值" prop="configValue">
          <el-input 
            v-if="form.configType === 'STRING' || !form.configType"
            v-model="form.configValue" 
            placeholder="请输入配置值" 
          />
          <el-input-number 
            v-else-if="form.configType === 'INTEGER'"
            v-model="form.configValue" 
            :min="0"
            style="width: 100%"
          />
          <el-input-number 
            v-else-if="form.configType === 'LONG'"
            v-model="form.configValue" 
            :min="0"
            style="width: 100%"
          />
          <el-input-number 
            v-else-if="form.configType === 'DOUBLE'"
            v-model="form.configValue" 
            :min="0"
            :precision="2"
            style="width: 100%"
          />
          <el-switch 
            v-else-if="form.configType === 'BOOLEAN'"
            v-model="form.configValue"
            active-text="是"
            inactive-text="否"
          />
          <el-input 
            v-else-if="form.configType === 'JSON'"
            v-model="form.configValue" 
            type="textarea" 
            :rows="4"
            placeholder='请输入JSON格式，如：{"key": "value"}' 
          />
          <el-input 
            v-else-if="form.configType === 'ARRAY'"
            v-model="form.configValue" 
            placeholder="请输入数组，多个值用逗号分隔，如：value1,value2,value3" 
          />
        </el-form-item>
        <el-form-item label="默认值">
          <el-input v-model="form.defaultValue" placeholder="请输入默认值（可选）" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入配置描述（可选）" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="form.sort" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="生效时间">
          <el-date-picker
            v-model="form.effectiveTime"
            type="datetime"
            placeholder="选择生效时间（可选，留空表示立即生效）"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 100%"
            clearable
            :disabled-date="(time) => form.expireTime && time && dayjs(time).isAfter(dayjs(form.expireTime))"
          />
          <div class="form-tip">留空表示立即生效，生效时间不能晚于过期时间</div>
        </el-form-item>
        <el-form-item label="过期时间">
          <el-date-picker
            v-model="form.expireTime"
            type="datetime"
            placeholder="选择过期时间（可选，留空表示永不过期）"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 100%"
            clearable
            :disabled-date="(time) => form.effectiveTime && time && dayjs(time).isBefore(dayjs(form.effectiveTime))"
          />
          <div class="form-tip">留空表示永不过期，过期时间不能早于生效时间</div>
        </el-form-item>
        <el-form-item label="状态" prop="enabled">
          <el-radio-group v-model="form.enabled">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="formMode === 'edit'" label="变更原因">
          <el-input v-model="form.changeReason" type="textarea" :rows="2" placeholder="请输入变更原因（可选）" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm" :loading="formLoading">确定</el-button>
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

// 搜索表单
const searchForm = reactive({
  group: '',
  enabled: '',
  keyword: ''
})

// 配置表单
const formVisible = ref(false)
const formRef = ref(null)
const formLoading = ref(false)
const formMode = ref('add')
const form = reactive({
  configKey: '',
  configValue: '',
  configType: 'STRING',
  configGroup: 'DEFAULT',
  configName: '',
  description: '',
  defaultValue: '',
  enabled: 1,
  sort: 0,
  changeReason: '',
  effectiveTime: null,
  expireTime: null
})

const rules = {
  configKey: [
    { required: true, message: '请输入配置键', trigger: 'blur' },
    { pattern: /^[a-z0-9._-]+$/, message: '配置键只能包含小写字母、数字、点、下划线和横线', trigger: 'blur' }
  ],
  configType: [{ required: true, message: '请选择配置类型', trigger: 'change' }],
  configGroup: [{ required: true, message: '请选择配置分组', trigger: 'change' }],
  configName: [{ required: true, message: '请输入配置名称', trigger: 'blur' }],
  enabled: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 获取配置列表
const fetchList = async () => {
  try {
    loading.value = true
    const params = {}
    if (searchForm.group) params.group = searchForm.group
    if (searchForm.enabled !== '') params.enabled = searchForm.enabled
    if (searchForm.keyword) params.keyword = searchForm.keyword
    
    const res = await adminAPI.getConfigList(params)
    if (res.code === 200) {
      tableData.value = res.data || []
    } else {
      ElMessage.error(res.message || '获取配置列表失败')
    }
  } catch (error) {
    console.error('获取配置列表失败:', error)
    ElMessage.error('获取配置列表失败')
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  fetchList()
}

// 重置
const handleReset = () => {
  searchForm.group = ''
  searchForm.enabled = ''
  searchForm.keyword = ''
  fetchList()
}

// 新增配置
const handleAdd = () => {
  formMode.value = 'add'
  currentEditId.value = null // 清空编辑ID
  Object.assign(form, {
    configKey: '',
    configValue: '',
    configType: 'STRING',
    configGroup: 'DEFAULT',
    configName: '',
    description: '',
    defaultValue: '',
    enabled: 1,
    sort: 0,
    changeReason: '',
    effectiveTime: null,
    expireTime: null
  })
  formVisible.value = true
}

// 编辑配置
const currentEditId = ref(null) // 保存当前编辑的配置ID

const handleEdit = (row) => {
  formMode.value = 'edit'
  currentEditId.value = row.id // 保存配置ID
  
  // 根据配置类型转换值
  let configValue = row.configValue
  if (row.configType === 'BOOLEAN') {
    // 布尔值转换为布尔类型，供el-switch使用
    configValue = configValue === 'true' || configValue === '1' || configValue === true
  } else if (row.configType === 'INTEGER' || row.configType === 'LONG') {
    // 整数类型转换为数字，供el-input-number使用
    configValue = configValue ? parseInt(configValue) : null
  } else if (row.configType === 'DOUBLE') {
    // 浮点数类型转换为数字，供el-input-number使用
    configValue = configValue ? parseFloat(configValue) : null
  }
  
  Object.assign(form, {
    configKey: row.configKey,
    configValue: configValue,
    configType: row.configType,
    configGroup: row.configGroup,
    configName: row.configName,
    description: row.description || '',
    defaultValue: row.defaultValue || '',
    enabled: row.enabled,
    sort: row.sort || 0,
    changeReason: '',
    effectiveTime: row.effectiveTime || null,
    expireTime: row.expireTime || null
  })
  formVisible.value = true
}

// 删除配置
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该配置吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await adminAPI.deleteConfig(row.id)
      if (res.code === 200) {
        ElMessage.success('删除成功')
        fetchList()
      } else {
        ElMessage.error(res.message || '删除失败')
      }
    } catch (error) {
      console.error('删除配置失败:', error)
      ElMessage.error('删除失败')
    }
  }).catch(() => {})
}

// 刷新缓存
const handleRefreshCache = async (row) => {
  try {
    const res = await adminAPI.refreshConfigCache(row.configKey)
    if (res.code === 200) {
      ElMessage.success('刷新缓存成功')
    } else {
      ElMessage.error(res.message || '刷新缓存失败')
    }
  } catch (error) {
    console.error('刷新缓存失败:', error)
    ElMessage.error('刷新缓存失败')
  }
}

// 刷新所有缓存
const handleRefreshAllCache = () => {
  ElMessageBox.confirm('确定要刷新所有配置缓存吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      const res = await adminAPI.refreshAllConfigCache()
      if (res.code === 200) {
        ElMessage.success('刷新所有缓存成功')
      } else {
        ElMessage.error(res.message || '刷新缓存失败')
      }
    } catch (error) {
      console.error('刷新所有缓存失败:', error)
      ElMessage.error('刷新缓存失败')
    }
  }).catch(() => {})
}

// 提交表单
const submitForm = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      formLoading.value = true
      
      // 处理布尔值
      if (form.configType === 'BOOLEAN') {
        // el-switch 返回的是布尔值，需要转换为字符串
        form.configValue = form.configValue === true || form.configValue === 'true' || form.configValue === '1' ? 'true' : 'false'
      }
      
      // 处理数字类型
      if (form.configType === 'INTEGER' || form.configType === 'LONG' || form.configType === 'DOUBLE') {
        // el-input-number 清空后会变成 null，需要转换为空字符串或保持null
        if (form.configValue === null || form.configValue === undefined || form.configValue === '') {
          form.configValue = '' // 允许为空字符串
        } else {
          form.configValue = String(form.configValue)
        }
      }
      
      // 验证JSON格式
      if (form.configType === 'JSON' && form.configValue) {
        try {
          JSON.parse(form.configValue)
        } catch (e) {
          ElMessage.error('JSON格式不正确，请检查')
          return
        }
      }
      
      // 处理时间字段：确保 null 值被正确传递（el-date-picker 清空时返回 null）
      // 如果时间字段为空字符串，转换为 null
      const submitData = { ...form }
      if (submitData.effectiveTime === '' || submitData.effectiveTime === undefined) {
        submitData.effectiveTime = null
      }
      if (submitData.expireTime === '' || submitData.expireTime === undefined) {
        submitData.expireTime = null
      }
      
      if (formMode.value === 'add') {
        const res = await adminAPI.createConfig(submitData)
        if (res.code === 200) {
          ElMessage.success('创建成功')
          formVisible.value = false
          fetchList()
        } else {
          ElMessage.error(res.message || '创建失败')
        }
      } else {
        // 使用保存的配置ID，避免在过滤后的列表中查找不到
        if (!currentEditId.value) {
          ElMessage.error('未找到配置ID')
          return
        }
        
        const updateData = { ...submitData }
        delete updateData.configKey // 配置键不可修改
        
        const res = await adminAPI.updateConfig(currentEditId.value, updateData)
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

// 表单关闭
const handleFormClose = () => {
  formRef.value?.resetFields()
  currentEditId.value = null // 清空编辑ID
}

// 检查配置是否已过期
const isExpired = (expireTime) => {
  if (!expireTime) return false
  return dayjs(expireTime).isBefore(dayjs())
}

// 检查配置是否即将过期（7天内）
const isExpiring = (expireTime) => {
  if (!expireTime) return false
  const now = dayjs()
  const expire = dayjs(expireTime)
  const daysUntilExpire = expire.diff(now, 'day')
  return daysUntilExpire >= 0 && daysUntilExpire <= 7
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.config-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .search-form {
    margin-bottom: 20px;
  }
  
  .form-tip {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
  }
}
</style>

