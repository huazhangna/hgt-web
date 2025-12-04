<template>
  <div class="file-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>文件管理</span>
          <div class="header-actions">
            <div class="upload-section">
              <el-select 
                v-model="uploadType" 
                placeholder="选择上传类型" 
                style="width: 150px; margin-right: 8px;"
                clearable
              >
                <el-option label="产品文件" value="product" />
                <el-option label="头像" value="avatar" />
                <el-option label="Logo" value="logo" />
                <el-option label="公共资源" value="public" />
                <el-option label="私有文件" value="private" />
                <el-option label="聊天文件" value="chat" />
                <el-option label="经验广场" value="square" />
                <el-option label="默认" value="default" />
              </el-select>
              <el-upload
                ref="uploadRef"
                :http-request="handleCustomUpload"
                :before-upload="beforeUpload"
                :on-success="handleUploadSuccess"
                :on-error="handleUploadError"
                :on-progress="handleUploadProgress"
                :show-file-list="false"
                :multiple="true"
              >
                <el-button type="success" :loading="uploading" :disabled="!uploadType">
                  <el-icon><Upload /></el-icon>
                  上传文件
                </el-button>
              </el-upload>
            </div>
            <el-button type="danger" @click="handleBatchDelete" :disabled="selectedFiles.length === 0">
              批量删除
            </el-button>
            <el-button type="primary" @click="handleRefresh">刷新</el-button>
          </div>
        </div>
      </template>
      
      <!-- 数据源切换 -->
      <div class="data-source-switch">
        <el-radio-group v-model="dataSource" @change="handleDataSourceChange">
          <el-radio-button label="database">数据库文件</el-radio-button>
          <el-radio-button label="obs">OBS存储文件</el-radio-button>
        </el-radio-group>
        <el-tag type="info" style="margin-left: 12px;">
          {{ dataSource === 'database' ? '从数据库查询文件记录' : '直接从OBS存储桶查询' }}
        </el-tag>
      </div>

      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
            <el-form-item v-if="dataSource === 'database'" label="文件分类">
          <el-select v-model="searchForm.category" placeholder="全部分类" clearable style="width: 150px">
            <el-option label="全部" value="" />
            <el-option label="头像" value="avatar" />
            <el-option label="Logo" value="logo" />
            <el-option label="产品图片" value="product" />
            <el-option label="公共资源" value="public" />
            <el-option label="私有文件" value="private" />
            <el-option label="聊天文件" value="chat" />
            <el-option label="经验广场" value="square" />
            <el-option label="默认" value="default" />
          </el-select>
        </el-form-item>
        <el-form-item label="路径前缀">
          <el-input v-model="searchForm.prefix" placeholder="例如: avatar/, public/2024/" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="搜索文件名、路径等" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 批量操作栏 -->
      <transition name="fade">
        <div v-if="selectedFiles.length > 0" class="batch-actions">
          <span class="selected-count">已选择 <strong>{{ selectedFiles.length }}</strong> 个文件</span>
          <el-button type="danger" size="small" @click="handleBatchDelete" :loading="batchLoading">
            批量删除
          </el-button>
          <el-button type="info" size="small" @click="handleClearSelection">取消选择</el-button>
        </div>
      </transition>

      <!-- 文件列表 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        @selection-change="handleSelectionChange"
        empty-text="暂无文件"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="fileName" label="文件名" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <div class="file-name-cell">
              <el-icon style="margin-right: 8px;"><Document /></el-icon>
              <span>{{ row.fileName || row.path?.split('/').pop() || row.key?.split('/').pop() || '-' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="path" label="文件路径" min-width="250" show-overflow-tooltip>
          <template #default="{ row }">
            <div class="file-path-cell">
              <span class="file-path" @click="handlePathClick(row.path || row.key)">{{ row.path || row.key || '-' }}</span>
              <el-button 
                type="text" 
                size="small" 
                @click="handleCopyUrl(row)"
                title="复制文件URL"
              >
                <el-icon><CopyDocument /></el-icon>
              </el-button>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="fileSize" label="文件大小" width="120">
          <template #default="{ row }">
            {{ formatFileSize(row.fileSize) }}
          </template>
        </el-table-column>
        <el-table-column prop="category" label="文件分类" width="120" v-if="dataSource === 'database'">
          <template #default="{ row }">
            <el-tag :type="getCategoryTagType(row.category)" size="small">
              {{ getCategoryLabel(row.category) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="url" label="文件URL" min-width="200" show-overflow-tooltip v-if="dataSource === 'database'">
          <template #default="{ row }">
            <el-link v-if="row.url" :href="row.url" target="_blank" type="primary" :underline="false">
              {{ row.url.substring(0, 50) }}{{ row.url.length > 50 ? '...' : '' }}
            </el-link>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handlePreview(row)">预览</el-button>
            <el-button type="info" link @click="handleDownload(row)">下载</el-button>
            <el-button type="success" link @click="handleCopyUrl(row)">复制URL</el-button>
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

    <!-- 文件预览对话框 -->
    <el-dialog v-model="previewVisible" title="文件预览" width="800px">
      <div v-if="previewFile" class="preview-content">
        <div class="preview-info">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="文件名">{{ previewFile.fileName || previewFile.path?.split('/').pop() || previewFile.key?.split('/').pop() || '-' }}</el-descriptions-item>
            <el-descriptions-item label="文件大小">{{ formatFileSize(previewFile.fileSize) }}</el-descriptions-item>
            <el-descriptions-item label="文件类型">{{ previewFile.contentType || getContentTypeFromFileName(previewFile.fileName) || '-' }}</el-descriptions-item>
            <el-descriptions-item label="文件分类" v-if="previewFile.category">
              <el-tag :type="getCategoryTagType(previewFile.category)" size="small">
                {{ getCategoryLabel(previewFile.category) }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="文件路径" :span="2">{{ previewFile.path || previewFile.key || '-' }}</el-descriptions-item>
            <el-descriptions-item label="文件URL" :span="2" v-if="previewFile.url">
              <el-link :href="previewFile.url" target="_blank" type="primary">{{ previewFile.url }}</el-link>
            </el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="preview-body">
          <!-- 图片预览 -->
          <el-image
            v-if="isImageFile(previewFile.contentType || getContentTypeFromFileName(previewFile.fileName))"
            :src="previewUrl"
            fit="contain"
            style="max-width: 100%; max-height: 500px;"
            :preview-src-list="[previewUrl]"
            preview-teleported
          />
          <!-- 视频预览 -->
          <video
            v-else-if="isVideoFile(previewFile.contentType || getContentTypeFromFileName(previewFile.fileName))"
            :src="previewUrl"
            controls
            style="max-width: 100%; max-height: 500px;"
          />
          <!-- PDF预览 -->
          <iframe
            v-else-if="isPdfFile(previewFile.contentType || getContentTypeFromFileName(previewFile.fileName))"
            :src="previewUrl"
            style="width: 100%; height: 600px; border: none;"
          />
          <!-- 文本文件预览 -->
          <el-scrollbar v-else-if="isTextFile(previewFile.contentType || getContentTypeFromFileName(previewFile.fileName))" style="height: 400px;">
            <pre class="text-preview">{{ textPreviewContent }}</pre>
          </el-scrollbar>
          <!-- 其他文件类型 -->
          <div v-else class="preview-placeholder">
            <el-icon :size="64"><Document /></el-icon>
            <p>该文件类型不支持预览</p>
            <div class="preview-actions">
              <el-button type="primary" @click="handleDownload(previewFile)">下载文件</el-button>
              <el-button type="success" @click="handleCopyUrl(previewFile)">复制URL</el-button>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { uploadFile, deleteFile, getPreviewUrl, getDownloadUrl, previewFile as previewFileUrl, downloadFile as downloadFileUrl } from '@/apis/file'
import { useUserStore } from '@/stores/user'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Document, Upload, CopyDocument } from '@element-plus/icons-vue'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const loading = ref(false)
const batchLoading = ref(false)
const uploading = ref(false)
const uploadRef = ref(null)
const userStore = useUserStore()

const tableData = ref([])
const selectedFiles = ref([])
const dataSource = ref('database') // 数据源：database 或 obs
const uploadType = ref('product') // 上传类型，默认为产品图片（不限格式）
const searchForm = reactive({
  category: '',
  prefix: '',
  keyword: ''
})

// 上传类型到前缀的映射
const uploadTypePrefixMap = {
  'avatar': 'avatar/',
  'logo': 'logo/',
  'product': 'product/',
  'public': 'public/',
  'private': 'private/',
  'chat': 'chat/',
  'square': 'square/',
  'default': 'default/'
}

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

// 文件预览
const previewVisible = ref(false)
const previewFile = ref(null)
const previewUrl = ref('')
const textPreviewContent = ref('')

// 自定义上传方法（使用 http 实例，可以自动添加 token 和统一错误处理）
const handleCustomUpload = async (options) => {
  const { file, onSuccess, onError, onProgress } = options
  
  // 检查是否选择了上传类型
  if (!uploadType.value) {
    const error = new Error('请先选择上传类型')
    ElMessage.warning(error.message)
    if (onError) {
      onError(error)
    }
    return Promise.reject(error)
  }
  
  try {
    // 使用选择的上传类型
    const type = uploadType.value
    
    // 显示上传进度（如果需要）
    if (onProgress) {
      // 模拟进度（实际进度需要从 axios 获取）
      onProgress({ percent: 0 })
    }
    
    const res = await uploadFile(file, type)
    
    // 处理响应
    if (res && res.code === 200) {
      const uploadedFiles = res.data || []
      
      // 触发成功回调（el-upload 需要）
      if (onSuccess) {
        onSuccess(res, file)
      }
      
      // 也调用我们的处理函数
      handleUploadSuccess(res, file)
    } else {
      const error = new Error(res?.message || '上传失败')
      if (onError) {
        onError(error)
      }
      handleUploadError(error, file)
    }
  } catch (error) {
    console.error('文件上传失败:', error)
    if (onError) {
      onError(error)
    }
    handleUploadError(error, file)
    throw error // 重新抛出以便 el-upload 处理
  }
}

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}

// 格式化文件大小
const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  return new Date(dateTime).toLocaleString('zh-CN')
}

// 获取文件分类标签
const getCategoryLabel = (category) => {
  const labels = {
    'avatar': '头像',
    'logo': 'Logo',
    'product': '产品',
    'public': '公共',
    'private': '私有',
    'chat': '聊天',
    'square': '经验广场',
    'default': '默认'
  }
  return labels[category] || category || '未知'
}

// 获取文件分类标签类型
const getCategoryTagType = (category) => {
  const types = {
    'avatar': 'success',
    'logo': 'warning',
    'product': 'info',
    'public': '',
    'private': 'danger',
    'chat': 'info',
    'square': 'success',
    'default': 'info'
  }
  return types[category] || 'info'
}

// 判断是否为图片文件
const isImageFile = (contentType) => {
  return contentType && contentType.startsWith('image/')
}

// 判断是否为视频文件
const isVideoFile = (contentType) => {
  return contentType && contentType.startsWith('video/')
}

// 判断是否为PDF文件
const isPdfFile = (contentType) => {
  return contentType === 'application/pdf'
}

// 判断是否为文本文件
const isTextFile = (contentType) => {
  return contentType && (
    contentType.startsWith('text/') ||
    contentType === 'application/json' ||
    contentType === 'application/xml' ||
    contentType === 'application/javascript'
  )
}

// 获取文件列表
const fetchFileList = async () => {
  try {
    loading.value = true
    
    const params = {
      page: pagination.value.page,
      size: pagination.value.size
    }
    
    // 添加搜索条件
    if (searchForm.prefix) {
      params.prefix = searchForm.prefix
    }
    if (searchForm.keyword) {
      params.keyword = searchForm.keyword
    }
    // 数据库模式下，添加分类筛选
    if (dataSource.value === 'database' && searchForm.category) {
      params.category = searchForm.category
    }
    
    // 根据数据源选择不同的接口
    let res
    if (dataSource.value === 'database') {
      res = await adminAPI.getDatabaseFileList(params)
    } else {
      res = await adminAPI.getObsFileList(params)
    }
    
    if (res.code === 200) {
      const items = res.data?.items || res.data?.records || []
      
      // 处理数据格式，统一字段名
      tableData.value = items.map(item => {
        // 统一字段名：key/path -> path, fileName/fileName -> fileName
        const filePath = item.path || item.key || ''
        const fileName = item.fileName || filePath.split('/').pop() || ''
        
        return {
          id: item.id,
          fileName: fileName,
          path: filePath,
          key: filePath,
          fileSize: item.fileSize || 0,
          category: item.category || determineCategoryFromPath(filePath),
          url: item.url || '',
          // 兼容旧字段
          fileKey: filePath,
          contentType: item.contentType || getContentTypeFromFileName(fileName)
        }
      })
      
      pagination.value.total = res.data?.total || 0
    } else {
      handleApiError(new Error(res.message || '获取文件列表失败'))
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取文件列表失败' })
  } finally {
    loading.value = false
  }
}

// 根据文件路径判断分类
const determineCategoryFromPath = (path) => {
  if (!path) return 'default'
  if (path.startsWith('avatar/')) return 'avatar'
  if (path.startsWith('logo/')) return 'logo'
  if (path.startsWith('product/')) return 'product'
  if (path.startsWith('public/')) return 'public'
  if (path.startsWith('private/')) return 'private'
  if (path.startsWith('chat/')) return 'chat'
  if (path.startsWith('square/')) return 'square'
  return 'default'
}

// 根据文件名获取 Content-Type
const getContentTypeFromFileName = (fileName) => {
  if (!fileName) return 'application/octet-stream'
  const ext = fileName.split('.').pop()?.toLowerCase() || ''
  const typeMap = {
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'png': 'image/png',
    'gif': 'image/gif',
    'pdf': 'application/pdf',
    'txt': 'text/plain',
    'doc': 'application/msword',
    'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'xls': 'application/vnd.ms-excel',
    'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  }
  return typeMap[ext] || 'application/octet-stream'
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchFileList()
}

// 重置
const handleReset = () => {
  searchForm.category = ''
  searchForm.prefix = ''
  searchForm.keyword = ''
  handleSearch()
}

// 数据源切换
const handleDataSourceChange = () => {
  pagination.value.page = 1
  fetchFileList()
}

// 刷新
const handleRefresh = () => {
  fetchFileList()
}

// 选择变化
const handleSelectionChange = (selection) => {
  selectedFiles.value = selection
}

// 清除选择
const handleClearSelection = () => {
  selectedFiles.value = []
}

// 预览文件
const handlePreview = async (row) => {
  previewFile.value = row
  previewVisible.value = true
  
  const filePath = row.path || row.key || ''
  if (!filePath) {
    ElMessage.warning('文件路径为空，无法预览')
    return
  }
  
  try {
    // 如果有 URL，直接使用
    if (row.url) {
      previewUrl.value = row.url
    } else {
      // 使用 FileDownloadController 的预览URL接口
      const res = await getPreviewUrl(filePath)
      if (res.code === 200 && res.data?.previewUrl) {
        previewUrl.value = res.data.previewUrl
      } else {
        // 降级方案：使用预览接口路径
        previewUrl.value = previewFileUrl(filePath)
      }
    }
    
    // 如果是文本文件，加载内容
    const contentType = row.contentType || getContentTypeFromFileName(row.fileName || '')
    if (isTextFile(contentType)) {
      try {
        const response = await fetch(previewUrl.value)
        if (response.ok) {
          textPreviewContent.value = await response.text()
        } else {
          textPreviewContent.value = '无法加载文件内容'
        }
      } catch (error) {
        console.error('加载文本文件失败:', error)
        textPreviewContent.value = '加载文件内容失败'
      }
    }
  } catch (error) {
    console.error('获取预览URL失败:', error)
    // 降级方案：使用预览接口路径
    previewUrl.value = previewFileUrl(filePath)
  }
}

// 下载文件
const handleDownload = async (row) => {
  try {
    const filePath = row.path || row.key || ''
    const fileName = row.fileName || filePath.split('/').pop() || 'download'
    
    if (!filePath) {
      ElMessage.warning('文件路径为空，无法下载')
      return
    }
    
    // 如果有 URL，直接使用
    if (row.url) {
      const link = document.createElement('a')
      link.href = row.url
      link.download = fileName
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      showSuccess('开始下载')
    } else {
      // 使用 FileDownloadController 的下载URL接口
      const res = await getDownloadUrl(filePath, fileName)
      let downloadUrl = ''
      
      if (res.code === 200 && res.data?.downloadUrl) {
        downloadUrl = res.data.downloadUrl
      } else {
        // 降级方案：使用下载接口路径
        downloadUrl = downloadFileUrl(filePath, fileName)
      }
      
      // 创建下载链接
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = fileName
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      showSuccess('开始下载')
    }
  } catch (error) {
    console.error('下载文件失败:', error)
    ElMessage.error('下载文件失败')
  }
}

// 复制文件URL
const handleCopyUrl = async (row) => {
  try {
    const filePath = row.path || row.key || ''
    let url = ''
    
    // 如果有 URL，直接使用
    if (row.url) {
      url = row.url
    } else if (filePath) {
      // 使用 FileDownloadController 的预览URL接口获取文件URL
      const res = await getPreviewUrl(filePath)
      url = res.code === 200 && res.data?.previewUrl 
        ? res.data.previewUrl 
        : previewFileUrl(filePath)
    } else {
      ElMessage.warning('文件URL为空')
      return
    }
    
    await navigator.clipboard.writeText(url)
    showSuccess('文件URL已复制到剪贴板')
  } catch (error) {
    // 降级方案
    const filePath = row.path || row.key || ''
    const url = row.url || (filePath ? previewFileUrl(filePath) : '')
    
    if (!url) {
      ElMessage.error('无法获取文件URL')
      return
    }
    
    const textarea = document.createElement('textarea')
    textarea.value = url
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    try {
      document.execCommand('copy')
      showSuccess('文件URL已复制到剪贴板')
    } catch (err) {
      ElMessage.error('复制失败，请手动复制')
    }
    document.body.removeChild(textarea)
  }
}

// 点击路径前缀
const handlePathClick = (path) => {
  if (path) {
    const pathParts = path.split('/')
    if (pathParts.length > 1) {
      pathParts.pop()
      const prefix = pathParts.join('/') + '/'
      searchForm.prefix = prefix
      handleSearch()
    }
  }
}

// 删除文件
const handleDelete = (row) => {
  const filePath = row.path || row.key || ''
  const fileName = row.fileName || filePath.split('/').pop() || '文件'
  
  ElMessageBox.confirm(
    `确定要删除文件 "${fileName}" 吗？此操作不可恢复！`,
    '删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      // 优先使用 FileController 的删除接口（根据文件ID）
      if (row.id) {
        await deleteFile(row.id)
        showSuccess('删除成功')
      } else if (filePath) {
        // 如果没有文件ID，使用 OBS 文件删除接口（根据文件路径）
        await adminAPI.deleteObsFile(filePath)
        showSuccess('删除成功')
      } else {
        ElMessage.error('无法删除：缺少文件ID或路径')
        return
      }
      fetchFileList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

// 批量删除
const handleBatchDelete = () => {
  if (selectedFiles.value.length === 0) {
    ElMessage.warning('请选择要删除的文件')
    return
  }
  
  ElMessageBox.confirm(
    `确定要删除选中的 ${selectedFiles.value.length} 个文件吗？此操作不可恢复！`,
    '批量删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      batchLoading.value = true
      
      // 收集文件路径（优先使用 path，其次使用 key）
      const fileKeys = selectedFiles.value.map(file => file.path || file.key || file.fileKey).filter(Boolean)
      
      if (fileKeys.length === 0) {
        ElMessage.error('无法获取文件路径')
        return
      }
      
      await adminAPI.batchDeleteObsFiles(fileKeys)
      showSuccess(`成功删除 ${fileKeys.length} 个文件`)
      selectedFiles.value = []
      fetchFileList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量删除失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
}

// 分页
const handleSizeChange = (size) => {
  pagination.value.size = size
  pagination.value.page = 1
  fetchFileList()
}

const handlePageChange = (page) => {
  pagination.value.page = page
  fetchFileList()
}

// 上传前验证
const beforeUpload = (file) => {
  // 根据上传类型设置不同的文件大小限制
  let maxSize = 100 * 1024 * 1024 // 默认100MB
  if (uploadType.value === 'product') {
    maxSize = 500 * 1024 * 1024 // 产品图片最大500MB（不限格式）
  }
  
  if (file.size > maxSize) {
    const maxSizeMB = maxSize / (1024 * 1024)
    ElMessage.error(`文件大小不能超过 ${maxSizeMB}MB`)
    return false
  }
  // 注意：uploading 状态在 handleCustomUpload 中管理
  return true
}

// 上传进度
const handleUploadProgress = (event, file, fileList) => {
  // 可以在这里显示上传进度
}

// 上传成功
const handleUploadSuccess = (response, file) => {
  uploading.value = false
  
  // 安全检查：response 可能来自 el-upload 的回调，格式可能不同
  if (!response) {
    console.warn('上传成功但未收到响应')
    showSuccess('文件上传成功')
    setTimeout(() => {
      fetchFileList()
    }, 500)
    return
  }
  
  // 处理不同的响应格式
  // 1. 如果 response 是 axios 响应对象，需要取 data
  // 2. 如果 response 已经是处理后的数据对象，直接使用
  const res = response.data || response
  
  if (res && res.code === 200) {
    const typeLabel = getCategoryLabel(uploadType.value) || uploadType.value
    showSuccess(`文件上传成功（类型：${typeLabel}）`)
    // 延迟刷新，确保后端已处理完成
    setTimeout(() => {
      fetchFileList() // 刷新文件列表
    }, 500)
  } else {
    ElMessage.error(res?.message || response?.message || '上传失败')
  }
}

// 上传失败
const handleUploadError = (error) => {
  uploading.value = false
  ElMessage.error('文件上传失败: ' + (error.message || '未知错误'))
}

onMounted(() => {
  fetchFileList()
})
</script>

<style lang="scss" scoped>
.file-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
    
    .header-actions {
      display: flex;
      gap: 8px;
      align-items: center;
      
      .upload-section {
        display: flex;
        align-items: center;
        gap: 0;
      }
    }
  }

  .data-source-switch {
    margin-bottom: 20px;
    padding: 16px;
    background: #f5f7fa;
    border-radius: 4px;
    display: flex;
    align-items: center;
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

  .file-name-cell,
  .file-path-cell {
    display: flex;
    align-items: center;
    
    .file-path {
      flex: 1;
      cursor: pointer;
      color: #409eff;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  
  .preview-content {
    .preview-info {
      margin-bottom: 20px;
    }
    
    .preview-body {
      text-align: center;
      
      .text-preview {
        text-align: left;
        padding: 16px;
        background: #f5f7fa;
        border-radius: 4px;
        font-family: 'Courier New', monospace;
        font-size: 12px;
        line-height: 1.6;
        white-space: pre-wrap;
        word-wrap: break-word;
      }
      
      .preview-placeholder {
        padding: 40px;
        color: #909399;
        
        p {
          margin: 16px 0;
        }
        
        .preview-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
        }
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
}
</style>

