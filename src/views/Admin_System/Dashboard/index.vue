<template>
  <div class="admin-dashboard">
    <!-- 页面头部 -->
    <el-card class="dashboard-header">
      <div class="header-content">
        <div>
      <h2>数据看板</h2>
          <p>系统数据概览与统计分析</p>
        </div>
        <el-button type="primary" :icon="Refresh" @click="refreshAllData" :loading="loading">
          刷新数据
        </el-button>
      </div>
    </el-card>

    <!-- 总览统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :xs="24" :sm="12" :md="6" v-for="stat in overviewStats" :key="stat.title">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon" :style="{ backgroundColor: stat.color }">
              <el-icon :size="28">
                <component :is="stat.icon" />
              </el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ formatNumber(stat.value) }}</div>
              <div class="stat-title">{{ stat.title }}</div>
              <div v-if="stat.trend !== undefined" class="stat-trend" :class="stat.trend >= 0 ? 'trend-up' : 'trend-down'">
                <el-icon :size="12">
                  <ArrowUp v-if="stat.trend >= 0" />
                  <ArrowDown v-else />
                </el-icon>
                <span>{{ Math.abs(stat.trend) }}%</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 详细统计和趋势图表 -->
    <el-row :gutter="20" class="detail-stats-row">
      <!-- 求职者统计 -->
      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>求职者统计</span>
              <div class="header-actions">
                <el-select v-model="jobseekerDays" size="small" @change="fetchJobseekerStats" style="width: 100px; margin-right: 8px;">
                  <el-option label="近7天" :value="7" />
                  <el-option label="近30天" :value="30" />
                  <el-option label="近90天" :value="90" />
                </el-select>
                <el-button type="text" :icon="Refresh" @click="fetchJobseekerStats" size="small">
                  刷新
              </el-button>
              </div>
            </div>
          </template>
          <div v-if="jobseekerLoading" class="loading-container">
            <el-skeleton :rows="5" animated />
          </div>
          <div v-else class="detail-stats">
            <el-descriptions :column="1" border>
              <el-descriptions-item label="总人数">
                <span class="stat-number">{{ formatNumber(jobseekerData?.total || 0) }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="新增人数">
                <span class="stat-number highlight">{{ formatNumber(jobseekerData?.newCount || 0) }}</span>
                <span class="stat-desc">（近{{ jobseekerDays }}天）</span>
              </el-descriptions-item>
              <el-descriptions-item label="活跃用户">
                <span class="stat-number">{{ formatNumber(jobseekerData?.activeCount || 0) }}</span>
                <span class="stat-desc">（近{{ jobseekerDays }}天）</span>
              </el-descriptions-item>
              <el-descriptions-item label="已认证">
                <span class="stat-number success">{{ formatNumber(jobseekerData?.verifiedCount || 0) }}</span>
              </el-descriptions-item>
            </el-descriptions>
            <!-- 趋势图表 -->
            <div v-if="jobseekerData?.trend?.length" class="trend-chart-container">
              <div class="chart-title">增长趋势</div>
              <div ref="jobseekerChartRef" class="trend-chart"></div>
            </div>
            <el-empty v-else-if="!jobseekerLoading && jobseekerData" description="暂无趋势数据" :image-size="80" />
          </div>
        </el-card>
      </el-col>

      <!-- 招聘者统计 -->
      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>招聘者统计</span>
              <div class="header-actions">
                <el-select v-model="recruiterDays" size="small" @change="fetchRecruiterStats" style="width: 100px; margin-right: 8px;">
                  <el-option label="近7天" :value="7" />
                  <el-option label="近30天" :value="30" />
                  <el-option label="近90天" :value="90" />
                </el-select>
                <el-button type="text" :icon="Refresh" @click="fetchRecruiterStats" size="small">
                  刷新
              </el-button>
              </div>
            </div>
          </template>
          <div v-if="recruiterLoading" class="loading-container">
            <el-skeleton :rows="5" animated />
          </div>
          <div v-else class="detail-stats">
            <el-descriptions :column="1" border>
              <el-descriptions-item label="总人数">
                <span class="stat-number">{{ formatNumber(recruiterData?.total || 0) }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="新增人数">
                <span class="stat-number highlight">{{ formatNumber(recruiterData?.newCount || 0) }}</span>
                <span class="stat-desc">（近{{ recruiterDays }}天）</span>
              </el-descriptions-item>
              <el-descriptions-item label="公司总数">
                <span class="stat-number">{{ formatNumber(recruiterData?.totalCompanies || 0) }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="已认证公司">
                <span class="stat-number success">{{ formatNumber(recruiterData?.verifiedCompanies || 0) }}</span>
              </el-descriptions-item>
            </el-descriptions>
            <!-- 趋势图表 -->
            <div v-if="recruiterData?.trend?.length" class="trend-chart-container">
              <div class="chart-title">增长趋势</div>
              <div ref="recruiterChartRef" class="trend-chart"></div>
            </div>
            <el-empty v-else-if="!recruiterLoading && recruiterData" description="暂无趋势数据" :image-size="80" />
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 职位统计 -->
    <el-row :gutter="20" class="position-stats-row">
      <el-col :xs="24">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>职位统计</span>
              <div class="header-actions">
                <el-select v-model="positionDays" size="small" @change="fetchPositionStats" style="width: 100px; margin-right: 8px;">
                  <el-option label="近7天" :value="7" />
                  <el-option label="近30天" :value="30" />
                  <el-option label="近90天" :value="90" />
                </el-select>
                <el-button type="text" :icon="Refresh" @click="fetchPositionStats" size="small">
                  刷新
                </el-button>
              </div>
            </div>
          </template>
          <div v-if="positionLoading" class="loading-container">
            <el-skeleton :rows="3" animated />
          </div>
          <div v-else class="position-stats-content">
            <el-row :gutter="20">
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value">{{ formatNumber(positionData?.total || 0) }}</div>
                  <div class="position-stat-label">职位总数</div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value highlight">{{ formatNumber(positionData?.active || 0) }}</div>
                  <div class="position-stat-label">招聘中</div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value warning">{{ formatNumber(positionData?.paused || 0) }}</div>
                  <div class="position-stat-label">已暂停</div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value">{{ formatNumber(positionData?.newCount || 0) }}</div>
                  <div class="position-stat-label">新增（近{{ positionDays }}天）</div>
                </div>
              </el-col>
            </el-row>
            <!-- 职位趋势图表 -->
            <div v-if="positionData?.trend?.length" class="trend-chart-container">
              <div class="chart-title">职位增长趋势</div>
              <div ref="positionChartRef" class="trend-chart"></div>
            </div>
            <el-empty v-else-if="!positionLoading && positionData" description="暂无趋势数据" :image-size="80" />
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 快速操作 -->
    <el-row :gutter="20" class="quick-actions-row">
      <el-col :xs="24" :sm="12" :md="6" v-for="action in quickActions" :key="action.title">
        <el-card class="action-card" shadow="hover" @click="handleQuickAction(action)">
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
import { ref, onMounted, nextTick, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { 
  User, 
  Briefcase, 
  ChatDotRound, 
  Document, 
  Refresh, 
  Warning, 
  Check, 
  Clock,
  ArrowUp,
  ArrowDown,
  OfficeBuilding
} from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const router = useRouter()

// 加载状态
const loading = ref(false)
const jobseekerLoading = ref(false)
const recruiterLoading = ref(false)
const positionLoading = ref(false)

// 数据
const overviewData = ref(null)
const jobseekerData = ref(null)
const recruiterData = ref(null)
const positionData = ref(null)

// 时间选择
const jobseekerDays = ref(7)
const recruiterDays = ref(7)
const positionDays = ref(7)

// 图表引用
const jobseekerChartRef = ref(null)
const recruiterChartRef = ref(null)
const positionChartRef = ref(null)
let jobseekerChart = null
let recruiterChart = null
let positionChart = null

// 图表resize处理函数（使用防抖）
let resizeTimer = null
const handleChartResize = () => {
  if (resizeTimer) {
    clearTimeout(resizeTimer)
  }
  resizeTimer = setTimeout(() => {
    jobseekerChart?.resize()
    recruiterChart?.resize()
    positionChart?.resize()
  }, 100)
}

// 总览统计数据
const overviewStats = ref([
  {
    title: '总用户数',
    value: 0,
    icon: User,
    color: '#409EFF',
    trend: undefined
  },
  {
    title: '求职者',
    value: 0,
    icon: User,
    color: '#67C23A',
    trend: undefined
  },
  {
    title: '招聘者',
    value: 0,
    icon: Briefcase,
    color: '#E6A23C',
    trend: undefined
  },
  {
    title: '职位总数',
    value: 0,
    icon: Document,
    color: '#909399',
    trend: undefined
  }
])

// 快速操作
const quickActions = ref([
  {
    title: '用户管理',
    desc: '管理用户信息',
    icon: User,
    color: '#409EFF',
    path: '/admin/users'
  },
  {
    title: '公司管理',
    desc: '管理公司信息',
    icon: OfficeBuilding,
    color: '#67C23A',
    path: '/admin/companies'
  },
  {
    title: '职位管理',
    desc: '管理职位信息',
    icon: Document,
    color: '#E6A23C',
    path: '/admin/positions'
  },
  {
    title: '角色权限',
    desc: '管理角色权限',
    icon: Check,
    color: '#909399',
    path: '/admin/roles'
  }
])

// 格式化数字
const formatNumber = (num) => {
  if (num === null || num === undefined) return '0'
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toString()
}

// 获取总览数据
const fetchOverviewDashboard = async () => {
  try {
    loading.value = true
    const res = await adminAPI.getOverviewDashboard()
    // 兼容处理响应结构
    const responseData = res?.data || res
    if (responseData?.code === 200 && responseData?.data) {
      overviewData.value = responseData.data
      const users = responseData.data.users || {}
      const positions = responseData.data.positions || {}
      
      // 更新总览统计
      overviewStats.value[0].value = users.total || 0
      overviewStats.value[1].value = users.jobseekers || 0
      overviewStats.value[2].value = users.recruiters || 0
      overviewStats.value[3].value = positions.total || 0
    } else if (responseData?.code !== undefined && responseData.code !== 200) {
      // 处理错误响应
      const errorMsg = responseData.message || responseData.msg || '获取总览数据失败'
      ElMessage.error(errorMsg)
      console.error('获取总览数据失败:', responseData)
    }
  } catch (error) {
    console.error('获取总览数据失败:', error)
    // 处理403等错误
    const errorMsg = error.response?.data?.message || error.response?.data?.msg || error.message || '获取总览数据失败'
    ElMessage.error(errorMsg)
    
    // 如果是403错误，可能是角色未激活，提示用户
    if (error.response?.status === 403) {
      console.warn('403错误，可能是角色未激活，建议重新登录')
    }
  } finally {
    loading.value = false
  }
}

// 获取求职者统计
const fetchJobseekerStats = async () => {
  try {
    jobseekerLoading.value = true
    const res = await adminAPI.getJobseekerStats(jobseekerDays.value)
    if (res.code === 200 && res.data) {
      jobseekerData.value = res.data
      // 更新总览统计中的求职者数量
      if (res.data.total !== undefined) {
        overviewStats.value[1].value = res.data.total
      }
      // 渲染图表
      nextTick(() => {
        renderJobseekerChart()
      })
    }
  } catch (error) {
    console.error('获取求职者统计失败:', error)
    ElMessage.error('获取求职者统计失败')
  } finally {
    jobseekerLoading.value = false
  }
}

// 获取招聘者统计
const fetchRecruiterStats = async () => {
  try {
    recruiterLoading.value = true
    const res = await adminAPI.getRecruiterStats(recruiterDays.value)
    // 兼容处理响应结构
    const responseData = res?.data || res
    if (responseData?.code === 200 && responseData?.data) {
      recruiterData.value = responseData.data
      // 更新总览统计中的招聘者数量
      if (responseData.data.total !== undefined) {
        overviewStats.value[2].value = responseData.data.total
      }
      // 渲染图表
      nextTick(() => {
        renderRecruiterChart()
      })
    } else if (responseData?.code !== undefined && responseData.code !== 200) {
      const errorMsg = responseData.message || responseData.msg || '获取招聘者统计失败'
      ElMessage.error(errorMsg)
      console.error('获取招聘者统计失败:', responseData)
    }
  } catch (error) {
    console.error('获取招聘者统计失败:', error)
    const errorMsg = error.response?.data?.message || error.response?.data?.msg || error.message || '获取招聘者统计失败'
    ElMessage.error(errorMsg)
    if (error.response?.status === 403) {
      console.warn('403错误，可能是角色未激活，建议重新登录')
    }
  } finally {
    recruiterLoading.value = false
  }
}

// 获取职位统计
const fetchPositionStats = async () => {
  try {
    positionLoading.value = true
    const res = await adminAPI.getPositionStats(positionDays.value)
    // 兼容处理响应结构
    const responseData = res?.data || res
    if (responseData?.code === 200 && responseData?.data) {
      positionData.value = responseData.data
      // 更新总览统计中的职位数量
      if (responseData.data.total !== undefined) {
        overviewStats.value[3].value = responseData.data.total
      }
      // 渲染图表
      nextTick(() => {
        renderPositionChart()
      })
    } else if (responseData?.code !== undefined && responseData.code !== 200) {
      const errorMsg = responseData.message || responseData.msg || '获取职位统计失败'
      ElMessage.error(errorMsg)
      console.error('获取职位统计失败:', responseData)
    }
  } catch (error) {
    console.error('获取职位统计失败:', error)
    const errorMsg = error.response?.data?.message || error.response?.data?.msg || error.message || '获取职位统计失败'
    ElMessage.error(errorMsg)
    if (error.response?.status === 403) {
      console.warn('403错误，可能是角色未激活，建议重新登录')
    }
  } finally {
    positionLoading.value = false
  }
}

// 渲染求职者趋势图表
const renderJobseekerChart = () => {
  if (!jobseekerChartRef.value || !jobseekerData.value?.trend?.length) return
  
  if (!jobseekerChart) {
    jobseekerChart = echarts.init(jobseekerChartRef.value)
  }
  
  const trend = jobseekerData.value.trend || []
  const dates = trend.map(item => item.date)
  const counts = trend.map(item => item.count || 0)
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false
    },
    yAxis: {
      type: 'value'
    },
    series: [{
      name: '新增人数',
      type: 'line',
      smooth: true,
      data: counts,
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(103, 194, 58, 0.3)' },
            { offset: 1, color: 'rgba(103, 194, 58, 0.1)' }
          ]
        }
      },
      lineStyle: {
        color: '#67C23A'
      },
      itemStyle: {
        color: '#67C23A'
      }
    }]
  }
  
  jobseekerChart.setOption(option)
}

// 渲染招聘者趋势图表
const renderRecruiterChart = () => {
  if (!recruiterChartRef.value || !recruiterData.value?.trend?.length) return
  
  if (!recruiterChart) {
    recruiterChart = echarts.init(recruiterChartRef.value)
  }
  
  const trend = recruiterData.value.trend || []
  const dates = trend.map(item => item.date)
  const counts = trend.map(item => item.count || 0)
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false
    },
    yAxis: {
      type: 'value'
    },
    series: [{
      name: '新增人数',
      type: 'line',
      smooth: true,
      data: counts,
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(230, 162, 60, 0.3)' },
            { offset: 1, color: 'rgba(230, 162, 60, 0.1)' }
          ]
        }
      },
      lineStyle: {
        color: '#E6A23C'
      },
      itemStyle: {
        color: '#E6A23C'
      }
    }]
  }
  
  recruiterChart.setOption(option)
}

// 渲染职位趋势图表
const renderPositionChart = () => {
  if (!positionChartRef.value || !positionData.value?.trend?.length) return
  
  if (!positionChart) {
    positionChart = echarts.init(positionChartRef.value)
  }
  
  const trend = positionData.value.trend || []
  const dates = trend.map(item => item.date)
  const counts = trend.map(item => item.count || 0)
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false
    },
    yAxis: {
      type: 'value'
    },
    series: [{
      name: '新增职位',
      type: 'line',
      smooth: true,
      data: counts,
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(144, 147, 153, 0.3)' },
            { offset: 1, color: 'rgba(144, 147, 153, 0.1)' }
          ]
        }
      },
      lineStyle: {
        color: '#909399'
      },
      itemStyle: {
        color: '#909399'
      }
    }]
  }
  
  positionChart.setOption(option)
}

// 刷新所有数据
const refreshAllData = async () => {
  loading.value = true
  try {
    await Promise.all([
      fetchOverviewDashboard(),
      fetchJobseekerStats(),
      fetchRecruiterStats(),
      fetchPositionStats()
    ])
    ElMessage.success('数据刷新成功')
  } catch (error) {
    console.error('刷新数据失败:', error)
  } finally {
    loading.value = false
  }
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

// 组件挂载
onMounted(() => {
  fetchOverviewDashboard()
  fetchJobseekerStats()
  fetchRecruiterStats()
  fetchPositionStats()
  
  // 添加窗口resize监听器（只添加一次）
  window.addEventListener('resize', handleChartResize)
})

// 组件卸载前清理
onBeforeUnmount(() => {
  // 移除resize监听器
  window.removeEventListener('resize', handleChartResize)
  
  // 清理定时器
  if (resizeTimer) {
    clearTimeout(resizeTimer)
    resizeTimer = null
  }
  
  // 销毁图表实例
  if (jobseekerChart) {
    jobseekerChart.dispose()
    jobseekerChart = null
  }
  if (recruiterChart) {
    recruiterChart.dispose()
    recruiterChart = null
  }
  if (positionChart) {
    positionChart.dispose()
    positionChart = null
  }
})
</script>

<style lang="scss" scoped>
.admin-dashboard {
  padding: 20px;
  
  .dashboard-header {
    margin-bottom: 20px;
    
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    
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
  }

  .stats-row {
    margin-bottom: 20px;

    .stat-card {
      .stat-content {
        display: flex;
        align-items: center;
        gap: 16px;

        .stat-icon {
          width: 64px;
          height: 64px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          flex-shrink: 0;
        }

        .stat-info {
          flex: 1;
          min-width: 0;

          .stat-value {
            font-size: 32px;
            font-weight: 600;
            color: #333;
            line-height: 1;
            margin-bottom: 8px;
          }

          .stat-title {
            font-size: 14px;
            color: #999;
            margin-bottom: 4px;
          }
          
          .stat-trend {
            font-size: 12px;
            display: flex;
            align-items: center;
            gap: 4px;
            
            &.trend-up {
              color: #67C23A;
            }
            
            &.trend-down {
              color: #F56C6C;
            }
          }
        }
      }
    }
  }

  .detail-stats-row,
  .position-stats-row {
    margin-bottom: 20px;

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .header-actions {
        display: flex;
        align-items: center;
      }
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
        
        &.success {
          color: #67C23A;
        }
      }
      
      .stat-desc {
        font-size: 12px;
        color: #999;
        margin-left: 8px;
      }
      
      .trend-chart-container {
        margin-top: 20px;
        padding-top: 20px;
        border-top: 1px solid #ebeef5;
        
        .chart-title {
          font-size: 14px;
          font-weight: 600;
          color: #333;
          margin-bottom: 12px;
        }
        
        .trend-chart {
          width: 100%;
          height: 200px;
        }
      }
    }
    
    .position-stats-content {
      .position-stat-item {
        text-align: center;
        padding: 20px;
        background: #f5f7fa;
        border-radius: 8px;
        margin-bottom: 16px;
        
        .position-stat-value {
          font-size: 32px;
          font-weight: 600;
          color: #333;
          margin-bottom: 8px;
          
          &.highlight {
            color: #409EFF;
          }
          
          &.warning {
            color: #E6A23C;
          }
        }
        
        .position-stat-label {
          font-size: 14px;
          color: #999;
        }
      }
      
      .trend-chart-container {
        margin-top: 20px;
        padding-top: 20px;
        border-top: 1px solid #ebeef5;
        
        .chart-title {
          font-size: 14px;
          font-weight: 600;
          color: #333;
          margin-bottom: 12px;
        }
        
        .trend-chart {
          width: 100%;
          height: 250px;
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

// 响应式设计
@media (max-width: 768px) {
  .admin-dashboard {
    padding: 10px;
    
    .stats-row {
      .stat-card {
        .stat-content {
          .stat-icon {
            width: 48px;
            height: 48px;
          }
          
          .stat-info {
            .stat-value {
              font-size: 24px;
            }
          }
        }
      }
    }
  }
}
</style>
