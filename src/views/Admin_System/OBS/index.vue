<template>
  <div class="obs-management">
    <el-tabs v-model="activeTab" @tab-change="handleTabChange">
      <!-- 文件管理 -->
      <el-tab-pane label="文件管理" name="files">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>文件管理</span>
              <div class="header-actions">
                <el-button type="danger" @click="handleBatchDelete" :disabled="selectedFiles.length === 0">
                  批量删除
                </el-button>
                <el-button type="primary" @click="handleRefresh">刷新</el-button>
              </div>
            </div>
          </template>
          
          <!-- 搜索表单 -->
          <el-form :inline="true" :model="searchForm" class="search-form">
            <el-form-item label="路径前缀">
              <el-input v-model="searchForm.prefix" placeholder="例如: images/" clearable />
            </el-form-item>
            <el-form-item label="关键词">
              <el-input v-model="searchForm.keyword" placeholder="文件名" clearable />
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
            <el-table-column prop="fileKey" label="文件路径" min-width="300" show-overflow-tooltip>
              <template #default="{ row }">
                <el-icon style="margin-right: 8px;"><Document /></el-icon>
                {{ row.fileKey }}
              </template>
            </el-table-column>
            <el-table-column prop="fileSize" label="文件大小" width="120">
              <template #default="{ row }">
                {{ formatFileSize(row.fileSize) }}
              </template>
            </el-table-column>
            <el-table-column prop="contentType" label="文件类型" width="120" />
            <el-table-column prop="lastModified" label="最后修改时间" width="180">
              <template #default="{ row }">
                {{ formatDateTime(row.lastModified) }}
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handlePreview(row)">预览</el-button>
                <el-button type="info" link @click="handleDownload(row)">下载</el-button>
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

      <!-- OBS配置 -->
      <el-tab-pane label="OBS配置" name="config">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>OBS配置</span>
              <el-button type="primary" @click="handleSaveConfig" :loading="saving">
                保存配置
              </el-button>
            </div>
          </template>
          
          <el-form :model="configForm" :rules="configRules" ref="configFormRef" label-width="150px" v-loading="configLoading">
            <el-form-item label="服务提供商" prop="provider">
              <el-select v-model="configForm.provider" placeholder="请选择" style="width: 100%">
                <el-option label="华为云OBS" value="HUAWEI_OBS" />
                <el-option label="阿里云OSS" value="ALIYUN_OSS" />
                <el-option label="腾讯云COS" value="TENCENT_COS" />
                <el-option label="AWS S3" value="AWS_S3" />
              </el-select>
            </el-form-item>
            <el-form-item label="访问密钥ID" prop="accessKeyId">
              <el-input v-model="configForm.accessKeyId" placeholder="请输入访问密钥ID" />
            </el-form-item>
            <el-form-item label="访问密钥Secret" prop="accessKeySecret">
              <el-input v-model="configForm.accessKeySecret" type="password" placeholder="请输入访问密钥Secret" show-password />
            </el-form-item>
            <el-form-item label="存储桶名称" prop="bucketName">
              <el-input v-model="configForm.bucketName" placeholder="请输入存储桶名称" />
            </el-form-item>
            <el-form-item label="区域" prop="region">
              <el-input v-model="configForm.region" placeholder="例如: cn-north-1" />
            </el-form-item>
            <el-form-item label="端点地址" prop="endpoint">
              <el-input v-model="configForm.endpoint" placeholder="例如: https://obs.cn-north-1.myhuaweicloud.com" />
            </el-form-item>
            <el-form-item label="CDN域名" prop="cdnDomain">
              <el-input v-model="configForm.cdnDomain" placeholder="CDN加速域名（可选）" />
            </el-form-item>
            <el-form-item label="是否启用">
              <el-switch v-model="configForm.enabled" />
            </el-form-item>
          </el-form>
        </el-card>
      </el-tab-pane>

      <!-- 存储统计 -->
      <el-tab-pane label="存储统计" name="stats">
        <el-card v-loading="statsLoading">
          <template #header>
            <div class="card-header">
              <span>存储统计</span>
              <el-button type="primary" size="small" @click="fetchStorageStats">刷新</el-button>
            </div>
          </template>
          
          <el-row :gutter="20">
            <el-col :span="6">
              <el-card shadow="hover">
                <el-statistic title="总存储空间" :value="storageStats.totalSpace || 0">
                  <template #suffix>
                    <span style="font-size: 14px;">GB</span>
                  </template>
                </el-statistic>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover">
                <el-statistic title="已使用空间" :value="storageStats.usedSpace || 0">
                  <template #suffix>
                    <span style="font-size: 14px;">GB</span>
                  </template>
                </el-statistic>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover">
                <el-statistic title="可用空间" :value="storageStats.availableSpace || 0">
                  <template #suffix>
                    <span style="font-size: 14px;">GB</span>
                  </template>
                </el-statistic>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover">
                <el-statistic title="文件总数" :value="storageStats.totalFiles || 0" />
              </el-card>
            </el-col>
          </el-row>

          <el-row :gutter="20" style="margin-top: 20px;">
            <el-col :span="12">
              <el-card shadow="hover">
                <template #header>
                  <span>存储使用率</span>
                </template>
                <el-progress 
                  :percentage="storageUsagePercentage" 
                  :color="getStorageColor(storageUsagePercentage)"
                  :stroke-width="20"
                />
                <div style="margin-top: 10px; color: #909399; font-size: 12px;">
                  已使用 {{ storageStats.usedSpace || 0 }} GB / 总计 {{ storageStats.totalSpace || 0 }} GB
                </div>
              </el-card>
            </el-col>
            <el-col :span="12">
              <el-card shadow="hover">
                <template #header>
                  <span>文件类型分布</span>
                </template>
                <el-descriptions :column="1" border>
                  <el-descriptions-item 
                    v-for="(count, type) in storageStats.fileTypeDistribution" 
                    :key="type"
                    :label="type || '未知'"
                  >
                    {{ count }} 个文件
                  </el-descriptions-item>
                  <el-descriptions-item v-if="!storageStats.fileTypeDistribution || Object.keys(storageStats.fileTypeDistribution).length === 0">
                    <span style="color: #909399;">暂无数据</span>
                  </el-descriptions-item>
                </el-descriptions>
              </el-card>
            </el-col>
          </el-row>
        </el-card>
      </el-tab-pane>
    </el-tabs>

    <!-- 文件预览对话框 -->
    <el-dialog v-model="previewVisible" title="文件预览" width="800px">
      <div v-if="previewFile" class="preview-content">
        <div class="preview-info">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="文件路径">{{ previewFile.fileKey }}</el-descriptions-item>
            <el-descriptions-item label="文件大小">{{ formatFileSize(previewFile.fileSize) }}</el-descriptions-item>
            <el-descriptions-item label="文件类型">{{ previewFile.contentType }}</el-descriptions-item>
            <el-descriptions-item label="最后修改">{{ formatDateTime(previewFile.lastModified) }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="preview-body">
          <el-image
            v-if="isImageFile(previewFile.contentType)"
            :src="getFileUrl(previewFile.fileKey)"
            fit="contain"
            style="max-width: 100%; max-height: 500px;"
          />
          <div v-else class="preview-placeholder">
            <el-icon :size="64"><Document /></el-icon>
            <p>该文件类型不支持预览</p>
            <el-button type="primary" @click="handleDownload(previewFile)">下载文件</el-button>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Document } from '@element-plus/icons-vue'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const activeTab = ref('files')

// 文件管理
const loading = ref(false)
const batchLoading = ref(false)
const tableData = ref([])
const selectedFiles = ref([])
const searchForm = reactive({
  prefix: '',
  keyword: ''
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

// OBS配置
const configLoading = ref(false)
const saving = ref(false)
const configFormRef = ref(null)
const configForm = reactive({
  provider: '',
  accessKeyId: '',
  accessKeySecret: '',
  bucketName: '',
  region: '',
  endpoint: '',
  cdnDomain: '',
  enabled: true
})

const configRules = {
  provider: [{ required: true, message: '请选择服务提供商', trigger: 'change' }],
  accessKeyId: [{ required: true, message: '请输入访问密钥ID', trigger: 'blur' }],
  accessKeySecret: [{ required: true, message: '请输入访问密钥Secret', trigger: 'blur' }],
  bucketName: [{ required: true, message: '请输入存储桶名称', trigger: 'blur' }],
  region: [{ required: true, message: '请输入区域', trigger: 'blur' }],
  endpoint: [{ required: true, message: '请输入端点地址', trigger: 'blur' }]
}

// 存储统计
const statsLoading = ref(false)
const storageStats = ref({})

// 文件预览
const previewVisible = ref(false)
const previewFile = ref(null)

// 计算存储使用率
const storageUsagePercentage = computed(() => {
  if (!storageStats.value.totalSpace || storageStats.value.totalSpace === 0) {
    return 0
  }
  return Math.round((storageStats.value.usedSpace / storageStats.value.totalSpace) * 100)
})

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

// 判断是否为图片文件
const isImageFile = (contentType) => {
  return contentType && contentType.startsWith('image/')
}

// 获取文件URL
const getFileUrl = (fileKey) => {
  // 这里应该根据实际配置生成文件访问URL
  // 暂时返回一个占位符
  return `/api/v1/files/${encodeURIComponent(fileKey)}`
}

// 获取存储颜色
const getStorageColor = (percentage) => {
  if (percentage < 50) {
    return '#67c23a'
  } else if (percentage < 80) {
    return '#e6a23c'
  } else {
    return '#f56c6c'
  }
}

// 标签页切换
const handleTabChange = (tab) => {
  if (tab === 'files') {
    fetchFileList()
  } else if (tab === 'config') {
    fetchObsConfig()
  } else if (tab === 'stats') {
    fetchStorageStats()
  }
}

// 获取文件列表
const fetchFileList = async () => {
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
    const res = await adminAPI.getObsFileList(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || res.data?.records || []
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

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchFileList()
}

// 重置
const handleReset = () => {
  searchForm.prefix = ''
  searchForm.keyword = ''
  handleSearch()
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
const handlePreview = (row) => {
  previewFile.value = row
  previewVisible.value = true
}

// 下载文件
const handleDownload = (row) => {
  const url = getFileUrl(row.fileKey)
  const link = document.createElement('a')
  link.href = url
  link.download = row.fileKey.split('/').pop()
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  showSuccess('开始下载')
}

// 删除文件
const handleDelete = (row) => {
  ElMessageBox.confirm(
    `确定要删除文件 "${row.fileKey}" 吗？此操作不可恢复！`,
    '删除确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      await adminAPI.deleteObsFile(row.fileKey)
      showSuccess('删除成功')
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
      const fileKeys = selectedFiles.value.map(file => file.fileKey)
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

// 获取OBS配置
const fetchObsConfig = async () => {
  try {
    configLoading.value = true
    const res = await adminAPI.getObsConfig()
    if (res.code === 200 && res.data) {
      Object.assign(configForm, {
        provider: res.data.provider || '',
        accessKeyId: res.data.accessKeyId || '',
        accessKeySecret: res.data.accessKeySecret || '',
        bucketName: res.data.bucketName || '',
        region: res.data.region || '',
        endpoint: res.data.endpoint || '',
        cdnDomain: res.data.cdnDomain || '',
        enabled: res.data.enabled !== undefined ? res.data.enabled : true
      })
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取配置失败' })
  } finally {
    configLoading.value = false
  }
}

// 保存配置
const handleSaveConfig = async () => {
  if (!configFormRef.value) return
  
  await configFormRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      saving.value = true
      await adminAPI.updateObsConfig(configForm)
      showSuccess('保存成功')
    } catch (error) {
      handleApiError(error, { defaultMessage: '保存失败' })
    } finally {
      saving.value = false
    }
  })
}

// 获取存储统计
const fetchStorageStats = async () => {
  try {
    statsLoading.value = true
    const res = await adminAPI.getObsStorageStats()
    if (res.code === 200 && res.data) {
      storageStats.value = res.data
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取存储统计失败' })
  } finally {
    statsLoading.value = false
  }
}

onMounted(() => {
  fetchFileList()
})
</script>

<style lang="scss" scoped>
.obs-management {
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
      
      .preview-placeholder {
        padding: 40px;
        color: #909399;
        
        p {
          margin: 16px 0;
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

