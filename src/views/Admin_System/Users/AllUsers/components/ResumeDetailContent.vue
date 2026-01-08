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
        <el-descriptions-item label="姓名">{{ resume.name || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="性别">
          {{ resume.gender === 'MALE' ? '男' : resume.gender === 'FEMALE' ? '女' : '未填写' }}
        </el-descriptions-item>
        <el-descriptions-item label="出生日期">{{ formatDate(resume.birthDate) }}</el-descriptions-item>
        <el-descriptions-item label="工作年限">{{ resume.workYears || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="期望职位">{{ resume.expectedPosition || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="期望薪资">
          <span v-if="resume.expectedSalaryMin && resume.expectedSalaryMax">
            {{ resume.expectedSalaryMin }} - {{ resume.expectedSalaryMax }} 元
          </span>
          <span v-else>未填写</span>
        </el-descriptions-item>
        <el-descriptions-item label="期望城市">{{ resume.expectedWorkCity || '未填写' }}</el-descriptions-item>
        <el-descriptions-item label="个人优势" :span="2" v-if="resume.personalAdvantage">
          <div class="content-text">{{ resume.personalAdvantage }}</div>
        </el-descriptions-item>
      </el-descriptions>
    </el-card>

    <!-- 教育经历 -->
    <el-card title="教育经历" style="margin-bottom: 20px;" v-if="resume.educationInfoVOs && resume.educationInfoVOs.length > 0">
      <div v-for="(edu, index) in resume.educationInfoVOs" :key="index" class="experience-item">
        <div class="experience-header">
          <h4>{{ edu.school || '未填写' }}</h4>
          <span class="experience-time">
            {{ formatDate(edu.startDate) }} - {{ formatDate(edu.endDate) || '至今' }}
          </span>
        </div>
        <div class="experience-content">
          <p><strong>专业：</strong>{{ edu.major || '未填写' }}</p>
          <p><strong>学历：</strong>{{ edu.education || '未填写' }}</p>
        </div>
      </div>
    </el-card>
    <el-card title="教育经历" style="margin-bottom: 20px;" v-else>
      <el-empty description="暂无教育经历" />
    </el-card>

    <!-- 工作经历 -->
    <el-card title="工作经历" style="margin-bottom: 20px;" v-if="resume.workExperienceVOs && resume.workExperienceVOs.length > 0">
      <div v-for="(work, index) in resume.workExperienceVOs" :key="index" class="experience-item">
        <div class="experience-header">
          <h4>{{ work.companyName || '未填写' }}</h4>
          <span class="experience-time">
            {{ formatDate(work.startDate) }} - {{ formatDate(work.endDate) || '至今' }}
          </span>
        </div>
        <div class="experience-content">
          <p><strong>职位：</strong>{{ work.position || '未填写' }}</p>
          <p v-if="work.jobDescription"><strong>工作内容：</strong></p>
          <div v-if="work.jobDescription" class="content-text">{{ work.jobDescription }}</div>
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
    <el-card title="隐私设置" v-if="resume.privacySettings">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="简历公开状态">
          <el-tag :type="resume.privacySettings.isPublic ? 'success' : 'info'">
            {{ resume.privacySettings.isPublic ? '公开' : '私密' }}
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
  padding: 16px 0;
  border-bottom: 1px solid #ebeef5;
}

.experience-item:last-child {
  border-bottom: none;
}

.experience-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.experience-header h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.experience-time {
  color: #909399;
  font-size: 14px;
}

.experience-content {
  color: #606266;
  line-height: 1.8;
}

.experience-content p {
  margin: 8px 0;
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

