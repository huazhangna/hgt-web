<template>
  <div class="admin-consultant-applications">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>求职申请管理</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input 
            v-model="searchForm.keyword" 
            placeholder="求职者姓名/职位名称/公司名称" 
            clearable 
            style="width: 250px"
          />
        </el-form-item>
        <el-form-item label="申请状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable style="width: 150px">
            <el-option label="全部" value="" />
            <el-option label="待处理" value="PENDING" />
            <el-option label="已申请" value="APPLIED" />
            <el-option label="正在沟通" value="COMMUNICATING" />
            <el-option label="感兴趣" value="INTERESTED" />
            <el-option label="面试中" value="INTERVIEWING" />
            <el-option label="已发offer" value="OFFER" />
            <el-option label="已拒绝" value="REJECTED" />
            <el-option label="已撤回" value="WITHDRAWN" />
          </el-select>
        </el-form-item>
        <el-form-item label="求职者ID">
          <el-input 
            v-model.number="searchForm.userId" 
            placeholder="求职者ID" 
            clearable 
            style="width: 150px"
          />
        </el-form-item>
        <el-form-item label="职位ID">
          <el-input 
            v-model.number="searchForm.positionId" 
            placeholder="职位ID" 
            clearable 
            style="width: 150px"
          />
        </el-form-item>
        <el-form-item label="公司ID">
          <el-input 
            v-model.number="searchForm.companyId" 
            placeholder="公司ID" 
            clearable 
            style="width: 150px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 数据表格 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        empty-text="暂无数据"
      >
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="id" label="申请ID" width="100" />
        <el-table-column label="求职者" width="150">
          <template #default="{ row }">
            <div class="user-info">
              <el-avatar :size="32" :src="row.userAvatar">
                {{ row.userName?.charAt(0) || 'U' }}
              </el-avatar>
              <span class="user-name">{{ row.userName || '未知' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="positionTitle" label="职位名称" min-width="150" show-overflow-tooltip />
        <el-table-column prop="companyName" label="公司名称" width="150" show-overflow-tooltip />
        <el-table-column prop="workLocation" label="工作地点" width="120" />
        <el-table-column prop="salaryRange" label="薪资" width="120" />
        <el-table-column prop="status" label="申请状态" width="120">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)">
              {{ row.statusText || row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="applyTime" label="申请时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.applyTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看详情</el-button>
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

    <!-- 详情对话框 -->
    <el-dialog 
      v-model="detailDialogVisible" 
      title="申请详情" 
      width="1200px"
      :close-on-click-modal="false"
      class="application-detail-dialog"
    >
      <div v-if="currentDetail" class="detail-content">
        <!-- 申请基本信息 -->
        <el-card class="info-card" shadow="never">
          <template #header>
            <div class="card-header-title">申请基本信息</div>
          </template>
          <el-descriptions :column="4" border>
            <el-descriptions-item label="申请ID">{{ currentDetail.id }}</el-descriptions-item>
            <el-descriptions-item label="申请状态">
              <el-tag :type="getStatusTagType(currentDetail.status)">
                {{ currentDetail.statusText || currentDetail.status }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="申请时间">{{ formatDate(currentDetail.applyTime) }}</el-descriptions-item>
            <el-descriptions-item label="更新时间">{{ formatDate(currentDetail.updateTime) }}</el-descriptions-item>
          </el-descriptions>
        </el-card>

        <!-- 标签页 -->
        <el-tabs v-model="activeTab" class="detail-tabs">
          <!-- 求职者信息 -->
          <el-tab-pane label="求职者信息" name="user">
            <el-card shadow="never">
              <el-descriptions v-if="currentDetail.userInfo" :column="2" border>
                <el-descriptions-item label="用户ID">{{ currentDetail.userInfo.userId }}</el-descriptions-item>
                <el-descriptions-item label="姓名">{{ currentDetail.userInfo.userName }}</el-descriptions-item>
                <el-descriptions-item label="手机号">{{ currentDetail.userInfo.userPhone }}</el-descriptions-item>
                <el-descriptions-item label="邮箱">{{ currentDetail.userInfo.userEmail }}</el-descriptions-item>
              </el-descriptions>
            </el-card>
          </el-tab-pane>

          <!-- 简历详情 -->
          <el-tab-pane label="简历详情" name="resume">
            <div v-if="currentDetail.resumeInfo">
              <!-- 简历基本信息 -->
              <el-card shadow="never" class="resume-section">
                <template #header>
                  <div class="section-title">基本信息</div>
                </template>
                <el-descriptions :column="3" border>
                  <el-descriptions-item label="姓名">{{ currentDetail.resumeInfo.name || '未填写' }}</el-descriptions-item>
                  <el-descriptions-item label="性别">{{ formatGender(currentDetail.resumeInfo.gender) }}</el-descriptions-item>
                  <el-descriptions-item label="出生日期">{{ formatDateOnly(currentDetail.resumeInfo.birthDate) || '未填写' }}</el-descriptions-item>
                  <el-descriptions-item label="手机号">{{ currentDetail.resumeInfo.phone || '未填写' }}</el-descriptions-item>
                  <el-descriptions-item label="邮箱">{{ currentDetail.resumeInfo.email || '未填写' }}</el-descriptions-item>
                  <el-descriptions-item label="微信号">{{ currentDetail.resumeInfo.wechat || '未填写' }}</el-descriptions-item>
                  <el-descriptions-item label="工作年限">{{ currentDetail.resumeInfo.workYears || '未填写' }}</el-descriptions-item>
                  <el-descriptions-item label="最高学历">{{ currentDetail.resumeInfo.highestEducation || '未填写' }}</el-descriptions-item>
                  <el-descriptions-item label="工作类型">{{ formatWorkType(currentDetail.resumeInfo.workType) }}</el-descriptions-item>
                  <el-descriptions-item label="期望职位" :span="2">{{ currentDetail.resumeInfo.expectedPosition || '未填写' }}</el-descriptions-item>
                  <el-descriptions-item label="期望工作城市">{{ currentDetail.resumeInfo.expectedWorkCity || '未填写' }}</el-descriptions-item>
                  <el-descriptions-item label="期望薪资" :span="2">
                    {{ formatSalaryRange(currentDetail.resumeInfo.expectedSalaryMin, currentDetail.resumeInfo.expectedSalaryMax) }}
                  </el-descriptions-item>
                  <el-descriptions-item label="个人优势" :span="3">
                    <div class="content-preview">{{ currentDetail.resumeInfo.personalAdvantage || '未填写' }}</div>
                  </el-descriptions-item>
                </el-descriptions>
              </el-card>

              <!-- 教育经历 -->
              <el-card shadow="never" class="resume-section" v-if="currentDetail.resumeInfo.educationInfoVOs && currentDetail.resumeInfo.educationInfoVOs.length > 0">
                <template #header>
                  <div class="section-title">教育经历</div>
                </template>
                <div v-for="(edu, index) in currentDetail.resumeInfo.educationInfoVOs" :key="index" class="experience-item">
                  <el-descriptions :column="3" border>
                    <el-descriptions-item label="学校名称">{{ edu.schoolName || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="专业">{{ edu.major || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="学历">{{ edu.educationLevel || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="开始时间">{{ formatDateOnly(edu.startDate) || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="结束时间">{{ formatDateOnly(edu.endDate) || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="是否在读">{{ edu.isGraduated === false ? '是' : '否' }}</el-descriptions-item>
                  </el-descriptions>
                </div>
              </el-card>

              <!-- 工作经历 -->
              <el-card shadow="never" class="resume-section" v-if="currentDetail.resumeInfo.workExperienceVOs && currentDetail.resumeInfo.workExperienceVOs.length > 0">
                <template #header>
                  <div class="section-title">工作经历</div>
                </template>
                <div v-for="(work, index) in currentDetail.resumeInfo.workExperienceVOs" :key="index" class="experience-item">
                  <el-descriptions :column="2" border>
                    <el-descriptions-item label="公司名称">{{ work.companyName || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="职位名称">{{ work.positionName || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="开始时间">{{ formatDateOnly(work.startDate) || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="结束时间">{{ formatDateOnly(work.endDate) || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="工作描述" :span="2">
                      <div class="content-preview">{{ work.jobDescription || '未填写' }}</div>
                    </el-descriptions-item>
                  </el-descriptions>
                </div>
              </el-card>

              <!-- 项目经历 -->
              <el-card shadow="never" class="resume-section" v-if="currentDetail.resumeInfo.projectExperienceVOs && currentDetail.resumeInfo.projectExperienceVOs.length > 0">
                <template #header>
                  <div class="section-title">项目经历</div>
                </template>
                <div v-for="(project, index) in currentDetail.resumeInfo.projectExperienceVOs" :key="index" class="experience-item">
                  <el-descriptions :column="2" border>
                    <el-descriptions-item label="项目名称">{{ project.projectName || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="项目角色">{{ project.role || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="开始时间">{{ formatDateOnly(project.startDate) || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="结束时间">{{ formatDateOnly(project.endDate) || '未填写' }}</el-descriptions-item>
                    <el-descriptions-item label="项目描述" :span="2">
                      <div class="content-preview">{{ project.projectDescription || '未填写' }}</div>
                    </el-descriptions-item>
                  </el-descriptions>
                </div>
              </el-card>

              <!-- 附件简历 -->
              <el-card shadow="never" class="resume-section" v-if="currentDetail.resumeInfo.attachments && currentDetail.resumeInfo.attachments.length > 0">
                <template #header>
                  <div class="section-title">附件简历</div>
                </template>
                <div class="attachment-list">
                  <div v-for="(attachment, index) in currentDetail.resumeInfo.attachments" :key="index" class="attachment-item">
                    <el-link :href="attachment.fileUrl" target="_blank" type="primary">
                      {{ attachment.fileName || '附件' + (index + 1) }}
                    </el-link>
                    <span class="file-size">{{ formatFileSize(attachment.fileSize) }}</span>
                  </div>
                </div>
              </el-card>

              <el-empty v-if="!currentDetail.resumeInfo" description="暂无简历信息" />
            </div>
            <el-empty v-else description="暂无简历信息" />
          </el-tab-pane>

          <!-- 职位信息 -->
          <el-tab-pane label="职位信息" name="position">
            <el-card shadow="never" v-if="currentDetail.positionInfo">
              <el-descriptions :column="2" border>
                <el-descriptions-item label="职位ID">{{ currentDetail.positionInfo.positionId }}</el-descriptions-item>
                <el-descriptions-item label="职位标题">{{ currentDetail.positionInfo.title }}</el-descriptions-item>
                <el-descriptions-item label="职位名称">{{ currentDetail.positionInfo.positionName || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="招聘人数">{{ currentDetail.positionInfo.quantity || '未设置' }}</el-descriptions-item>
                <el-descriptions-item label="工作城市">{{ currentDetail.positionInfo.workLocation }}</el-descriptions-item>
                <el-descriptions-item label="详细地址">{{ currentDetail.positionInfo.locationDetail || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="薪资范围">{{ currentDetail.positionInfo.salaryRange }}</el-descriptions-item>
                <el-descriptions-item label="薪资单位">{{ formatSalaryUnit(currentDetail.positionInfo.salaryUnit) }}</el-descriptions-item>
                <el-descriptions-item label="工资结算">{{ formatSalarySettlement(currentDetail.positionInfo.salarySettlement) }}</el-descriptions-item>
                <el-descriptions-item label="工作类型">{{ formatWorkType(currentDetail.positionInfo.workType) }}</el-descriptions-item>
                <el-descriptions-item label="工作经验要求">{{ currentDetail.positionInfo.experience || '不限' }}</el-descriptions-item>
                <el-descriptions-item label="学历要求">{{ currentDetail.positionInfo.education || '不限' }}</el-descriptions-item>
                <el-descriptions-item label="职位标签" :span="2">
                  <el-tag v-for="tag in getPositionTags(currentDetail.positionInfo.positionTags)" :key="tag" style="margin-right: 8px; margin-bottom: 4px;">
                    {{ tag }}
                  </el-tag>
                  <span v-if="!currentDetail.positionInfo.positionTags">未设置</span>
                </el-descriptions-item>
                <el-descriptions-item label="福利待遇" :span="2">
                  <div class="content-preview">{{ currentDetail.positionInfo.benefits || '未设置' }}</div>
                </el-descriptions-item>
                <el-descriptions-item label="职位描述" :span="2">
                  <div class="content-preview">{{ currentDetail.positionInfo.description || '未填写' }}</div>
                </el-descriptions-item>
                <el-descriptions-item label="职位要求" :span="2">
                  <div class="content-preview">{{ currentDetail.positionInfo.requirement || '未填写' }}</div>
                </el-descriptions-item>
              </el-descriptions>
            </el-card>
            <el-empty v-else description="暂无职位信息" />
          </el-tab-pane>

          <!-- 公司信息 -->
          <el-tab-pane label="公司信息" name="company">
            <el-card shadow="never" v-if="currentDetail.companyInfo">
              <el-descriptions :column="2" border>
                <el-descriptions-item label="公司ID">{{ currentDetail.companyInfo.companyId }}</el-descriptions-item>
                <el-descriptions-item label="公司名称">{{ currentDetail.companyInfo.companyName }}</el-descriptions-item>
                <el-descriptions-item label="行业">{{ currentDetail.companyInfo.companyIndustry || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="规模">{{ currentDetail.companyInfo.companyScale || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="地址" :span="2">{{ currentDetail.companyInfo.companyAddress || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="认证状态">
                  <el-tag :type="currentDetail.companyInfo.isVerified ? 'success' : 'info'">
                    {{ currentDetail.companyInfo.isVerified ? '已认证' : '未认证' }}
                  </el-tag>
                </el-descriptions-item>
              </el-descriptions>
            </el-card>
            <el-empty v-else description="暂无公司信息" />
          </el-tab-pane>

          <!-- HR信息 -->
          <el-tab-pane label="HR信息" name="hr">
            <el-card shadow="never" v-if="currentDetail.hrInfo">
              <el-descriptions :column="2" border>
                <el-descriptions-item label="HR ID">{{ currentDetail.hrInfo.hrId }}</el-descriptions-item>
                <el-descriptions-item label="用户ID">{{ currentDetail.hrInfo.userId || '未关联' }}</el-descriptions-item>
                <el-descriptions-item label="HR姓名">{{ currentDetail.hrInfo.hrName || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="职位头衔">{{ currentDetail.hrInfo.hrTitle || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="所属部门">{{ currentDetail.hrInfo.department || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="联系电话">{{ currentDetail.hrInfo.phone || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="邮箱">{{ currentDetail.hrInfo.email || '未填写' }}</el-descriptions-item>
                <el-descriptions-item label="状态">
                  <el-tag :type="getHrStatusTagType(currentDetail.hrInfo.status)">
                    {{ currentDetail.hrInfo.statusDesc || '未知' }}
                  </el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="是否主要联系人">
                  <el-tag :type="currentDetail.hrInfo.isPrimary === 1 ? 'success' : 'info'">
                    {{ currentDetail.hrInfo.isPrimary === 1 ? '是' : '否' }}
                  </el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="用户名">{{ currentDetail.hrInfo.userName || '未关联' }}</el-descriptions-item>
                <el-descriptions-item label="用户邮箱">{{ currentDetail.hrInfo.userEmail || '未关联' }}</el-descriptions-item>
                <el-descriptions-item label="头像" v-if="currentDetail.hrInfo.avatar">
                  <el-avatar :src="currentDetail.hrInfo.avatar" :size="60" />
                </el-descriptions-item>
              </el-descriptions>
            </el-card>
            <el-empty v-else description="暂无HR信息" />
          </el-tab-pane>

          <!-- 申请信息 -->
          <el-tab-pane label="申请信息" name="application">
            <el-card shadow="never">
              <el-descriptions :column="1" border>
                <el-descriptions-item label="求职信">
                  <div class="content-preview">{{ currentDetail.coverLetter || '无' }}</div>
                </el-descriptions-item>
                <el-descriptions-item label="HR备注">
                  <div class="content-preview">{{ currentDetail.hrRemark || '无' }}</div>
                </el-descriptions-item>
                <el-descriptions-item label="面试时间">
                  {{ currentDetail.interviewTime ? formatDate(currentDetail.interviewTime) : '未设置' }}
                </el-descriptions-item>
                <el-descriptions-item label="面试地点">
                  {{ currentDetail.interviewLocation || '未设置' }}
                </el-descriptions-item>
              </el-descriptions>
            </el-card>
          </el-tab-pane>
        </el-tabs>
      </div>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { formatDate } from '@/utils/export'

// 格式化日期（仅日期，不含时间）
const formatDateOnly = (date) => {
  if (!date) return ''
  // 如果是 LocalDate 格式（只有日期），直接返回
  if (typeof date === 'string' && date.length === 10 && date.match(/^\d{4}-\d{2}-\d{2}$/)) {
    return date
  }
  // 否则使用 formatDate 格式化
  return formatDate(date, 'YYYY-MM-DD')
}

const loading = ref(false)
const tableData = ref([])
const searchForm = reactive({
  keyword: '',
  status: '',
  userId: null,
  positionId: null,
  companyId: null
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const detailDialogVisible = ref(false)
const currentDetail = ref(null)
const activeTab = ref('user')

// 获取申请列表
const fetchApplications = async () => {
  loading.value = true
  try {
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
    
    const res = await adminAPI.getConsultantApplications(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || []
      pagination.value.total = res.data?.total || 0
    } else {
      ElMessage.error(res.message || '获取申请列表失败')
    }
  } catch (error) {
    console.error('获取申请列表失败:', error)
    ElMessage.error('获取申请列表失败')
  } finally {
    loading.value = false
  }
}

// 获取申请详情
const fetchApplicationDetail = async (applicationId) => {
  try {
    const res = await adminAPI.getConsultantApplicationDetail(applicationId)
    if (res.code === 200) {
      currentDetail.value = res.data
      detailDialogVisible.value = true
    } else {
      ElMessage.error(res.message || '获取申请详情失败')
    }
  } catch (error) {
    console.error('获取申请详情失败:', error)
    ElMessage.error('获取申请详情失败')
  }
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchApplications()
}

// 重置
const handleReset = () => {
  searchForm.keyword = ''
  searchForm.status = ''
  searchForm.userId = null
  searchForm.positionId = null
  searchForm.companyId = null
  pagination.value.page = 1
  fetchApplications()
}

// 刷新
const handleRefresh = () => {
  fetchApplications()
}

// 查看详情
const handleView = (row) => {
  activeTab.value = 'user'
  fetchApplicationDetail(row.id)
}

// 分页
const handleSizeChange = (size) => {
  pagination.value.size = size
  pagination.value.page = 1
  fetchApplications()
}

const handlePageChange = (page) => {
  pagination.value.page = page
  fetchApplications()
}

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}

// 状态标签类型
const getStatusTagType = (status) => {
  const statusMap = {
    'PENDING': 'info',
    'APPLIED': '',
    'COMMUNICATING': 'warning',
    'INTERESTED': 'success',
    'INTERVIEWING': 'warning',
    'OFFER': 'success',
    'REJECTED': 'danger',
    'WITHDRAWN': 'info'
  }
  return statusMap[status] || ''
}

// 格式化性别
const formatGender = (gender) => {
  if (!gender) return '未填写'
  const genderMap = {
    'MALE': '男',
    'FEMALE': '女',
    'OTHER': '其他'
  }
  return genderMap[gender] || gender
}

// 格式化工作类型
const formatWorkType = (workType) => {
  if (!workType) return '未填写'
  const typeMap = {
    'FULL_TIME': '全职',
    'PART_TIME': '兼职',
    'INTERNSHIP': '实习'
  }
  return typeMap[workType] || workType
}

// 格式化薪资范围
const formatSalaryRange = (min, max) => {
  if (!min && !max) return '面议'
  if (min && max) {
    return `${min}K - ${max}K`
  }
  return min ? `${min}K以上` : `${max}K以下`
}

// 格式化薪资单位
const formatSalaryUnit = (unit) => {
  if (!unit) return '未设置'
  const unitMap = {
    'MONTH': '月薪',
    'YEAR': '年薪',
    'HOUR': '时薪'
  }
  return unitMap[unit] || unit
}

// 格式化工资结算方式
const formatSalarySettlement = (settlement) => {
  if (!settlement) return '未设置'
  const settlementMap = {
    'WEEKLY': '周结',
    'MONTHLY': '月结',
    'DAILY': '日结',
    'PROJECT': '项目结'
  }
  return settlementMap[settlement] || settlement
}

// 解析职位标签
const getPositionTags = (tags) => {
  if (!tags) return []
  return tags.split(',').filter(tag => tag.trim())
}

// 格式化文件大小
const formatFileSize = (size) => {
  if (!size) return ''
  if (size < 1024) return size + 'B'
  if (size < 1024 * 1024) return (size / 1024).toFixed(2) + 'KB'
  return (size / (1024 * 1024)).toFixed(2) + 'MB'
}

// HR状态标签类型
const getHrStatusTagType = (status) => {
  if (status === null || status === undefined) return 'info'
  const statusMap = {
    0: 'danger',  // 禁用
    1: 'success', // 启用
    2: 'warning'  // 离职
  }
  return statusMap[status] || 'info'
}

onMounted(() => {
  fetchApplications()
})
</script>

<style lang="scss" scoped>
.admin-consultant-applications {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .search-form {
    margin-bottom: 20px;
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 8px;

    .user-name {
      font-weight: 500;
    }
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }

  .detail-content {
    .content-preview {
      max-height: 200px;
      overflow-y: auto;
      white-space: pre-wrap;
      word-break: break-word;
      line-height: 1.6;
    }
  }
}

.application-detail-dialog {
  .info-card {
    margin-bottom: 20px;
    
    .card-header-title {
      font-weight: 600;
      font-size: 16px;
    }
  }

  .detail-tabs {
    margin-top: 20px;
  }

  .resume-section {
    margin-bottom: 20px;

    .section-title {
      font-weight: 600;
      font-size: 15px;
    }

    .experience-item {
      margin-bottom: 16px;
      
      &:last-child {
        margin-bottom: 0;
      }
    }

    .attachment-list {
      .attachment-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px;
        border: 1px solid #e4e7ed;
        border-radius: 4px;
        margin-bottom: 8px;
        
        &:last-child {
          margin-bottom: 0;
        }

        .file-size {
          color: #909399;
          font-size: 12px;
          margin-left: 12px;
        }
      }
    }
  }
}
</style>
