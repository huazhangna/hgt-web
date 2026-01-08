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
    <el-card title="简历附件" style="margin-bottom: 20px;" v-if="resume.attachments && resume.attachments.length > 0">
      <div class="attachments-list">
        <el-button
          v-for="(attachment, index) in resume.attachments"
          :key="index"
          type="primary"
          link
          @click="handleDownloadAttachment(attachment)"
        >
          <el-icon><Document /></el-icon>
          {{ attachment.fileName || `附件 ${index + 1}` }}
        </el-button>
      </div>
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
import { ElMessage } from 'element-plus'
import { Phone, Message, Document } from '@element-plus/icons-vue'

const props = defineProps({
  resume: {
    type: Object,
    required: true
  }
})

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

// 下载附件
const handleDownloadAttachment = (attachment) => {
  if (attachment.fileUrl) {
    window.open(attachment.fileUrl, '_blank')
  } else {
    ElMessage.warning('附件链接不存在')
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
  flex-wrap: wrap;
  gap: 12px;
}
</style>

