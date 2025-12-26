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

    <!-- 用户角色分布和公司统计 -->
    <el-row :gutter="20" class="user-role-row">
      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>用户角色分布</span>
            </div>
          </template>
          <div v-if="loading" class="loading-container">
            <el-skeleton :rows="3" animated />
          </div>
          <div v-else class="role-distribution">
            <div ref="roleChartRef" class="role-chart"></div>
            <div class="role-legend">
              <div class="legend-item">
                <span class="legend-color" style="background-color: #67C23A;"></span>
                <span class="legend-label">求职者：{{ formatNumber(overviewData?.users?.roleJobseekers || 0) }}人</span>
              </div>
              <div class="legend-item">
                <span class="legend-color" style="background-color: #E6A23C;"></span>
                <span class="legend-label">招聘者：{{ formatNumber(overviewData?.users?.roleRecruiters || 0) }}人</span>
              </div>
              <div class="legend-item">
                <span class="legend-color" style="background-color: #909399;"></span>
                <span class="legend-label">其他：{{ formatNumber((overviewData?.users?.total || 0) - (overviewData?.users?.roleJobseekers || 0) - (overviewData?.users?.roleRecruiters || 0)) }}人</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <!-- 公司统计看板 -->
      <el-col :xs="24" :md="12">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>公司统计</span>
            </div>
          </template>
          <div v-if="loading" class="loading-container">
            <el-skeleton :rows="4" animated />
          </div>
          <div v-else class="company-stats">
            <div class="company-stat-grid">
              <div class="company-stat-item">
                <div class="company-stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                  <el-icon :size="24"><OfficeBuilding /></el-icon>
                </div>
                <div class="company-stat-content">
                  <div class="company-stat-value">{{ formatNumber(overviewData?.companies?.total || 0) }}</div>
                  <div class="company-stat-label">公司总数</div>
                </div>
              </div>
              
              <div class="company-stat-item">
                <div class="company-stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                  <el-icon :size="24"><CircleCheck /></el-icon>
                </div>
                <div class="company-stat-content">
                  <div class="company-stat-value success">{{ formatNumber(overviewData?.companies?.verified || 0) }}</div>
                  <div class="company-stat-label">已认证公司</div>
                </div>
              </div>
              
              <div class="company-stat-item">
                <div class="company-stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                  <el-icon :size="24"><Briefcase /></el-icon>
                </div>
                <div class="company-stat-content">
                  <div class="company-stat-value highlight">{{ formatNumber(overviewData?.positions?.total || 0) }}</div>
                  <div class="company-stat-label">职位总数</div>
                </div>
              </div>
              
              <div class="company-stat-item">
                <div class="company-stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
                  <el-icon :size="24"><TrendCharts /></el-icon>
                </div>
                <div class="company-stat-content">
                  <div class="company-stat-value success">{{ formatNumber(overviewData?.positions?.active || 0) }}</div>
                  <div class="company-stat-label">活跃职位</div>
                </div>
              </div>
            </div>
            
            <!-- 今日数据 -->
            <div class="today-stats">
              <div class="today-stats-title">
                <el-icon :size="16"><Calendar /></el-icon>
                <span>今日数据</span>
              </div>
              <div class="today-stats-content">
                <div class="today-stat-item">
                  <span class="today-stat-label">新增职位</span>
                  <span class="today-stat-value">{{ formatNumber(overviewData?.positions?.todayNew || 0) }}</span>
                </div>
                <div class="today-stat-item">
                  <span class="today-stat-label">新增用户</span>
                  <span class="today-stat-value">{{ formatNumber(overviewData?.users?.todayNew || 0) }}</span>
                </div>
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
              <el-descriptions-item label="求职者总数">
                <span class="stat-number">{{ formatNumber(jobseekerData?.total || 0) }}</span>
                <span class="stat-desc">（有简历的求职者）</span>
              </el-descriptions-item>
              <el-descriptions-item label="新增求职者">
                <span class="stat-number highlight">{{ formatNumber(jobseekerData?.newCount || 0) }}</span>
                <span class="stat-desc">（近{{ jobseekerDays }}天，有简历的）</span>
              </el-descriptions-item>
              <el-descriptions-item label="活跃求职者">
                <span class="stat-number">{{ formatNumber(jobseekerData?.activeCount || 0) }}</span>
                <span class="stat-desc">（近{{ jobseekerDays }}天，有简历的）</span>
              </el-descriptions-item>
              <el-descriptions-item label="已实名认证">
                <span class="stat-number success">{{ formatNumber(jobseekerData?.verifiedCount || 0) }}</span>
                <span class="stat-desc">（有简历且已实名认证）</span>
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
              <el-descriptions-item label="招聘者总数">
                <span class="stat-number">{{ formatNumber(recruiterData?.total || 0) }}</span>
                <span class="stat-desc">（公司已认证且HR状态正常）</span>
              </el-descriptions-item>
              <el-descriptions-item label="新增招聘者">
                <span class="stat-number highlight">{{ formatNumber(recruiterData?.newCount || 0) }}</span>
                <span class="stat-desc">（近{{ recruiterDays }}天，已认证的）</span>
              </el-descriptions-item>
              <el-descriptions-item label="公司总数">
                <span class="stat-number">{{ formatNumber(recruiterData?.totalCompanies || 0) }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="已认证公司">
                <span class="stat-number success">{{ formatNumber(recruiterData?.verifiedCompanies || 0) }}</span>
                <span class="stat-desc">（通过企业四要素认证）</span>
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

    <!-- 求职申请统计 -->
    <el-row :gutter="20" class="detail-stats-row">
      <el-col :xs="24">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>求职申请统计</span>
              <div class="header-actions">
                <el-select v-model="applicationDays" size="small" @change="fetchApplicationStats" style="width: 100px; margin-right: 8px;">
                  <el-option label="近7天" :value="7" />
                  <el-option label="近30天" :value="30" />
                  <el-option label="近90天" :value="90" />
                </el-select>
                <el-button type="text" :icon="Refresh" @click="fetchApplicationStats" size="small">
                  刷新
                </el-button>
              </div>
            </div>
          </template>
          <div v-if="applicationLoading" class="loading-container">
            <el-skeleton :rows="3" animated />
          </div>
          <div v-else class="position-stats-content">
            <el-row :gutter="20">
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value">{{ formatNumber(applicationData?.total || 0) }}</div>
                  <div class="position-stat-label">申请总数</div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value highlight">{{ formatNumber(applicationData?.newCount || 0) }}</div>
                  <div class="position-stat-label">新增（近{{ applicationDays }}天）</div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value warning">{{ formatNumber(applicationData?.pending || 0) }}</div>
                  <div class="position-stat-label">待处理</div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value success">{{ formatNumber(applicationData?.interviewing || 0) }}</div>
                  <div class="position-stat-label">面试中</div>
                </div>
              </el-col>
            </el-row>
            <!-- 趋势图表 -->
            <div v-if="applicationData?.trend?.length" class="trend-chart-container">
              <div class="chart-title">申请增长趋势</div>
              <div ref="applicationChartRef" class="trend-chart"></div>
            </div>
            <el-empty v-else-if="!applicationLoading && applicationData" description="暂无趋势数据" :image-size="80" />
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 企业人才预约统计 -->
    <el-row :gutter="20" class="detail-stats-row">
      <el-col :xs="24">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>企业人才预约统计</span>
              <div class="header-actions">
                <el-select v-model="intentionDays" size="small" @change="fetchIntentionStats" style="width: 100px; margin-right: 8px;">
                  <el-option label="近7天" :value="7" />
                  <el-option label="近30天" :value="30" />
                  <el-option label="近90天" :value="90" />
                </el-select>
                <el-button type="text" :icon="Refresh" @click="fetchIntentionStats" size="small">
                  刷新
                </el-button>
              </div>
            </div>
          </template>
          <div v-if="intentionLoading" class="loading-container">
            <el-skeleton :rows="3" animated />
          </div>
          <div v-else class="position-stats-content">
            <el-row :gutter="20">
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value">{{ formatNumber(intentionData?.total || 0) }}</div>
                  <div class="position-stat-label">预约总数</div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value highlight">{{ formatNumber(intentionData?.newCount || 0) }}</div>
                  <div class="position-stat-label">新增（近{{ intentionDays }}天）</div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value success">{{ formatNumber(intentionData?.interested || 0) }}</div>
                  <div class="position-stat-label">感兴趣</div>
                </div>
              </el-col>
              <el-col :xs="24" :sm="12" :md="6">
                <div class="position-stat-item">
                  <div class="position-stat-value">{{ formatNumber(intentionData?.detailView || 0) }}</div>
                  <div class="position-stat-label">查看详情</div>
                </div>
              </el-col>
            </el-row>
            <!-- 趋势图表 -->
            <div v-if="intentionData?.trend?.length" class="trend-chart-container">
              <div class="chart-title">预约增长趋势</div>
              <div ref="intentionChartRef" class="trend-chart"></div>
            </div>
            <el-empty v-else-if="!intentionLoading && intentionData" description="暂无趋势数据" :image-size="80" />
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 职位城市分布统计 -->
    <el-row :gutter="20" class="detail-stats-row">
      <el-col :xs="24">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>职位城市分布统计</span>
              <div class="header-actions">
                <el-button type="text" :icon="Refresh" @click="fetchPositionCityStats" size="small">
                  刷新
                </el-button>
              </div>
            </div>
          </template>
          <div v-if="cityStatsLoading" class="loading-container">
            <el-skeleton :rows="3" animated />
          </div>
          <div v-else class="city-stats-content">
            <div v-if="(cityStatsData?.provinceList?.length || cityStatsData?.cityList?.length)" class="city-map-container">
              <div class="chart-title">职位省份分布地图</div>
              <div ref="cityMapChartRef" class="city-map-chart"></div>
              <div class="city-stats-list">
                <div class="city-stats-title">省份排名（Top 10）</div>
                <el-table :data="(cityStatsData.provinceList || cityStatsData.cityList || []).slice(0, 10)" stripe style="width: 100%">
                  <el-table-column prop="name" label="省份" width="150" />
                  <el-table-column prop="value" label="职位数量" width="120">
                    <template #default="{ row }">
                      <span class="city-count">{{ formatNumber(row.value) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="占比" width="200">
                    <template #default="{ row }">
                      <el-progress 
                        :percentage="getCityPercentage(row.value)" 
                        :color="getProgressColor(row.value)"
                        :stroke-width="8"
                      />
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </div>
            <el-empty v-else-if="!cityStatsLoading && cityStatsData" description="暂无城市统计数据" :image-size="80" />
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
  OfficeBuilding,
  CircleCheck,
  TrendCharts,
  Calendar
} from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const router = useRouter()

// 加载状态
const loading = ref(false)
const jobseekerLoading = ref(false)
const recruiterLoading = ref(false)
const positionLoading = ref(false)
const applicationLoading = ref(false)
const intentionLoading = ref(false)
const cityStatsLoading = ref(false)

// 数据
const overviewData = ref(null)
const jobseekerData = ref(null)
const recruiterData = ref(null)
const positionData = ref(null)
const applicationData = ref(null)
const intentionData = ref(null)
const cityStatsData = ref(null)

// 时间选择
const jobseekerDays = ref(7)
const recruiterDays = ref(7)
const positionDays = ref(7)
const applicationDays = ref(7)
const intentionDays = ref(7)

// 图表引用
const jobseekerChartRef = ref(null)
const recruiterChartRef = ref(null)
const positionChartRef = ref(null)
const roleChartRef = ref(null)
const applicationChartRef = ref(null)
const intentionChartRef = ref(null)
const cityMapChartRef = ref(null)
let jobseekerChart = null
let recruiterChart = null
let positionChart = null
let roleChart = null
let applicationChart = null
let intentionChart = null
let cityMapChart = null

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
    roleChart?.resize()
    applicationChart?.resize()
    intentionChart?.resize()
    cityMapChart?.resize()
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
    console.log('总览数据响应:', res)
    
    // http拦截器已经返回了 {code: 200, message: "...", data: {...}}
    // 所以 res 就是 {code: 200, message: "...", data: {...}}
    console.log('总览数据响应:', res)
    
    // 兼容处理：如果 res 本身就是 data（某些情况下拦截器可能直接返回 data）
    let dashboardData = null
    if (res?.code === 200 && res?.data) {
      dashboardData = res.data
    } else if (res && typeof res === 'object' && res.users !== undefined) {
      // 如果 res 本身就是 dashboard 数据
      dashboardData = res
    } else if (res?.data && typeof res.data === 'object' && res.data.users !== undefined) {
      // 如果 res.data 就是 dashboard 数据
      dashboardData = res.data
    }
    
    if (dashboardData) {
      overviewData.value = dashboardData
      const users = dashboardData.users || {}
      const positions = dashboardData.positions || {}
      
      console.log('解析后的用户数据:', users)
      console.log('解析后的职位数据:', positions)
      
      // 更新总览统计 - 确保转换为数字类型
      overviewStats.value[0].value = users.total != null ? Number(users.total) : 0
      overviewStats.value[1].value = users.jobseekers != null ? Number(users.jobseekers) : 0
      overviewStats.value[2].value = users.recruiters != null ? Number(users.recruiters) : 0
      overviewStats.value[3].value = positions.total != null ? Number(positions.total) : 0
      
      console.log('更新后的统计卡片值:', {
        '总用户数': overviewStats.value[0].value,
        '求职者': overviewStats.value[1].value,
        '招聘者': overviewStats.value[2].value,
        '职位总数': overviewStats.value[3].value
      })
      
      // 渲染用户角色分布饼状图
      nextTick(() => {
        renderRoleChart()
      })
    } else {
      // 处理错误响应或数据为空的情况
      console.warn('数据格式异常，无法解析:', res)
      if (res?.code !== undefined && res.code !== 200) {
        const errorMsg = res.message || res.msg || '获取总览数据失败'
      ElMessage.error(errorMsg)
        console.error('获取总览数据失败:', res)
      } else {
        console.warn('响应数据格式不正确，res:', res)
        ElMessage.warning('数据格式异常，请检查接口返回')
      }
    }
  } catch (error) {
    console.error('获取总览数据失败:', error)
    console.error('错误详情:', error.response)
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
    // http拦截器已经返回了 {code: 200, message: "...", data: {...}}
    if (res?.code === 200 && res?.data) {
      jobseekerData.value = res.data
      // 不覆盖总览统计，总览统计应该使用总览接口的数据
      // 渲染图表
      nextTick(() => {
        setTimeout(() => {
        renderJobseekerChart()
        }, 200)
      })
    } else if (res?.code !== undefined && res.code !== 200) {
      const errorMsg = res.message || res.msg || '获取求职者统计失败'
      ElMessage.error(errorMsg)
      console.error('获取求职者统计失败:', res)
    }
  } catch (error) {
    console.error('获取求职者统计失败:', error)
    const errorMsg = error.response?.data?.message || error.response?.data?.msg || error.message || '获取求职者统计失败'
    ElMessage.error(errorMsg)
  } finally {
    jobseekerLoading.value = false
  }
}

// 获取招聘者统计
const fetchRecruiterStats = async () => {
  try {
    recruiterLoading.value = true
    const res = await adminAPI.getRecruiterStats(recruiterDays.value)
    // http拦截器已经返回了 {code: 200, message: "...", data: {...}}
    if (res?.code === 200 && res?.data) {
      recruiterData.value = res.data
      // 不覆盖总览统计，总览统计应该使用总览接口的数据
      // 渲染图表
      nextTick(() => {
        setTimeout(() => {
        renderRecruiterChart()
        }, 200)
      })
    } else if (res?.code !== undefined && res.code !== 200) {
      const errorMsg = res.message || res.msg || '获取招聘者统计失败'
      ElMessage.error(errorMsg)
      console.error('获取招聘者统计失败:', res)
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
    // http拦截器已经返回了 {code: 200, message: "...", data: {...}}
    if (res?.code === 200 && res?.data) {
      positionData.value = res.data
      // 不覆盖总览统计，总览统计应该使用总览接口的数据
      // 渲染图表
      nextTick(() => {
        renderPositionChart()
      })
    } else if (res?.code !== undefined && res.code !== 200) {
      const errorMsg = res.message || res.msg || '获取职位统计失败'
      ElMessage.error(errorMsg)
      console.error('获取职位统计失败:', res)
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
  console.log('开始渲染求职者图表')
  console.log('jobseekerChartRef.value:', jobseekerChartRef.value)
  console.log('jobseekerData.value:', jobseekerData.value)
  console.log('trend数据:', jobseekerData.value?.trend)
  
  if (!jobseekerChartRef.value) {
    console.warn('求职者图表容器不存在')
    return
  }
  
  if (!jobseekerData.value?.trend?.length) {
    console.warn('求职者趋势数据为空')
    return
  }
  
  // 如果图表已存在，先销毁
  if (jobseekerChart) {
    jobseekerChart.dispose()
    jobseekerChart = null
  }
  
  // 初始化图表
  jobseekerChart = echarts.init(jobseekerChartRef.value)
  
  const trend = jobseekerData.value.trend || []
  const dates = trend.map(item => item.date)
  const counts = trend.map(item => item.count || 0)
  
  console.log('图表数据 - dates:', dates)
  console.log('图表数据 - counts:', counts)
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line',
        lineStyle: {
          color: '#667eea',
          width: 2
        }
      },
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e4e7ed',
      borderWidth: 1,
      textStyle: {
        color: '#333',
        fontSize: 13
      },
      padding: [10, 15],
      borderRadius: 8
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false,
      axisLine: {
        lineStyle: {
          color: '#e4e7ed'
        }
      },
      axisLabel: {
        color: '#666',
        fontSize: 12
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#e4e7ed'
        }
      },
      axisLabel: {
        color: '#666',
        fontSize: 12
      },
      splitLine: {
        lineStyle: {
          color: '#f0f2f5',
          type: 'dashed'
        }
      }
    },
    series: [{
      name: '新增人数',
      type: 'line',
      smooth: true,
      data: counts,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: {
        width: 3,
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 1,
          y2: 0,
          colorStops: [
            { offset: 0, color: '#67C23A' },
            { offset: 1, color: '#85ce61' }
          ]
        }
      },
      itemStyle: {
        color: '#67C23A',
        borderWidth: 2,
        borderColor: '#fff'
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(103, 194, 58, 0.4)' },
            { offset: 1, color: 'rgba(103, 194, 58, 0.05)' }
          ]
        }
      },
      emphasis: {
        focus: 'series',
      itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(103, 194, 58, 0.5)'
        }
      }
    }]
  }
  
  jobseekerChart.setOption(option)
  console.log('求职者图表渲染完成')
  
  // 确保图表自适应大小
  setTimeout(() => {
    jobseekerChart?.resize()
  }, 100)
}

// 渲染招聘者趋势图表
const renderRecruiterChart = () => {
  console.log('开始渲染招聘者图表')
  console.log('recruiterChartRef.value:', recruiterChartRef.value)
  console.log('recruiterData.value:', recruiterData.value)
  console.log('trend数据:', recruiterData.value?.trend)
  
  if (!recruiterChartRef.value) {
    console.warn('招聘者图表容器不存在')
    return
  }
  
  if (!recruiterData.value?.trend?.length) {
    console.warn('招聘者趋势数据为空')
    return
  }
  
  // 如果图表已存在，先销毁
  if (recruiterChart) {
    recruiterChart.dispose()
    recruiterChart = null
  }
  
  // 初始化图表
  recruiterChart = echarts.init(recruiterChartRef.value)
  
  const trend = recruiterData.value.trend || []
  const dates = trend.map(item => item.date)
  const counts = trend.map(item => item.count || 0)
  
  console.log('图表数据 - dates:', dates)
  console.log('图表数据 - counts:', counts)
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line',
        lineStyle: {
          color: '#667eea',
          width: 2
        }
      },
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e4e7ed',
      borderWidth: 1,
      textStyle: {
        color: '#333',
        fontSize: 13
      },
      padding: [10, 15],
      borderRadius: 8
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false,
      axisLine: {
        lineStyle: {
          color: '#e4e7ed'
        }
      },
      axisLabel: {
        color: '#666',
        fontSize: 12
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#e4e7ed'
        }
      },
      axisLabel: {
        color: '#666',
        fontSize: 12
      },
      splitLine: {
        lineStyle: {
          color: '#f0f2f5',
          type: 'dashed'
        }
      }
    },
    series: [{
      name: '新增人数',
      type: 'line',
      smooth: true,
      data: counts,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: {
        width: 3,
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 1,
          y2: 0,
          colorStops: [
            { offset: 0, color: '#E6A23C' },
            { offset: 1, color: '#f0a020' }
          ]
        }
      },
      itemStyle: {
        color: '#E6A23C',
        borderWidth: 2,
        borderColor: '#fff'
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(230, 162, 60, 0.4)' },
            { offset: 1, color: 'rgba(230, 162, 60, 0.05)' }
          ]
        }
      },
      emphasis: {
        focus: 'series',
      itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(230, 162, 60, 0.5)'
        }
      }
    }]
  }
  
  recruiterChart.setOption(option)
  console.log('招聘者图表渲染完成')
  
  // 确保图表自适应大小
  setTimeout(() => {
    recruiterChart?.resize()
  }, 100)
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

// 渲染用户角色分布饼状图
const renderRoleChart = () => {
  if (!roleChartRef.value || !overviewData.value?.users) return
  
  if (!roleChart) {
    roleChart = echarts.init(roleChartRef.value)
  }
  
  const users = overviewData.value.users
  const total = users.total || 0
  const roleJobseekers = users.roleJobseekers || 0
  const roleRecruiters = users.roleRecruiters || 0
  const others = Math.max(0, total - roleJobseekers - roleRecruiters)
  
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      show: false
    },
    series: [
      {
        name: '用户角色分布',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: true,
          formatter: '{b}\n{d}%'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        data: [
          {
            value: roleJobseekers,
            name: '求职者',
            itemStyle: { color: '#67C23A' }
          },
          {
            value: roleRecruiters,
            name: '招聘者',
            itemStyle: { color: '#E6A23C' }
          },
          {
            value: others,
            name: '其他',
            itemStyle: { color: '#909399' }
          }
        ]
      }
    ]
  }
  
  roleChart.setOption(option)
}

// 获取求职申请统计
const fetchApplicationStats = async () => {
  try {
    applicationLoading.value = true
    const res = await adminAPI.getApplicationStats(applicationDays.value)
    // http拦截器已经返回了 {code: 200, message: "...", data: {...}}
    if (res?.code === 200 && res?.data) {
      applicationData.value = res.data
      console.log('申请统计数据:', res.data)
      console.log('申请趋势数据:', res.data.trend)
      // 渲染图表 - 使用延迟确保DOM已渲染
      nextTick(() => {
        setTimeout(() => {
          renderApplicationChart()
        }, 200)
      })
    } else if (res?.code !== undefined && res.code !== 200) {
      const errorMsg = res.message || res.msg || '获取求职申请统计失败'
      ElMessage.error(errorMsg)
      console.error('获取求职申请统计失败:', res)
    }
  } catch (error) {
    console.error('获取求职申请统计失败:', error)
    const errorMsg = error.response?.data?.message || error.response?.data?.msg || error.message || '获取求职申请统计失败'
    ElMessage.error(errorMsg)
  } finally {
    applicationLoading.value = false
  }
}

// 获取企业人才预约统计
const fetchIntentionStats = async () => {
  try {
    intentionLoading.value = true
    const res = await adminAPI.getTalentIntentionStats(intentionDays.value)
    // http拦截器已经返回了 {code: 200, message: "...", data: {...}}
    if (res?.code === 200 && res?.data) {
      intentionData.value = res.data
      console.log('预约统计数据:', res.data)
      console.log('预约趋势数据:', res.data.trend)
      // 渲染图表 - 使用延迟确保DOM已渲染
      nextTick(() => {
        setTimeout(() => {
          renderIntentionChart()
        }, 200)
      })
    } else if (res?.code !== undefined && res.code !== 200) {
      const errorMsg = res.message || res.msg || '获取企业人才预约统计失败'
      ElMessage.error(errorMsg)
      console.error('获取企业人才预约统计失败:', res)
    }
  } catch (error) {
    console.error('获取企业人才预约统计失败:', error)
    const errorMsg = error.response?.data?.message || error.response?.data?.msg || error.message || '获取企业人才预约统计失败'
    ElMessage.error(errorMsg)
  } finally {
    intentionLoading.value = false
  }
}

// 渲染求职申请趋势图表
const renderApplicationChart = () => {
  console.log('开始渲染申请图表')
  console.log('applicationChartRef.value:', applicationChartRef.value)
  console.log('applicationData.value:', applicationData.value)
  console.log('trend数据:', applicationData.value?.trend)
  
  if (!applicationChartRef.value) {
    console.warn('申请图表容器不存在')
    return
  }
  
  if (!applicationData.value?.trend?.length) {
    console.warn('申请趋势数据为空')
    return
  }
  
  // 如果图表已存在，先销毁
  if (applicationChart) {
    applicationChart.dispose()
    applicationChart = null
  }
  
  // 初始化图表
  applicationChart = echarts.init(applicationChartRef.value)
  
  const trend = applicationData.value.trend || []
  const dates = trend.map(item => item.date)
  const counts = trend.map(item => item.count || 0)
  
  console.log('图表数据 - dates:', dates)
  console.log('图表数据 - counts:', counts)
  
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
      name: '新增申请',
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
            { offset: 0, color: 'rgba(64, 158, 255, 0.3)' },
            { offset: 1, color: 'rgba(64, 158, 255, 0.1)' }
          ]
        }
      },
      lineStyle: {
        color: '#409EFF'
      },
      itemStyle: {
        color: '#409EFF'
      }
    }]
  }
  
  applicationChart.setOption(option)
  console.log('申请图表渲染完成')
  
  // 确保图表自适应大小
  setTimeout(() => {
    applicationChart?.resize()
  }, 100)
}

// 渲染企业人才预约趋势图表
const renderIntentionChart = () => {
  console.log('开始渲染预约图表')
  console.log('intentionChartRef.value:', intentionChartRef.value)
  console.log('intentionData.value:', intentionData.value)
  console.log('trend数据:', intentionData.value?.trend)
  
  if (!intentionChartRef.value) {
    console.warn('预约图表容器不存在')
    return
  }
  
  if (!intentionData.value?.trend?.length) {
    console.warn('预约趋势数据为空')
    return
  }
  
  // 如果图表已存在，先销毁
  if (intentionChart) {
    intentionChart.dispose()
    intentionChart = null
  }
  
  // 初始化图表
  intentionChart = echarts.init(intentionChartRef.value)
  
  const trend = intentionData.value.trend || []
  const dates = trend.map(item => item.date)
  const counts = trend.map(item => item.count || 0)
  
  console.log('图表数据 - dates:', dates)
  console.log('图表数据 - counts:', counts)
  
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
      name: '新增预约',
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
  
  intentionChart.setOption(option)
  console.log('预约图表渲染完成')
  
  // 确保图表自适应大小
  setTimeout(() => {
    intentionChart?.resize()
  }, 100)
}

// 获取职位城市统计
const fetchPositionCityStats = async () => {
  try {
    cityStatsLoading.value = true
    const res = await adminAPI.getPositionCityStats()
    if (res?.code === 200 && res?.data) {
      cityStatsData.value = res.data
      console.log('城市统计数据:', res.data)
      // 渲染地图图表
      nextTick(() => {
        setTimeout(() => {
          renderCityMapChart()
        }, 200)
      })
    } else if (res?.code !== undefined && res.code !== 200) {
      const errorMsg = res.message || res.msg || '获取职位城市统计失败'
      ElMessage.error(errorMsg)
      console.error('获取职位城市统计失败:', res)
    }
  } catch (error) {
    console.error('获取职位城市统计失败:', error)
    const errorMsg = error.response?.data?.message || error.response?.data?.msg || error.message || '获取职位城市统计失败'
    ElMessage.error(errorMsg)
  } finally {
    cityStatsLoading.value = false
  }
}

// 渲染城市分布地图（使用柱状图展示省份统计）
const renderCityMapChart = () => {
  console.log('开始渲染城市地图')
  console.log('cityMapChartRef.value:', cityMapChartRef.value)
  console.log('cityStatsData.value:', cityStatsData.value)
  
  if (!cityMapChartRef.value) {
    console.warn('城市地图容器不存在')
    return
  }
  
  // 优先使用省份数据，如果没有则使用城市数据
  const dataList = cityStatsData.value?.provinceList || cityStatsData.value?.cityList || []
  
  if (!dataList.length) {
    console.warn('城市统计数据为空')
    return
  }
  
  // 如果图表已存在，先销毁
  if (cityMapChart) {
    cityMapChart.dispose()
    cityMapChart = null
  }
  
  // 初始化图表
  cityMapChart = echarts.init(cityMapChartRef.value)
  
  const top10 = dataList.slice(0, 10) // 取前10名
  const chartTitle = cityStatsData.value?.provinceList ? '职位省份分布（Top 10）' : '职位城市分布（Top 10）'
  
  const option = {
    title: {
      text: chartTitle,
      left: 'center',
      textStyle: {
        fontSize: 16,
        fontWeight: 'bold'
      }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: function(params) {
        const param = params[0]
        return `${param.name}<br/>职位数量: ${param.value}`
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: top10.map(item => item.name),
      axisLabel: {
        rotate: 45,
        interval: 0
      }
    },
    yAxis: {
      type: 'value',
      name: '职位数量'
    },
    series: [{
      name: '职位数量',
      type: 'bar',
      data: top10.map(item => item.value),
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' }
        ])
      },
      label: {
        show: true,
        position: 'top',
        formatter: '{c}'
      },
      emphasis: {
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#2378f7' },
            { offset: 0.7, color: '#2378f7' },
            { offset: 1, color: '#83bff6' }
          ])
        }
      }
    }]
  }
  
  cityMapChart.setOption(option)
  console.log('城市地图渲染完成')
  
  // 确保图表自适应大小
  setTimeout(() => {
    cityMapChart?.resize()
  }, 100)
}

// 计算城市占比
const getCityPercentage = (value) => {
  const dataList = cityStatsData.value?.provinceList || cityStatsData.value?.cityList || []
  if (!dataList.length) return 0
  const total = dataList.reduce((sum, item) => sum + (item.value || 0), 0)
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

// 获取进度条颜色
const getProgressColor = (value) => {
  const dataList = cityStatsData.value?.provinceList || cityStatsData.value?.cityList || []
  if (!dataList.length) return '#409EFF'
  const maxValue = Math.max(...dataList.map(item => item.value || 0))
  const percentage = (value / maxValue) * 100
  if (percentage >= 70) return '#67C23A'
  if (percentage >= 40) return '#E6A23C'
  return '#409EFF'
}

// 刷新所有数据
const refreshAllData = async () => {
  loading.value = true
  try {
    await Promise.all([
      fetchOverviewDashboard(),
      fetchJobseekerStats(),
      fetchRecruiterStats(),
      fetchPositionStats(),
      fetchApplicationStats(),
      fetchIntentionStats(),
      fetchPositionCityStats()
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
  fetchApplicationStats()
  fetchIntentionStats()
  fetchPositionCityStats()
  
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
  if (roleChart) {
    roleChart.dispose()
    roleChart = null
  }
  if (applicationChart) {
    applicationChart.dispose()
    applicationChart = null
  }
  if (intentionChart) {
    intentionChart.dispose()
    intentionChart = null
  }
  if (cityMapChart) {
    cityMapChart.dispose()
    cityMapChart = null
  }
})
</script>

<style lang="scss" scoped>
.admin-dashboard {
  padding: 24px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
  
  .dashboard-header {
    margin-bottom: 24px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
    
    :deep(.el-card__body) {
      padding: 24px;
    }
    
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    
    h2 {
      margin: 0 0 8px 0;
        font-size: 28px;
        font-weight: 700;
        color: #fff;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    
    p {
      margin: 0;
        color: rgba(255, 255, 255, 0.9);
        font-size: 15px;
      }
      
      .el-button {
        background: rgba(255, 255, 255, 0.2);
        border-color: rgba(255, 255, 255, 0.3);
        color: #fff;
        backdrop-filter: blur(10px);
        
        &:hover {
          background: rgba(255, 255, 255, 0.3);
          border-color: rgba(255, 255, 255, 0.5);
        }
      }
    }
  }

  .stats-row {
    margin-bottom: 24px;

    .stat-card {
      border: none;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;
      background: #fff;
      
      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
      }
      
      :deep(.el-card__body) {
        padding: 24px;
      }
      
      .stat-content {
        display: flex;
        align-items: center;
        gap: 20px;

        .stat-icon {
          width: 72px;
          height: 72px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          position: relative;
          
          &::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: 16px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, transparent 100%);
          }
        }

        .stat-info {
          flex: 1;
          min-width: 0;

          .stat-value {
            font-size: 36px;
            font-weight: 700;
            color: #1a1a1a;
            line-height: 1.2;
            margin-bottom: 8px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          .stat-title {
            font-size: 15px;
            color: #666;
            margin-bottom: 6px;
            font-weight: 500;
          }
          
          .stat-trend {
            font-size: 13px;
            display: flex;
            align-items: center;
            gap: 4px;
            font-weight: 600;
            padding: 4px 8px;
            border-radius: 6px;
            background: rgba(103, 194, 58, 0.1);
            
            &.trend-up {
              color: #67C23A;
            }
            
            &.trend-down {
              color: #F56C6C;
              background: rgba(245, 108, 108, 0.1);
            }
          }
        }
      }
    }
  }

  .user-role-row {
    margin-bottom: 24px;
    
    :deep(.el-card) {
      border: none;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      background: #fff;
    }
    
    :deep(.el-card__header) {
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      border-bottom: 2px solid #e4e7ed;
      padding: 16px 20px;
      
      .card-header {
        font-size: 18px;
        font-weight: 600;
        color: #333;
      }
    }
    
    .role-distribution {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      
      .role-chart {
        width: 100%;
        height: 400px;
      }
      
      .role-legend {
        margin-top: 24px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 24px;
        padding: 16px;
        background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
        border-radius: 12px;
        width: 100%;
        
        .legend-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 16px;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          transition: all 0.3s;
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          }
          
          .legend-color {
            width: 20px;
            height: 20px;
            border-radius: 6px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          
          .legend-label {
            font-size: 15px;
            color: #333;
            font-weight: 500;
          }
        }
      }
    }
    
    .company-stats {
      padding: 20px;
      
      .company-stat-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
        margin-bottom: 24px;
        
        .company-stat-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: linear-gradient(135deg, #fafbfc 0%, #f5f7fa 100%);
          border-radius: 12px;
          transition: all 0.3s;
          border: 2px solid transparent;
          
          &:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
            border-color: #e4e7ed;
          }
          
          .company-stat-icon {
            width: 56px;
            height: 56px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            flex-shrink: 0;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          }
          
          .company-stat-content {
            flex: 1;
            min-width: 0;
            
            .company-stat-value {
              font-size: 24px;
              font-weight: 700;
              color: #1a1a1a;
              line-height: 1.2;
              margin-bottom: 4px;
              
              &.highlight {
                background: linear-gradient(135deg, #409EFF 0%, #66b1ff 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
              }
              
              &.success {
                color: #67C23A;
              }
            }
            
            .company-stat-label {
              font-size: 13px;
              color: #666;
              font-weight: 500;
            }
          }
        }
      }
      
      .today-stats {
        padding: 16px;
        background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
        border-radius: 12px;
        
        .today-stats-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 600;
          color: #333;
          margin-bottom: 12px;
          
          .el-icon {
            color: #409EFF;
          }
        }
        
        .today-stats-content {
          display: flex;
          justify-content: space-around;
          gap: 16px;
          
          .today-stat-item {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 12px;
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            
            .today-stat-label {
              font-size: 13px;
              color: #999;
              margin-bottom: 8px;
            }
            
            .today-stat-value {
              font-size: 20px;
              font-weight: 700;
              color: #409EFF;
            }
          }
        }
      }
    }
  }

  .detail-stats-row,
  .position-stats-row {
    margin-bottom: 24px;

    :deep(.el-card) {
      border: none;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      background: #fff;
      transition: all 0.3s;
      
      &:hover {
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
      }
    }
    
    :deep(.el-card__header) {
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      border-bottom: 2px solid #e4e7ed;
      padding: 16px 20px;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 18px;
      font-weight: 600;
      color: #333;
      
      .header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        
        .el-select {
          :deep(.el-input__inner) {
            border-radius: 8px;
          }
        }
        
        .el-button {
          border-radius: 8px;
        }
      }
    }

    .loading-container {
      padding: 30px;
    }

    .detail-stats {
      padding: 8px;
      
      :deep(.el-descriptions) {
        .el-descriptions__label {
        font-weight: 600;
          color: #555;
        }
        
        .el-descriptions__content {
          .stat-number {
            font-size: 22px;
            font-weight: 700;
            color: #1a1a1a;

        &.highlight {
          color: #409EFF;
              background: linear-gradient(135deg, #409EFF 0%, #66b1ff 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
        }

        &.warning {
          color: #E6A23C;
        }
        
        &.success {
          color: #67C23A;
        }
      }
      
      .stat-desc {
            font-size: 13px;
        color: #999;
            margin-left: 10px;
            font-style: italic;
          }
        }
      }
      
      .trend-chart-container {
        margin-top: 24px;
        padding-top: 24px;
        border-top: 2px solid #f0f2f5;
        background: linear-gradient(135deg, #fafbfc 0%, #f5f7fa 100%);
        border-radius: 12px;
        padding: 20px;
        
        .chart-title {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          
          &::before {
            content: '';
            width: 4px;
            height: 16px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 2px;
            margin-right: 8px;
          }
        }
        
        .trend-chart {
          width: 100%;
          height: 220px;
          border-radius: 8px;
        }
      }
    }
    
    .position-stats-content {
      padding: 8px;
      
      .position-stat-item {
        text-align: center;
        padding: 28px 20px;
        background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
        border-radius: 12px;
        margin-bottom: 16px;
        transition: all 0.3s;
        border: 2px solid transparent;
        
        &:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          border-color: #e4e7ed;
        }
        
        .position-stat-value {
          font-size: 36px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 10px;
          
          &.highlight {
            background: linear-gradient(135deg, #409EFF 0%, #66b1ff 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          &.warning {
            color: #E6A23C;
          }
          
          &.success {
            color: #67C23A;
          }
        }
        
        .position-stat-label {
          font-size: 15px;
          color: #666;
          font-weight: 500;
        }
      }
      
      .trend-chart-container {
        margin-top: 24px;
        padding-top: 24px;
        border-top: 2px solid #f0f2f5;
        background: linear-gradient(135deg, #fafbfc 0%, #f5f7fa 100%);
        border-radius: 12px;
        padding: 20px;
        
        .chart-title {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          
          &::before {
            content: '';
            width: 4px;
            height: 16px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 2px;
            margin-right: 8px;
          }
        }
        
        .trend-chart {
          width: 100%;
          height: 280px;
          border-radius: 8px;
        }
      }
    }
    
    .city-stats-content {
      padding: 8px;
      
      .city-map-container {
        .chart-title {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          
          &::before {
            content: '';
            width: 4px;
            height: 16px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 2px;
            margin-right: 8px;
          }
        }
        
        .city-map-chart {
          width: 100%;
          height: 500px;
          margin-bottom: 24px;
          border-radius: 12px;
          background: linear-gradient(135deg, #fafbfc 0%, #f5f7fa 100%);
          padding: 16px;
        }
        
        .city-stats-list {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 2px solid #f0f2f5;
          background: linear-gradient(135deg, #fafbfc 0%, #f5f7fa 100%);
          border-radius: 12px;
          padding: 20px;
          
          .city-stats-title {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin-bottom: 16px;
            display: flex;
            align-items: center;
            
            &::before {
              content: '';
              width: 4px;
              height: 16px;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              border-radius: 2px;
              margin-right: 8px;
            }
          }
          
          :deep(.el-table) {
            border-radius: 8px;
            overflow: hidden;
            
            .el-table__header {
              background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
            }
          }
          
          .city-count {
            font-weight: 700;
            font-size: 16px;
            background: linear-gradient(135deg, #409EFF 0%, #66b1ff 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
        }
      }
    }
  }

  .quick-actions-row {
    margin-bottom: 24px;
    
    .action-card {
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      border: none;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      background: #fff;
      overflow: hidden;
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        transform: scaleX(0);
        transition: transform 0.3s;
      }

      &:hover {
        transform: translateY(-6px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
        
        &::before {
          transform: scaleX(1);
        }
      }

      :deep(.el-card__body) {
        padding: 24px;
      }

      .action-content {
        display: flex;
        align-items: center;
        gap: 20px;

        .el-icon {
          font-size: 36px;
          transition: transform 0.3s;
        }
        
        &:hover .el-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .action-info {
          flex: 1;

          .action-title {
            font-size: 17px;
            font-weight: 600;
            color: #333;
            margin-bottom: 6px;
          }

          .action-desc {
            font-size: 13px;
            color: #666;
            line-height: 1.5;
          }
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .admin-dashboard {
    padding: 12px;
    background: #f5f7fa;
    
    .dashboard-header {
      .header-content {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
        
        h2 {
          font-size: 24px;
        }
      }
    }
    
    .stats-row {
      .stat-card {
        :deep(.el-card__body) {
          padding: 16px;
        }
        
        .stat-content {
          gap: 12px;
          
          .stat-icon {
            width: 56px;
            height: 56px;
          }
          
          .stat-info {
            .stat-value {
              font-size: 28px;
            }
            
            .stat-title {
              font-size: 13px;
            }
          }
        }
      }
    }
    
    .user-role-row {
      .role-distribution {
        padding: 12px;
        
        .role-chart {
          height: 300px;
        }
        
        .role-legend {
          gap: 12px;
          padding: 12px;
          
          .legend-item {
            padding: 6px 12px;
            
            .legend-label {
              font-size: 13px;
            }
          }
        }
      }
    }
    
    .detail-stats-row,
    .position-stats-row {
      :deep(.el-card__header) {
        padding: 12px 16px;
      }
      
      .card-header {
        font-size: 16px;
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
      }
      
      .position-stats-content {
        .position-stat-item {
          padding: 20px 16px;
          
          .position-stat-value {
            font-size: 28px;
          }
        }
      }
      
      .city-stats-content {
        .city-map-container {
          .city-map-chart {
            height: 400px;
            padding: 12px;
          }
        }
      }
    }
  }
}
</style>
