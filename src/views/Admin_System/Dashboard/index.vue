<template>
  <div class="admin-dashboard">
    <el-card class="dashboard-header">
      <h2>数据看板</h2>
      <p>系统数据概览</p>
    </el-card>

    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :xs="24" :sm="12" :md="6" v-for="stat in stats" :key="stat.title">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" :style="{ backgroundColor: stat.color }">
              <el-icon :size="24">
                <component :is="stat.icon" />
              </el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-title">{{ stat.title }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 图表区域 -->
    <el-row :gutter="20" class="charts-row">
      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <span>求职者统计</span>
          </template>
          <div v-if="loading" class="loading-container">
            <el-skeleton :rows="5" animated />
          </div>
          <div v-else class="chart-placeholder">
            <p>求职者数据图表（待实现）</p>
            <p>总人数: {{ jobseekerData?.totalUsers || 0 }}</p>
            <p>今日新增: {{ jobseekerData?.todayNewUsers || 0 }}</p>
            <p>活跃用户: {{ jobseekerData?.activeUsers || 0 }}</p>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <span>招聘者统计</span>
          </template>
          <div v-if="loading" class="loading-container">
            <el-skeleton :rows="5" animated />
          </div>
          <div v-else class="chart-placeholder">
            <p>招聘者数据图表（待实现）</p>
            <p>总人数: {{ recruiterData?.totalUsers || 0 }}</p>
            <p>今日新增: {{ recruiterData?.todayNewUsers || 0 }}</p>
            <p>活跃用户: {{ recruiterData?.activeUsers || 0 }}</p>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { User, Briefcase, ChatDotRound, Document } from '@element-plus/icons-vue'

const loading = ref(false)
const jobseekerData = ref(null)
const recruiterData = ref(null)

// 统计数据
const stats = ref([
  {
    title: '总用户数',
    value: '0',
    icon: 'User',
    color: '#409EFF'
  },
  {
    title: '求职者',
    value: '0',
    icon: 'User',
    color: '#67C23A'
  },
  {
    title: '招聘者',
    value: '0',
    icon: 'Briefcase',
    color: '#E6A23C'
  },
  {
    title: '待处理投诉',
    value: '0',
    icon: 'ChatDotRound',
    color: '#F56C6C'
  }
])

// 获取求职者看板数据
const fetchJobseekerDashboard = async () => {
  try {
    loading.value = true
    const res = await adminAPI.getJobseekerDashboard()
    if (res.code === 200) {
      jobseekerData.value = res.data
      // 更新统计数据
      if (res.data) {
        stats.value[1].value = res.data.totalUsers || '0'
      }
    }
  } catch (error) {
    console.error('获取求职者看板数据失败:', error)
    ElMessage.error('获取数据失败')
  } finally {
    loading.value = false
  }
}

// 获取招聘者看板数据
const fetchRecruiterDashboard = async () => {
  try {
    const res = await adminAPI.getRecruiterDashboard()
    if (res.code === 200) {
      recruiterData.value = res.data
      // 更新统计数据
      if (res.data) {
        stats.value[2].value = res.data.totalUsers || '0'
      }
    }
  } catch (error) {
    console.error('获取招聘者看板数据失败:', error)
  }
}

onMounted(() => {
  fetchJobseekerDashboard()
  fetchRecruiterDashboard()
})
</script>

<style lang="scss" scoped>
.admin-dashboard {
  .dashboard-header {
    margin-bottom: 20px;
    
    h2 {
      margin: 0 0 8px 0;
      font-size: 24px;
      font-weight: 600;
      color: #333;
    }
    
    p {
      margin: 0;
      color: #999;
      font-size: 14px;
    }
  }

  .stats-row {
    margin-bottom: 20px;

    .stat-card {
      .stat-content {
        display: flex;
        align-items: center;
        gap: 16px;

        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .stat-info {
          flex: 1;

          .stat-value {
            font-size: 28px;
            font-weight: 600;
            color: #333;
            line-height: 1;
            margin-bottom: 8px;
          }

          .stat-title {
            font-size: 14px;
            color: #999;
          }
        }
      }
    }
  }

  .charts-row {
    .loading-container {
      padding: 20px;
    }

    .chart-placeholder {
      padding: 40px;
      text-align: center;
      color: #999;

      p {
        margin: 8px 0;
        font-size: 14px;
      }
    }
  }
}
</style>

