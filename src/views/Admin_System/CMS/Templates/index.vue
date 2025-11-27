<template>
  <div class="admin-cms-templates">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>通知模板管理</span>
          <el-button type="primary" @click="handleAdd">添加模板</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="模板名称">
          <el-input v-model="searchForm.keyword" placeholder="模板名称" clearable />
        </el-form-item>
        <el-form-item label="模板类型">
          <el-select v-model="searchForm.type" placeholder="请选择" clearable>
            <el-option label="系统通知" value="SYSTEM" />
            <el-option label="站内消息" value="IN_APP" />
            <el-option label="短信通知" value="SMS" />
            <el-option label="邮件通知" value="EMAIL" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 数据表格 -->
      <el-table v-loading="loading" :data="tableData" border style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="templateName" label="模板名称" min-width="150" show-overflow-tooltip />
        <el-table-column prop="type" label="模板类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeTag(row.type)">
              {{ getTypeText(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="content" label="内容" min-width="300" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-html="row.content?.substring(0, 100)"></span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button type="warning" link @click="handleEdit(row)">编辑</el-button>
            <el-button type="info" link @click="handlePreview(row)">预览</el-button>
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

    <!-- 编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="模板名称" prop="templateName">
          <el-input v-model="form.templateName" placeholder="请输入模板名称" />
        </el-form-item>
        <el-form-item label="模板类型" prop="type">
          <el-select v-model="form.type" placeholder="请选择模板类型" style="width: 100%">
            <el-option label="系统通知" value="SYSTEM" />
            <el-option label="站内消息" value="IN_APP" />
            <el-option label="短信通知" value="SMS" />
            <el-option label="邮件通知" value="EMAIL" />
          </el-select>
        </el-form-item>
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="内容" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="8"
            placeholder="请输入模板内容（支持变量，如：{userName}, {content}）"
          />
        </el-form-item>
        <el-form-item label="变量说明">
          <el-alert
            title="可用变量：{userName} - 用户名, {content} - 内容, {time} - 时间, {link} - 链接"
            type="info"
            :closable="false"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">确定</el-button>
      </template>
    </el-dialog>

    <!-- 查看详情对话框 -->
    <el-dialog v-model="viewDialogVisible" title="模板详情" width="700px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="模板ID">{{ currentRow.id }}</el-descriptions-item>
        <el-descriptions-item label="模板名称">{{ currentRow.templateName }}</el-descriptions-item>
        <el-descriptions-item label="模板类型">
          <el-tag :type="getTypeTag(currentRow.type)">
            {{ getTypeText(currentRow.type) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="标题">{{ currentRow.title }}</el-descriptions-item>
        <el-descriptions-item label="内容" :span="2">
          <div class="content-preview" v-html="currentRow.content"></div>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow.createTime }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ currentRow.updateTime || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- 预览对话框 -->
    <el-dialog v-model="previewDialogVisible" title="模板预览" width="600px">
      <el-card v-if="previewData" shadow="hover">
        <template #header>
          <div class="preview-header">
            <span>{{ previewData.title }}</span>
            <el-tag :type="getTypeTag(previewData.type)" size="small">
              {{ getTypeText(previewData.type) }}
            </el-tag>
          </div>
        </template>
        <div class="preview-content" v-html="previewData.content"></div>
      </el-card>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const loading = ref(false)
const submitting = ref(false)
const dialogVisible = ref(false)
const viewDialogVisible = ref(false)
const previewDialogVisible = ref(false)
const dialogTitle = ref('添加模板')
const formRef = ref(null)

const tableData = ref([])
const currentRow = ref(null)
const previewData = ref(null)
const searchForm = reactive({
  keyword: '',
  type: ''
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const form = reactive({
  id: null,
  templateName: '',
  type: 'SYSTEM',
  title: '',
  content: ''
})

const rules = {
  templateName: [{ required: true, message: '请输入模板名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择模板类型', trigger: 'change' }],
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  content: [{ required: true, message: '请输入内容', trigger: 'blur' }]
}

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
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
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getNotificationTemplateList(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || res.data?.records || []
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

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchList()
}

// 重置
const handleReset = () => {
  searchForm.keyword = ''
  searchForm.type = ''
  handleSearch()
}

// 添加
const handleAdd = () => {
  dialogTitle.value = '添加模板'
  Object.assign(form, {
    id: null,
    templateName: '',
    type: 'SYSTEM',
    title: '',
    content: ''
  })
  dialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  dialogTitle.value = '编辑模板'
  Object.assign(form, {
    id: row.id,
    templateName: row.templateName || '',
    type: row.type || 'SYSTEM',
    title: row.title || '',
    content: row.content || ''
  })
  dialogVisible.value = true
}

// 查看
const handleView = (row) => {
  currentRow.value = row
  viewDialogVisible.value = true
}

// 预览
const handlePreview = (row) => {
  // 替换变量为示例值
  let previewContent = row.content || ''
  previewContent = previewContent.replace(/{userName}/g, '张三')
  previewContent = previewContent.replace(/{content}/g, '这是一条示例内容')
  previewContent = previewContent.replace(/{time}/g, new Date().toLocaleString('zh-CN'))
  previewContent = previewContent.replace(/{link}/g, 'https://example.com')
  
  previewData.value = {
    title: row.title || '',
    type: row.type || 'SYSTEM',
    content: previewContent
  }
  previewDialogVisible.value = true
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该模板吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteNotificationTemplate(row.id)
      showSuccess('删除成功')
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

// 提交
const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      submitting.value = true
      const data = { ...form }
      
      if (data.id) {
        await adminAPI.updateNotificationTemplate(data.id, data)
        showSuccess('更新成功')
      } else {
        await adminAPI.createNotificationTemplate(data)
        showSuccess('创建成功')
      }
      dialogVisible.value = false
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: data.id ? '更新失败' : '创建失败' })
    } finally {
      submitting.value = false
    }
  })
}

// 类型标签
const getTypeTag = (type) => {
  const map = {
    'SYSTEM': 'primary',
    'IN_APP': 'success',
    'SMS': 'warning',
    'EMAIL': 'info'
  }
  return map[type] || 'info'
}

// 类型文本
const getTypeText = (type) => {
  const map = {
    'SYSTEM': '系统通知',
    'IN_APP': '站内消息',
    'SMS': '短信通知',
    'EMAIL': '邮件通知'
  }
  return map[type] || type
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
.admin-cms-templates {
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

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  
  .content-preview {
    padding: 10px;
    background-color: #f5f7fa;
    border-radius: 4px;
    max-height: 400px;
    overflow-y: auto;
  }
  
  .preview-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .preview-content {
    padding: 10px;
    background-color: #f5f7fa;
    border-radius: 4px;
    line-height: 1.6;
  }
}
</style>
