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

    <!-- 详细统计 -->
    <el-row :gutter="20" class="detail-stats-row">
      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>求职者统计</span>
              <el-button type="text" @click="refreshJobseekerData">
                <el-icon><Refresh /></el-icon>
              </el-button>
            </div>
          </template>
          <div v-if="loading" class="loading-container">
            <el-skeleton :rows="5" animated />
          </div>
          <div v-else class="detail-stats">
            <el-descriptions :column="1" border>
              <el-descriptions-item label="总人数">
                <span class="stat-number">{{ jobseekerData?.totalUsers || 0 }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="今日新增">
                <span class="stat-number highlight">{{ jobseekerData?.todayNewUsers || 0 }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="活跃用户">
                <span class="stat-number">{{ jobseekerData?.activeUsers || 0 }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="待审核">
                <span class="stat-number warning">{{ jobseekerData?.pendingReview || 0 }}</span>
              </el-descriptions-item>
            </el-descriptions>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>招聘者统计</span>
              <el-button type="text" @click="refreshRecruiterData">
                <el-icon><Refresh /></el-icon>
              </el-button>
            </div>
          </template>
          <div v-if="loading" class="loading-container">
            <el-skeleton :rows="5" animated />
          </div>
          <div v-else class="detail-stats">
            <el-descriptions :column="1" border>
              <el-descriptions-item label="总人数">
                <span class="stat-number">{{ recruiterData?.totalUsers || 0 }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="今日新增">
                <span class="stat-number highlight">{{ recruiterData?.todayNewUsers || 0 }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="活跃用户">
                <span class="stat-number">{{ recruiterData?.activeUsers || 0 }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="待审核">
                <span class="stat-number warning">{{ recruiterData?.pendingReview || 0 }}</span>
              </el-descriptions-item>
            </el-descriptions>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 快速操作 -->
    <el-row :gutter="20" class="quick-actions-row">
      <el-col :xs="24" :sm="12" :md="6" v-for="action in quickActions" :key="action.title">
        <el-card class="action-card" @click="handleQuickAction(action)">
          <div class="action-content">
            <el-icon :size="32" :color="action.color">
              <component :is="action.icon" />
            </el-icon>
            <div class="action-info">
              <div class="action-title">{{ action.title }}</div>
              <div class="action-desc">{{ action.desc }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { User, Briefcase, ChatDotRound, Document, Refresh, Warning, Check, Clock } from '@element-plus/icons-vue'

const router = useRouter()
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

// 快速操作
const quickActions = ref([
  {
    title: '待处理投诉',
    desc: '查看待处理投诉',
    icon: 'Warning',
    color: '#F56C6C',
    path: '/admin/complaints',
    query: { status: 'pending' }
  },
  {
    title: '待处理反馈',
    desc: '查看待处理反馈',
    icon: 'Clock',
    color: '#E6A23C',
    path: '/admin/feedback',
    query: { status: 'pending' }
  },
  {
    title: '用户管理',
    desc: '管理用户信息',
    icon: 'User',
    color: '#409EFF',
    path: '/admin/users'
  },
  {
    title: '角色权限',
    desc: '管理角色权限',
    icon: 'Check',
    color: '#67C23A',
    path: '/admin/roles'
  }
])

// 计算总用户数
const totalUsers = computed(() => {
  const jobseeker = parseInt(stats.value[1].value) || 0
  const recruiter = parseInt(stats.value[2].value) || 0
  return jobseeker + recruiter
})

// 更新总用户数
watch(() => [stats.value[1].value, stats.value[2].value], () => {
  stats.value[0].value = totalUsers.value.toString()
}, { immediate: true })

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

// 刷新求职者数据
const refreshJobseekerData = () => {
  fetchJobseekerDashboard()
}

// 刷新招聘者数据
const refreshRecruiterData = () => {
  fetchRecruiterDashboard()
}

// 快速操作
const handleQuickAction = (action) => {
  if (action.path) {
    router.push({
      path: action.path,
      query: action.query || {}
    })
  }
}

// 获取待处理投诉数量
const fetchPendingComplaints = async () => {
  try {
    const res = await adminAPI.getComplaintList({ status: 'pending', page: 1, count: 1 })
    if (res.code === 200) {
      stats.value[3].value = res.data?.total || '0'
    }
  } catch (error) {
    console.error('获取待处理投诉数量失败:', error)
  }
}

onMounted(() => {
  fetchJobseekerDashboard()
  fetchRecruiterDashboard()
  fetchPendingComplaints()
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

  .detail-stats-row {
    margin-bottom: 20px;

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .loading-container {
      padding: 20px;
    }

    .detail-stats {
      .stat-number {
        font-size: 20px;
        font-weight: 600;
        color: #333;

        &.highlight {
          color: #409EFF;
        }

        &.warning {
          color: #E6A23C;
        }
      }
    }
  }

  .quick-actions-row {
    .action-card {
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      .action-content {
        display: flex;
        align-items: center;
        gap: 16px;

        .action-info {
          flex: 1;

          .action-title {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin-bottom: 4px;
          }

          .action-desc {
            font-size: 12px;
            color: #999;
          }
        }
      }
    }
  }
}
</style>

