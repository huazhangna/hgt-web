<template>
  <div class="admin-consultant-statistics">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>顾问服务统计</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>

      <!-- 时间筛选 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="时间范围">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 申请统计卡片 -->
      <el-card shadow="hover" class="stat-card">
        <template #header>
          <span>求职申请统计</span>
        </template>
        <div class="stat-grid">
          <div class="stat-item">
            <div class="stat-label">申请总数</div>
            <div class="stat-value">{{ applicationStats.totalApplications || 0 }}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">今日新增</div>
            <div class="stat-value">{{ applicationStats.todayApplications || 0 }}</div>
          </div>
        </div>
        <div v-if="applicationStats.statusDistribution" class="status-distribution">
          <div class="distribution-title">状态分布</div>
          <div class="distribution-items">
            <div 
              v-for="(count, status) in applicationStats.statusDistribution" 
              :key="status"
              class="distribution-item"
            >
              <span class="status-label">{{ getStatusText(status) }}</span>
              <span class="status-count">{{ count }}</span>
            </div>
          </div>
        </div>
      </el-card>

      <!-- 意向统计卡片 -->
      <el-card shadow="hover" class="stat-card">
        <template #header>
          <span>人才意向统计</span>
        </template>
        <div class="stat-grid">
          <div class="stat-item">
            <div class="stat-label">意向总数</div>
            <div class="stat-value">{{ intentionStats.totalIntentions || 0 }}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">今日新增</div>
            <div class="stat-value">{{ intentionStats.todayIntentions || 0 }}</div>
          </div>
        </div>
        <div v-if="intentionStats.typeDistribution" class="status-distribution">
          <div class="distribution-title">类型分布</div>
          <div class="distribution-items">
            <div 
              v-for="(count, type) in intentionStats.typeDistribution" 
              :key="type"
              class="distribution-item"
            >
              <span class="status-label">{{ getIntentionTypeText(type) }}</span>
              <span class="status-count">{{ count }}</span>
            </div>
          </div>
        </div>
      </el-card>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'

const searchForm = reactive({
  startDate: '',
  endDate: ''
})
const dateRange = ref(null)

const applicationStats = ref({
  totalApplications: 0,
  todayApplications: 0,
  statusDistribution: {}
})

const intentionStats = ref({
  totalIntentions: 0,
  todayIntentions: 0,
  typeDistribution: {}
})

// 监听日期范围变化
watch(dateRange, (val) => {
  if (val && val.length === 2) {
    searchForm.startDate = val[0]
    searchForm.endDate = val[1]
  } else {
    searchForm.startDate = ''
    searchForm.endDate = ''
  }
})

// 获取申请统计
const fetchApplicationStatistics = async () => {
  try {
    const params = {}
    if (searchForm.startDate) params.startDate = searchForm.startDate
    if (searchForm.endDate) params.endDate = searchForm.endDate
    
    const res = await adminAPI.getConsultantApplicationStatistics(params)
    if (res.code === 200) {
      applicationStats.value = {
        totalApplications: res.data?.totalApplications || 0,
        todayApplications: res.data?.todayApplications || 0,
        statusDistribution: res.data?.statusDistribution || {}
      }
    } else {
      ElMessage.error(res.message || '获取申请统计失败')
    }
  } catch (error) {
    console.error('获取申请统计失败:', error)
    ElMessage.error('获取申请统计失败')
  }
}

// 获取意向统计
const fetchIntentionStatistics = async () => {
  try {
    const params = {}
    if (searchForm.startDate) params.startDate = searchForm.startDate
    if (searchForm.endDate) params.endDate = searchForm.endDate
    
    const res = await adminAPI.getConsultantTalentIntentionStatistics(params)
    if (res.code === 200) {
      intentionStats.value = {
        totalIntentions: res.data?.totalIntentions || 0,
        todayIntentions: res.data?.todayIntentions || 0,
        typeDistribution: res.data?.typeDistribution || {}
      }
    } else {
      ElMessage.error(res.message || '获取意向统计失败')
    }
  } catch (error) {
    console.error('获取意向统计失败:', error)
    ElMessage.error('获取意向统计失败')
  }
}

// 搜索
const handleSearch = () => {
  fetchApplicationStatistics()
  fetchIntentionStatistics()
}

// 重置
const handleReset = () => {
  searchForm.startDate = ''
  searchForm.endDate = ''
  dateRange.value = null
  fetchApplicationStatistics()
  fetchIntentionStatistics()
}

// 刷新
const handleRefresh = () => {
  fetchApplicationStatistics()
  fetchIntentionStatistics()
}

// 获取状态文本
const getStatusText = (status) => {
  const statusMap = {
    'PENDING': '待处理',
    'APPLIED': '已申请',
    'COMMUNICATING': '正在沟通',
    'INTERESTED': '感兴趣',
    'INTERVIEWING': '面试中',
    'OFFER': '已发offer',
    'REJECTED': '已拒绝',
    'WITHDRAWN': '已撤回'
  }
  return statusMap[status] || status
}

// 获取意向类型文本
const getIntentionTypeText = (type) => {
  const typeMap = {
    'INTERESTED': '感兴趣',
    'DETAIL_VIEW': '查看详情',
    'FURTHER_INQUIRY': '进一步了解'
  }
  return typeMap[type] || type
}

onMounted(() => {
  fetchApplicationStatistics()
  fetchIntentionStatistics()
})
</script>

<style lang="scss" scoped>
.admin-consultant-statistics {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .search-form {
    margin-bottom: 20px;
  }

  .stat-card {
    margin-bottom: 20px;

    .stat-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-bottom: 20px;

      .stat-item {
        text-align: center;
        padding: 20px;
        background: #f5f7fa;
        border-radius: 4px;

        .stat-label {
          font-size: 14px;
          color: #666;
          margin-bottom: 8px;
        }

        .stat-value {
          font-size: 28px;
          font-weight: bold;
          color: #1890ff;
        }
      }
    }

    .status-distribution {
      margin-top: 20px;

      .distribution-title {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 12px;
      }

      .distribution-items {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 12px;

        .distribution-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 12px;
          background: #f5f7fa;
          border-radius: 4px;

          .status-label {
            font-size: 14px;
            color: #333;
          }

          .status-count {
            font-size: 16px;
            font-weight: bold;
            color: #1890ff;
          }
        }
      }
    }
  }
}
</style>
