<template>
  <div class="resume-detail-content">
    <!-- 用户基本信息卡片 -->
    <el-card class="user-info-card" style="margin-bottom: 20px;">
      <div class="user-header">
        <el-avatar :src="resume.avatar" :size="64" />
        <div class="user-info">
          <h3>{{ resume.name || resume.nickname || '未填写' }}</h3>
          <div class="user-meta">
            <span v-if="resume.phone">
              <el-icon><Phone /></el-icon>
              {{ resume.phone }}
            </span>
            <span v-if="resume.email" style="margin-left: 16px;">
              <el-icon><Message /></el-icon>
              {{ resume.email }}
            </span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 基本信息 -->
    <el-card title="基本信息" style="margin-bottom: 20px;">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="姓名">{{ resume.name || resume.resumeName || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="性别">
          {{ resume.gender === 'MALE' ? '男' : resume.gender === 'FEMALE' ? '女' : '未填写' }}
        </el-descriptions-item>
        <el-descriptions-item label="出生日期">{{ formatDate(resume.birthDate) }}</el-descriptions-item>
        <el-descriptions-item label="最高学历">{{ resume.highestEducation || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="期望职位">{{ resume.expectedPosition || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="期望薪资">
          <span v-if="resume.expectedSalaryMin && resume.expectedSalaryMax">
            {{ formatSalary(resume.expectedSalaryMin) }} - {{ formatSalary(resume.expectedSalaryMax) }} K
          </span>
          <span v-else>未填写</span>
        </el-descriptions-item>
        <el-descriptions-item label="工作类型">
          {{ formatWorkType(resume.workType) }}
        </el-descriptions-item>
        <el-descriptions-item label="求职状态">
          {{ formatJobStatus(resume.jobStatusOptions) }}
        </el-descriptions-item>
        <el-descriptions-item label="简历类型">
          {{ resume.resumeType === 'QUICK' ? '快速简历' : resume.resumeType === 'STANDARD' ? '标准简历' : resume.resumeType || '未填写' }}
        </el-descriptions-item>
        <el-descriptions-item label="简历状态">
          <el-tag :type="resume.status === 'PUBLISHED' ? 'success' : 'info'" size="small">
            {{ resume.status === 'PUBLISHED' ? '已发布' : resume.status === 'DRAFT' ? '草稿' : resume.status || '未填写' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="期望城市">{{ resume.expectedWorkCity || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="个人优势" :span="2" v-if="resume.personalAdvantage">
          <div class="content-text">{{ resume.personalAdvantage }}</div>
        </el-descriptions-item>
      </el-descriptions>
    </el-card>

    <!-- 教育经历 -->
    <el-card title="教育经历" style="margin-bottom: 20px;" v-if="resume.educationInfoVOs && resume.educationInfoVOs.length > 0">
      <div v-for="(edu, index) in resume.educationInfoVOs" :key="edu.id || index" class="experience-item">
        <div class="experience-header">
          <h4>{{ edu.university || '未填写' }}</h4>
          <span class="experience-time">
            <span v-if="edu.enrollmentDate && edu.graduationDate">
              {{ formatDate(edu.enrollmentDate) }} - {{ formatDate(edu.graduationDate) }}
            </span>
            <span v-else-if="edu.duration">
              {{ edu.duration }}
            </span>
            <span v-else>时间未填写</span>
          </span>
        </div>
        <div class="experience-content">
          <p><strong>专业：</strong>{{ edu.major || '未填写' }}</p>
          <p><strong>学历：</strong>{{ edu.educationLevel || '未填写' }}</p>
          <p v-if="edu.campusExperience"><strong>在校经历：</strong></p>
          <div v-if="edu.campusExperience" class="content-text">{{ edu.campusExperience }}</div>
        </div>
      </div>
    </el-card>
    <el-card title="教育经历" style="margin-bottom: 20px;" v-else>
      <el-empty description="暂无教育经历" />
    </el-card>

    <!-- 工作经历 -->
    <el-card title="工作经历" style="margin-bottom: 20px;" v-if="resume.workExperienceVOs && resume.workExperienceVOs.length > 0">
      <div v-for="(work, index) in resume.workExperienceVOs" :key="work.id || index" class="experience-item">
        <div class="experience-header">
          <h4>{{ work.company || '未填写' }}</h4>
          <span class="experience-time">
            <span v-if="work.startDate">
              {{ formatDate(work.startDate) }} - 
              <span v-if="work.isCurrent">至今</span>
              <span v-else>{{ formatDate(work.endDate) || '未填写' }}</span>
            </span>
            <span v-else>时间未填写</span>
          </span>
        </div>
        <div class="experience-content">
          <p><strong>职位：</strong>{{ work.position || '未填写' }}</p>
          <p v-if="work.description"><strong>工作描述：</strong></p>
          <div v-if="work.description" class="content-text">{{ work.description }}</div>
        </div>
      </div>
    </el-card>
    <el-card title="工作经历" style="margin-bottom: 20px;" v-else>
      <el-empty description="暂无工作经历" />
    </el-card>

    <!-- 项目经历 -->
    <el-card title="项目经历" style="margin-bottom: 20px;" v-if="resume.projectExperienceVOs && resume.projectExperienceVOs.length > 0">
      <div v-for="(project, index) in resume.projectExperienceVOs" :key="index" class="experience-item">
        <div class="experience-header">
          <h4>{{ project.projectName || '未填写' }}</h4>
          <span class="experience-time">
            {{ formatDate(project.startDate) }} - {{ formatDate(project.endDate) || '至今' }}
          </span>
        </div>
        <div class="experience-content">
          <p><strong>角色：</strong>{{ project.role || '未填写' }}</p>
          <p v-if="project.projectDescription"><strong>项目描述：</strong></p>
          <div v-if="project.projectDescription" class="content-text">{{ project.projectDescription }}</div>
        </div>
      </div>
    </el-card>
    <el-card title="项目经历" style="margin-bottom: 20px;" v-else>
      <el-empty description="暂无项目经历" />
    </el-card>

    <!-- 附件列表 -->
    <el-card title="简历附件" style="margin-bottom: 20px;">
      <div v-if="resume.attachments && resume.attachments.length > 0" class="attachments-list">
        <div 
          v-for="(attachment, index) in resume.attachments"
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
              @click="handleDownloadAttachment(attachment)"
              :loading="downloadingAttachments.includes(attachment.id)"
            >
              <el-icon><Download /></el-icon>
              下载
            </el-button>
            <el-button 
              v-if="canPreview(attachment.fileExtension)"
              type="info" 
              size="small" 
              @click="handlePreviewAttachment(attachment)"
            >
              <el-icon><View /></el-icon>
              预览
            </el-button>
          </div>
        </div>
      </div>
      <el-empty v-else description="该用户暂无附件简历" :image-size="100" />
    </el-card>

    <!-- 隐私设置 -->
    <el-card title="隐私设置" v-if="resume.isPublic !== undefined">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="简历公开状态">
          <el-tag :type="resume.isPublic === 1 ? 'success' : 'info'">
            {{ resume.isPublic === 1 ? '公开' : '私密' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="屏蔽公司" v-if="resume.blockedCompanyNames && resume.blockedCompanyNames.length > 0">
          <el-tag 
            v-for="(company, index) in resume.blockedCompanyNames" 
            :key="index" 
            type="info" 
            size="small"
            style="margin-right: 8px;"
          >
            {{ company }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Phone, Message, Document, Download, View, Picture } from '@element-plus/icons-vue'
import { adminAPI } from '@/apis/admin'
import { handleApiError } from '@/utils/errorHandler'

const props = defineProps({
  resume: {
    type: Object,
    required: true
  },
  userId: {
    type: Number,
    default: null
  }
})

const downloadingAttachments = ref([])

// 格式化日期
const formatDate = (date) => {
  if (!date) return '-'
  if (typeof date === 'string') {
    return date.split('T')[0]
  }
  return date
}

// 格式化薪资（万元）
const formatSalary = (salary) => {
  if (!salary) return '-'
  // 如果小于1万，显示原值；否则显示万元
  if (salary >= 10000) {
    return (salary / 10000).toFixed(1) + '万'
  }
  return salary.toString()
}

// 格式化工作类型
const formatWorkType = (workType) => {
  if (!workType) return '未填写'
  const typeMap = {
    'FULL_TIME': '全职',
    'PART_TIME': '兼职',
    'INTERNSHIP': '实习',
    'CONTRACT': '合同'
  }
  return typeMap[workType] || workType
}

// 格式化求职状态
const formatJobStatus = (jobStatus) => {
  if (!jobStatus) return '未填写'
  const statusMap = {
    'looking': '正在求职',
    'not_looking': '暂不求职',
    'open_to_opportunities': '观望机会'
  }
  return statusMap[jobStatus] || jobStatus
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
const handleDownloadAttachment = async (attachment) => {
  try {
    // 如果没有userId，尝试从resume中获取
    const userId = props.userId || props.resume.userId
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
        // 如果不是Blob，可能是重定向响应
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
const handlePreviewAttachment = async (attachment) => {
  try {
    const userId = props.userId || props.resume.userId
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
</script>

<style scoped>
.resume-detail-content {
  padding: 0;
}

.user-info-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.user-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info h3 {
  margin: 0 0 8px 0;
  color: white;
  font-size: 20px;
}

.user-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}

.experience-item {
  padding: 20px;
  margin-bottom: 16px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  background: #fafafa;
  transition: all 0.3s;
}

.experience-item:hover {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  border-color: #409eff;
}

.experience-item:last-child {
  margin-bottom: 0;
}

.experience-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.experience-header h4 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.experience-time {
  color: #909399;
  font-size: 14px;
}

.experience-content {
  color: #606266;
  line-height: 1.8;
  margin-top: 12px;
}

.experience-content p {
  margin: 10px 0;
  font-size: 14px;
}

.experience-content strong {
  color: #303133;
  font-weight: 600;
  margin-right: 8px;
}

.content-text {
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.8;
  color: #606266;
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
</style>

