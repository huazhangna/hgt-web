<template>
  <div class="admin-content-resumes">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>简历审核</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="姓名/手机号" clearable />
        </el-form-item>
        <el-form-item label="审核状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="待审核" value="PENDING" />
            <el-option label="已通过" value="APPROVED" />
            <el-option label="已拒绝" value="REJECTED" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 批量操作栏 -->
      <transition name="fade">
        <div v-if="selectedRows.length > 0" class="batch-actions">
          <span class="selected-count">已选择 <strong>{{ selectedRows.length }}</strong> 项</span>
          <el-button type="success" size="small" @click="handleBatchApprove" :loading="batchLoading">
            批量通过
          </el-button>
          <el-button type="danger" size="small" @click="handleBatchReject" :loading="batchLoading">
            批量拒绝
          </el-button>
          <el-button type="info" size="small" @click="handleClearSelection">取消选择</el-button>
        </div>
      </transition>

      <!-- 数据表格 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        @selection-change="handleSelectionChange"
        empty-text="暂无数据"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="userName" label="姓名" width="120" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="title" label="简历标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="status" label="审核状态" width="120">
          <template #default="{ row }">
            <el-tag :type="getStatusTag(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="auditTime" label="审核时间" width="180">
          <template #default="{ row }">
            {{ row.auditTime ? formatDate(row.auditTime, 'YYYY-MM-DD HH:mm') : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="auditorName" label="审核人" width="120">
          <template #default="{ row }">
            {{ row.auditorName || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="auditRemark" label="审核备注" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            {{ row.auditRemark || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createTime, 'YYYY-MM-DD HH:mm') }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button 
              type="success" 
              link 
              @click="handleAudit(row, 'APPROVED')"
            >
              {{ row.status === 'APPROVED' ? '重新通过' : '通过' }}
            </el-button>
            <el-button 
              type="danger" 
              link 
              @click="handleAudit(row, 'REJECTED')"
            >
              {{ row.status === 'REJECTED' ? '重新拒绝' : '拒绝' }}
            </el-button>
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

    <!-- 审核对话框 -->
    <el-dialog
      v-model="auditDialogVisible"
      :title="getAuditDialogTitle()"
      width="500px"
    >
      <el-form :model="auditForm" label-width="80px">
        <el-form-item label="当前状态" v-if="auditForm.currentStatus">
          <el-tag :type="getStatusTag(auditForm.currentStatus)">
            {{ getStatusText(auditForm.currentStatus) }}
          </el-tag>
        </el-form-item>
        <el-form-item label="审核结果">
          <el-tag :type="auditForm.status === 'APPROVED' ? 'success' : 'danger'">
            {{ auditForm.status === 'APPROVED' ? '通过' : '拒绝' }}
          </el-tag>
        </el-form-item>
        <el-form-item label="审核备注">
          <el-input
            v-model="auditForm.remark"
            type="textarea"
            :rows="4"
            :placeholder="auditForm.currentStatus ? '请输入审核备注（可选，将覆盖之前的审核备注）' : '请输入审核备注（可选）'"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="auditDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmAudit">
          {{ auditForm.currentStatus ? '确认修改' : '确定' }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 查看详情对话框 -->
    <el-dialog v-model="viewDialogVisible" title="简历详情" width="900px">
      <div v-loading="resumeDetailLoading">
        <el-descriptions v-if="currentRow" :column="2" border>
          <el-descriptions-item label="简历ID">{{ currentRow.id }}</el-descriptions-item>
          <el-descriptions-item label="用户ID">{{ currentRow.userId }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ currentRow.userName || currentRow.name }}</el-descriptions-item>
          <el-descriptions-item label="性别">{{ currentRow.sex || '未填写' }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ currentRow.phone || '未填写' }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ currentRow.email || '未填写' }}</el-descriptions-item>
          <el-descriptions-item label="简历标题">{{ currentRow.title }}</el-descriptions-item>
          <el-descriptions-item label="最高学历">{{ currentRow.highestEducation || '未填写' }}</el-descriptions-item>
          <el-descriptions-item label="审核状态">
            <el-tag :type="getStatusTag(currentRow.status)">
              {{ getStatusText(currentRow.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ formatDate(currentRow.createTime) }}</el-descriptions-item>
          <el-descriptions-item label="个人优势" :span="2" v-if="currentRow.personalAdvantage">
            <div class="content-preview">{{ currentRow.personalAdvantage }}</div>
          </el-descriptions-item>
          <el-descriptions-item label="简历内容" :span="2" v-if="currentRow.content">
            <div class="content-preview">{{ currentRow.content }}</div>
          </el-descriptions-item>
          <el-descriptions-item label="专业技能" :span="2" v-if="currentRow.ability">
            <div class="content-preview">{{ currentRow.ability }}</div>
          </el-descriptions-item>
          <el-descriptions-item label="工作经历" :span="2" v-if="currentRow.workExperience">
            <div class="content-preview">{{ currentRow.workExperience }}</div>
          </el-descriptions-item>
          <el-descriptions-item label="教育经历" :span="2" v-if="currentRow.education">
            <div class="content-preview">{{ currentRow.education }}</div>
          </el-descriptions-item>
          <el-descriptions-item label="审核时间" v-if="currentRow.auditTime">
            {{ formatDate(currentRow.auditTime) }}
          </el-descriptions-item>
          <el-descriptions-item label="审核人" v-if="currentRow.auditorName">
            {{ currentRow.auditorName }}
          </el-descriptions-item>
          <el-descriptions-item label="审核备注" :span="2" v-if="currentRow.auditRemark">
            <div class="content-preview">{{ currentRow.auditRemark }}</div>
          </el-descriptions-item>
        </el-descriptions>
        
        <!-- 附件简历列表 -->
        <el-card title="简历附件" style="margin-top: 20px;" v-if="resumeAttachments && resumeAttachments.length > 0">
          <div class="attachments-list">
            <div 
              v-for="(attachment, index) in resumeAttachments"
              :key="attachment.id || index"
              class="attachment-item"
            >
              <div class="attachment-info">
                <el-icon class="attachment-icon" :class="getFileTypeClass(attachment.fileExtension)">
                  <Document v-if="!isImage(attachment.fileExtension)" />
                  <Picture v-else />
                </el-icon>
                <div class="attachment-details">
                  <div class="attachment-name">{{ attachment.fileName || `附件 ${index + 1}` }}</div>
                  <div class="attachment-meta">
                    <span class="file-size">{{ formatFileSize(attachment.fileSize) }}</span>
                    <span class="file-type">{{ attachment.fileExtension?.toUpperCase() || '未知' }}</span>
                    <span class="upload-time" v-if="attachment.uploadTime">
                      {{ formatDateTime(attachment.uploadTime) }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="attachment-actions">
                <el-button 
                  type="primary" 
                  size="small" 
                  @click="handleDownloadAttachment(attachment, currentRow.userId)"
                  :loading="downloadingAttachments.includes(attachment.id)"
                >
                  <el-icon><Download /></el-icon>
                  下载
                </el-button>
                <el-button 
                  v-if="canPreview(attachment.fileExtension)"
                  type="info" 
                  size="small" 
                  @click="handlePreviewAttachment(attachment, currentRow.userId)"
                >
                  <el-icon><View /></el-icon>
                  预览
                </el-button>
              </div>
            </div>
          </div>
        </el-card>
        <el-card title="简历附件" style="margin-top: 20px;" v-else-if="!resumeDetailLoading">
          <el-empty description="该简历暂无附件" :image-size="80" />
        </el-card>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'
import { formatDate } from '@/utils/export'
import { Document, Download, View, Picture } from '@element-plus/icons-vue'

const loading = ref(false)
const batchLoading = ref(false)
const tableData = ref([])
const selectedRows = ref([])
const searchForm = reactive({
  keyword: '',
  status: ''
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const auditDialogVisible = ref(false)
const viewDialogVisible = ref(false)
const resumeDetailLoading = ref(false)
const resumeAttachments = ref([])
const downloadingAttachments = ref([])
const auditForm = reactive({
  resumeId: null,
  status: '',
  remark: '',
  currentStatus: '' // 当前审核状态
})
const currentRow = ref(null)

// 监听查看对话框打开，加载附件列表
watch(viewDialogVisible, async (visible) => {
  if (visible && currentRow.value && currentRow.value.userId) {
    await loadResumeAttachments(currentRow.value.userId)
  } else if (!visible) {
    resumeAttachments.value = []
  }
})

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
    const res = await adminAPI.getResumeAuditList(params)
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
  searchForm.status = ''
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchList()
}

// 选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 清除选择
const handleClearSelection = () => {
  selectedRows.value = []
}

// 查看详情
const handleView = async (row) => {
  currentRow.value = row
  viewDialogVisible.value = true
  // 加载附件列表
  if (row.userId) {
    await loadResumeAttachments(row.userId)
  }
}

// 加载简历附件列表
const loadResumeAttachments = async (userId) => {
  try {
    resumeDetailLoading.value = true
    const res = await adminAPI.getUserResumeAttachments(userId)
    if (res.code === 200 && res.data) {
      resumeAttachments.value = res.data || []
    } else {
      resumeAttachments.value = []
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取附件列表失败' })
    resumeAttachments.value = []
  } finally {
    resumeDetailLoading.value = false
  }
}

// 格式化文件大小
const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  const date = new Date(dateTime)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// 获取文件类型样式类
const getFileTypeClass = (extension) => {
  const ext = extension?.toLowerCase() || ''
  if (['pdf'].includes(ext)) return 'file-pdf'
  if (['doc', 'docx'].includes(ext)) return 'file-word'
  if (['xls', 'xlsx'].includes(ext)) return 'file-excel'
  if (['jpg', 'jpeg', 'png', 'gif', 'bmp'].includes(ext)) return 'file-image'
  return 'file-other'
}

// 判断是否为图片
const isImage = (extension) => {
  const ext = extension?.toLowerCase() || ''
  return ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(ext)
}

// 判断是否可以预览
const canPreview = (extension) => {
  const ext = extension?.toLowerCase() || ''
  return ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(ext)
}

// 下载附件
const handleDownloadAttachment = async (attachment, userId) => {
  try {
    if (!userId) {
      ElMessage.error('用户ID不存在，无法下载附件')
      return
    }
    
    if (!attachment.id) {
      ElMessage.error('附件ID不存在')
      return
    }
    
    downloadingAttachments.value.push(attachment.id)
    
    try {
      // 使用API下载文件流（会自动携带token）
      const res = await adminAPI.downloadResumeAttachment(userId, attachment.id)
      
      // 检查响应类型
      if (res.data instanceof Blob) {
        // 如果是Blob，创建blob URL下载
        const url = window.URL.createObjectURL(res.data)
        const link = document.createElement('a')
        link.href = url
        link.download = attachment.fileName || `附件_${attachment.id}`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
        ElMessage.success('下载成功')
      } else {
        // 如果不是Blob，可能是重定向响应，直接使用URL下载（需要携带token）
        // 注意：直接使用URL下载时，浏览器不会自动携带Authorization header
        // 所以这里应该使用API方式，或者使用iframe方式
        ElMessage.warning('下载响应格式异常，请重试')
      }
    } catch (downloadError) {
      // 如果API下载失败，显示错误信息
      console.error('下载附件失败:', downloadError)
      if (downloadError.response?.status === 404) {
        ElMessage.error('附件不存在或已被删除')
      } else if (downloadError.response?.status === 401) {
        ElMessage.error('未授权，请重新登录')
      } else if (downloadError.response?.status === 403) {
        ElMessage.error('没有权限下载该附件')
      } else {
        ElMessage.error('下载失败：' + (downloadError.message || '未知错误'))
      }
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '下载附件失败' })
  } finally {
    // 延迟移除loading状态
    setTimeout(() => {
      const index = downloadingAttachments.value.indexOf(attachment.id)
      if (index > -1) {
        downloadingAttachments.value.splice(index, 1)
      }
    }, 1000)
  }
}

// 预览附件
const handlePreviewAttachment = async (attachment, userId) => {
  try {
    if (!userId) {
      ElMessage.error('用户ID不存在，无法预览附件')
      return
    }
    
    if (!attachment.id) {
      ElMessage.error('附件ID不存在')
      return
    }
    
    const ext = attachment.fileExtension?.toLowerCase() || ''
    
    if (['pdf'].includes(ext) || isImage(ext)) {
      // PDF和图片文件，使用API获取文件流后预览
      try {
        const res = await adminAPI.downloadResumeAttachment(userId, attachment.id)
        
        if (res.data instanceof Blob) {
          // 创建blob URL
          const url = window.URL.createObjectURL(res.data)
          
          // 在新窗口打开预览
          const previewWindow = window.open(url, '_blank')
          
          // 如果新窗口被阻止，使用当前窗口打开
          if (!previewWindow) {
            window.location.href = url
          }
          
          // 延迟释放URL
          setTimeout(() => {
            window.URL.revokeObjectURL(url)
          }, 60000) // 60秒后释放
        } else {
          ElMessage.warning('预览响应格式异常，请重试')
        }
      } catch (previewError) {
        console.error('预览附件失败:', previewError)
        if (previewError.response?.status === 404) {
          ElMessage.error('附件不存在或已被删除')
        } else if (previewError.response?.status === 401) {
          ElMessage.error('未授权，请重新登录')
        } else if (previewError.response?.status === 403) {
          ElMessage.error('没有权限预览该附件')
        } else {
          ElMessage.error('预览失败：' + (previewError.message || '未知错误'))
        }
      }
    } else {
      ElMessage.info('该文件类型不支持预览，请下载后查看')
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '预览附件失败' })
  }
}

// 审核
const handleAudit = (row, status) => {
  auditForm.resumeId = row.id
  auditForm.status = status
  auditForm.currentStatus = row.status // 记录当前状态
  auditForm.remark = row.auditRemark || '' // 如果有之前的审核备注，显示出来
  auditDialogVisible.value = true
}

// 获取审核对话框标题
const getAuditDialogTitle = () => {
  if (auditForm.currentStatus && auditForm.currentStatus !== 'PENDING') {
    return auditForm.status === 'APPROVED' ? '重新审核通过' : '重新审核拒绝'
  }
  return auditForm.status === 'APPROVED' ? '审核通过' : '审核拒绝'
}

// 确认审核
const handleConfirmAudit = async () => {
  try {
    await adminAPI.auditResume(auditForm.resumeId, {
      auditResult: auditForm.status,
      remark: auditForm.remark
    })
    showSuccess('审核成功')
    auditDialogVisible.value = false
    fetchList()
  } catch (error) {
    handleApiError(error, { defaultMessage: '审核失败' })
  }
}

// 批量通过
const handleBatchApprove = async () => {
  const pendingItems = selectedRows.value.filter(row => row.status === 'PENDING')
  if (pendingItems.length === 0) {
    ElMessage.warning('请选择待审核的简历')
    return
  }
  
  ElMessageBox.confirm(
    `确定要批量通过 ${pendingItems.length} 份简历吗？`,
    '批量审核确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      batchLoading.value = true
      const promises = pendingItems.map(item => 
        adminAPI.auditResume(item.id, { auditResult: 'APPROVED', remark: '批量审核通过' })
      )
      await Promise.all(promises)
      showSuccess(`成功通过 ${pendingItems.length} 份简历`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量审核失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
}

// 批量拒绝
const handleBatchReject = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要审核的简历')
    return
  }
  
  ElMessageBox.prompt(
    `确定要批量拒绝 ${selectedRows.value.length} 份简历吗？请输入拒绝原因：`,
    '批量审核确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      inputType: 'textarea',
      inputPlaceholder: '请输入拒绝原因'
    }
  ).then(async ({ value }) => {
    try {
      batchLoading.value = true
      const promises = selectedRows.value.map(item => 
        adminAPI.auditResume(item.id, { auditResult: 'REJECTED', remark: value || '批量审核拒绝' })
      )
      await Promise.all(promises)
      showSuccess(`成功拒绝 ${selectedRows.value.length} 份简历`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量审核失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
}

// 状态标签
const getStatusTag = (status) => {
  const map = {
    'PENDING': 'warning',
    'APPROVED': 'success',
    'REJECTED': 'danger'
  }
  return map[status] || 'info'
}

// 状态文本
const getStatusText = (status) => {
  const map = {
    'PENDING': '待审核',
    'APPROVED': '已通过',
    'REJECTED': '已拒绝'
  }
  return map[status] || '未知'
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
.admin-content-resumes {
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
  
  .content-preview {
    padding: 10px;
    background-color: #f5f7fa;
    border-radius: 4px;
    white-space: pre-wrap;
    line-height: 1.6;
    max-height: 300px;
    overflow-y: auto;
  }
  
  .attachments-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .attachment-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    border: 1px solid #ebeef5;
    border-radius: 8px;
    background: #fafafa;
    transition: all 0.3s;
  }

  .attachment-item:hover {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    border-color: #409eff;
    background: #fff;
  }

  .attachment-info {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
  }

  .attachment-icon {
    font-size: 32px;
    color: #409eff;
  }

  .attachment-icon.file-pdf {
    color: #f56c6c;
  }

  .attachment-icon.file-word {
    color: #409eff;
  }

  .attachment-icon.file-excel {
    color: #67c23a;
  }

  .attachment-icon.file-image {
    color: #e6a23c;
  }

  .attachment-details {
    flex: 1;
    min-width: 0;
  }

  .attachment-name {
    font-size: 14px;
    font-weight: 500;
    color: #303133;
    margin-bottom: 6px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .attachment-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 12px;
    color: #909399;
  }

  .file-size,
  .file-type,
  .upload-time {
    display: inline-block;
  }

  .attachment-actions {
    display: flex;
    gap: 8px;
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

