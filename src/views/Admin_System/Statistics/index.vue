<template>
  <div class="statistics-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>统计分析</span>
          <el-button type="primary" @click="refreshAllData">刷新数据</el-button>
        </div>
      </template>
      
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <!-- 趋势分析 -->
        <el-tab-pane label="趋势分析" name="trend">
          <el-row :gutter="20">
            <el-col :span="24">
              <el-card shadow="hover">
                <template #header>
                  <div class="card-header">
                    <span>用户注册趋势</span>
                    <div>
                      <el-date-picker
                        v-model="userTrendDateRange"
                        type="daterange"
                        range-separator="至"
                        start-placeholder="开始日期"
                        end-placeholder="结束日期"
                        format="YYYY-MM-DD"
                        value-format="YYYY-MM-DD"
                        style="width: 240px; margin-right: 12px;"
                      />
                      <el-select v-model="userTrendGranularity" style="width: 120px; margin-right: 12px;">
                        <el-option label="按天" value="day" />
                        <el-option label="按周" value="week" />
                        <el-option label="按月" value="month" />
                      </el-select>
                      <el-button type="primary" size="small" @click="fetchUserRegisterTrend">查询</el-button>
                    </div>
                  </div>
                </template>
                <div v-loading="userTrendLoading" ref="userTrendChartRef" style="width: 100%; height: 400px;"></div>
              </el-card>
            </el-col>
            
            <el-col :span="24" style="margin-top: 20px;">
              <el-card shadow="hover">
                <template #header>
                  <div class="card-header">
                    <span>职位发布趋势</span>
                    <div>
                      <el-date-picker
                        v-model="positionTrendDateRange"
                        type="daterange"
                        range-separator="至"
                        start-placeholder="开始日期"
                        end-placeholder="结束日期"
                        format="YYYY-MM-DD"
                        value-format="YYYY-MM-DD"
                        style="width: 240px; margin-right: 12px;"
                      />
                      <el-select v-model="positionTrendGranularity" style="width: 120px; margin-right: 12px;">
                        <el-option label="按天" value="day" />
                        <el-option label="按周" value="week" />
                        <el-option label="按月" value="month" />
                      </el-select>
                      <el-button type="primary" size="small" @click="fetchPositionPublishTrend">查询</el-button>
                    </div>
                  </div>
                </template>
                <div v-loading="positionTrendLoading" ref="positionTrendChartRef" style="width: 100%; height: 400px;"></div>
              </el-card>
            </el-col>
            
            <el-col :span="24" style="margin-top: 20px;">
              <el-card shadow="hover">
                <template #header>
                  <div class="card-header">
                    <span>申请趋势</span>
                    <div>
                      <el-date-picker
                        v-model="applicationTrendDateRange"
                        type="daterange"
                        range-separator="至"
                        start-placeholder="开始日期"
                        end-placeholder="结束日期"
                        format="YYYY-MM-DD"
                        value-format="YYYY-MM-DD"
                        style="width: 240px; margin-right: 12px;"
                      />
                      <el-select v-model="applicationTrendGranularity" style="width: 120px; margin-right: 12px;">
                        <el-option label="按天" value="day" />
                        <el-option label="按周" value="week" />
                        <el-option label="按月" value="month" />
                      </el-select>
                      <el-button type="primary" size="small" @click="fetchApplicationTrend">查询</el-button>
                    </div>
                  </div>
                </template>
                <div v-loading="applicationTrendLoading" ref="applicationTrendChartRef" style="width: 100%; height: 400px;"></div>
              </el-card>
            </el-col>
          </el-row>
        </el-tab-pane>

        <!-- 分布统计 -->
        <el-tab-pane label="分布统计" name="distribution">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-card shadow="hover" v-loading="industryLoading">
                <template #header>
                  <span>行业分布</span>
                </template>
                <div ref="industryChartRef" style="width: 100%; height: 400px;"></div>
              </el-card>
            </el-col>
            
            <el-col :span="12">
              <el-card shadow="hover" v-loading="regionLoading">
                <template #header>
                  <span>地区分布</span>
                </template>
                <div ref="regionChartRef" style="width: 100%; height: 400px;"></div>
              </el-card>
            </el-col>
          </el-row>
        </el-tab-pane>

        <!-- 活跃度统计 -->
        <el-tab-pane label="活跃度统计" name="activity">
          <el-card v-loading="activityLoading">
            <template #header>
              <div class="card-header">
                <span>活跃度统计</span>
                <div>
                  <el-date-picker
                    v-model="activityDateRange"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                    format="YYYY-MM-DD"
                    value-format="YYYY-MM-DD"
                    style="width: 240px; margin-right: 12px;"
                  />
                  <el-button type="primary" size="small" @click="fetchActivityStatistics">查询</el-button>
                </div>
              </div>
            </template>
            
            <el-row :gutter="20">
              <el-col :span="6">
                <el-statistic title="活跃用户数" :value="activityStats.activeUsers || 0" />
              </el-col>
              <el-col :span="6">
                <el-statistic title="活跃企业数" :value="activityStats.activeCompanies || 0" />
              </el-col>
              <el-col :span="6">
                <el-statistic title="日均活跃用户" :value="activityStats.dailyActiveUsers || 0" />
              </el-col>
              <el-col :span="6">
                <el-statistic title="日均活跃企业" :value="activityStats.dailyActiveCompanies || 0" />
              </el-col>
            </el-row>
            
            <el-row :gutter="20" style="margin-top: 20px;">
              <el-col :span="24">
                <el-card shadow="hover">
                  <template #header>
                    <span>活跃度趋势</span>
                  </template>
                  <div ref="activityChartRef" style="width: 100%; height: 400px;"></div>
                </el-card>
              </el-col>
            </el-row>
          </el-card>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { adminAPI } from '@/apis/admin'
import { handleApiError } from '@/utils/errorHandler'
import * as echarts from 'echarts'

const activeTab = ref('trend')

// 图表引用
const userTrendChartRef = ref(null)
const positionTrendChartRef = ref(null)
const applicationTrendChartRef = ref(null)
const industryChartRef = ref(null)
const regionChartRef = ref(null)
const activityChartRef = ref(null)

// 图表实例
let userTrendChart = null
let positionTrendChart = null
let applicationTrendChart = null
let industryChart = null
let regionChart = null
let activityChart = null

// 用户注册趋势
const userTrendLoading = ref(false)
const userTrendDateRange = ref([])
const userTrendGranularity = ref('day')
const userTrendData = ref({})

// 职位发布趋势
const positionTrendLoading = ref(false)
const positionTrendDateRange = ref([])
const positionTrendGranularity = ref('day')
const positionTrendData = ref({})

// 申请趋势
const applicationTrendLoading = ref(false)
const applicationTrendDateRange = ref([])
const applicationTrendGranularity = ref('day')
const applicationTrendData = ref({})

// 行业分布
const industryLoading = ref(false)
const industryData = ref({})

// 地区分布
const regionLoading = ref(false)
const regionData = ref({})

// 活跃度统计
const activityLoading = ref(false)
const activityDateRange = ref([])
const activityStats = ref({})

// 图表resize处理
let resizeTimer = null
const handleChartResize = () => {
  if (resizeTimer) {
    clearTimeout(resizeTimer)
  }
  resizeTimer = setTimeout(() => {
    userTrendChart?.resize()
    positionTrendChart?.resize()
    applicationTrendChart?.resize()
    industryChart?.resize()
    regionChart?.resize()
    activityChart?.resize()
  }, 100)
}

// 标签页切换
const handleTabChange = (tab) => {
  nextTick(() => {
    if (tab === 'trend') {
      if (!userTrendChart && userTrendChartRef.value) {
        initUserTrendChart()
      }
      if (!positionTrendChart && positionTrendChartRef.value) {
        initPositionTrendChart()
      }
      if (!applicationTrendChart && applicationTrendChartRef.value) {
        initApplicationTrendChart()
      }
    } else if (tab === 'distribution') {
      if (!industryChart && industryChartRef.value) {
        initIndustryChart()
      }
      if (!regionChart && regionChartRef.value) {
        initRegionChart()
      }
    } else if (tab === 'activity') {
      if (!activityChart && activityChartRef.value) {
        initActivityChart()
      }
    }
  })
}

// 初始化用户注册趋势图表
const initUserTrendChart = () => {
  if (!userTrendChartRef.value) return
  userTrendChart = echarts.init(userTrendChartRef.value)
  renderUserTrendChart()
}

// 渲染用户注册趋势图表
const renderUserTrendChart = () => {
  if (!userTrendChart) return
  
  const dates = Object.keys(userTrendData.value.trend || {}).sort()
  const values = dates.map(date => userTrendData.value.trend[date] || 0)
  
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false
    },
    yAxis: {
      type: 'value',
      name: '注册人数'
    },
    series: [{
      data: values,
      type: 'line',
      smooth: true,
      areaStyle: {},
      itemStyle: {
        color: '#409EFF'
      }
    }]
  }
  
  userTrendChart.setOption(option)
}

// 获取用户注册趋势
const fetchUserRegisterTrend = async () => {
  try {
    userTrendLoading.value = true
    const params = {
      granularity: userTrendGranularity.value
    }
    if (userTrendDateRange.value && userTrendDateRange.value.length === 2) {
      params.startDate = userTrendDateRange.value[0]
      params.endDate = userTrendDateRange.value[1]
    }
    const res = await adminAPI.getUserRegisterTrend(params)
    if (res.code === 200 && res.data) {
      userTrendData.value = res.data
      renderUserTrendChart()
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取用户注册趋势失败' })
  } finally {
    userTrendLoading.value = false
  }
}

// 初始化职位发布趋势图表
const initPositionTrendChart = () => {
  if (!positionTrendChartRef.value) return
  positionTrendChart = echarts.init(positionTrendChartRef.value)
  renderPositionTrendChart()
}

// 渲染职位发布趋势图表
const renderPositionTrendChart = () => {
  if (!positionTrendChart) return
  
  const dates = Object.keys(positionTrendData.value.trend || {}).sort()
  const values = dates.map(date => positionTrendData.value.trend[date] || 0)
  
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false
    },
    yAxis: {
      type: 'value',
      name: '发布数量'
    },
    series: [{
      data: values,
      type: 'line',
      smooth: true,
      areaStyle: {},
      itemStyle: {
        color: '#67C23A'
      }
    }]
  }
  
  positionTrendChart.setOption(option)
}

// 获取职位发布趋势
const fetchPositionPublishTrend = async () => {
  try {
    positionTrendLoading.value = true
    const params = {
      granularity: positionTrendGranularity.value
    }
    if (positionTrendDateRange.value && positionTrendDateRange.value.length === 2) {
      params.startDate = positionTrendDateRange.value[0]
      params.endDate = positionTrendDateRange.value[1]
    }
    const res = await adminAPI.getPositionPublishTrend(params)
    if (res.code === 200 && res.data) {
      positionTrendData.value = res.data
      renderPositionTrendChart()
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取职位发布趋势失败' })
  } finally {
    positionTrendLoading.value = false
  }
}

// 初始化申请趋势图表
const initApplicationTrendChart = () => {
  if (!applicationTrendChartRef.value) return
  applicationTrendChart = echarts.init(applicationTrendChartRef.value)
  renderApplicationTrendChart()
}

// 渲染申请趋势图表
const renderApplicationTrendChart = () => {
  if (!applicationTrendChart) return
  
  const dates = Object.keys(applicationTrendData.value.trend || {}).sort()
  const values = dates.map(date => applicationTrendData.value.trend[date] || 0)
  
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false
    },
    yAxis: {
      type: 'value',
      name: '申请数量'
    },
    series: [{
      data: values,
      type: 'line',
      smooth: true,
      areaStyle: {},
      itemStyle: {
        color: '#E6A23C'
      }
    }]
  }
  
  applicationTrendChart.setOption(option)
}

// 获取申请趋势
const fetchApplicationTrend = async () => {
  try {
    applicationTrendLoading.value = true
    const params = {
      granularity: applicationTrendGranularity.value
    }
    if (applicationTrendDateRange.value && applicationTrendDateRange.value.length === 2) {
      params.startDate = applicationTrendDateRange.value[0]
      params.endDate = applicationTrendDateRange.value[1]
    }
    const res = await adminAPI.getApplicationTrend(params)
    if (res.code === 200 && res.data) {
      applicationTrendData.value = res.data
      renderApplicationTrendChart()
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取申请趋势失败' })
  } finally {
    applicationTrendLoading.value = false
  }
}

// 初始化行业分布图表
const initIndustryChart = () => {
  if (!industryChartRef.value) return
  industryChart = echarts.init(industryChartRef.value)
  renderIndustryChart()
}

// 渲染行业分布图表
const renderIndustryChart = () => {
  if (!industryChart) return
  
  const distribution = industryData.value.distribution || {}
  const data = Object.entries(distribution).map(([name, value]) => ({
    name,
    value
  }))
  
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [{
      name: '行业分布',
      type: 'pie',
      radius: '50%',
      data: data,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  }
  
  industryChart.setOption(option)
}

// 获取行业分布
const fetchIndustryDistribution = async () => {
  try {
    industryLoading.value = true
    const res = await adminAPI.getIndustryDistribution()
    if (res.code === 200 && res.data) {
      industryData.value = res.data
      renderIndustryChart()
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取行业分布失败' })
  } finally {
    industryLoading.value = false
  }
}

// 初始化地区分布图表
const initRegionChart = () => {
  if (!regionChartRef.value) return
  regionChart = echarts.init(regionChartRef.value)
  renderRegionChart()
}

// 渲染地区分布图表
const renderRegionChart = () => {
  if (!regionChart) return
  
  const distribution = regionData.value.distribution || {}
  const data = Object.entries(distribution).map(([name, value]) => ({
    name,
    value
  }))
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    xAxis: {
      type: 'category',
      data: data.map(item => item.name),
      axisLabel: {
        rotate: 45
      }
    },
    yAxis: {
      type: 'value',
      name: '数量'
    },
    series: [{
      data: data.map(item => item.value),
      type: 'bar',
      itemStyle: {
        color: '#409EFF'
      }
    }]
  }
  
  regionChart.setOption(option)
}

// 获取地区分布
const fetchRegionDistribution = async () => {
  try {
    regionLoading.value = true
    const res = await adminAPI.getRegionDistribution()
    if (res.code === 200 && res.data) {
      regionData.value = res.data
      renderRegionChart()
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取地区分布失败' })
  } finally {
    regionLoading.value = false
  }
}

// 初始化活跃度图表
const initActivityChart = () => {
  if (!activityChartRef.value) return
  activityChart = echarts.init(activityChartRef.value)
  renderActivityChart()
}

// 渲染活跃度图表
const renderActivityChart = () => {
  if (!activityChart) return
  
  const trend = activityStats.value.trend || {}
  const dates = Object.keys(trend).sort()
  const userValues = dates.map(date => trend[date]?.activeUsers || 0)
  const companyValues = dates.map(date => trend[date]?.activeCompanies || 0)
  
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['活跃用户', '活跃企业']
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: false
    },
    yAxis: {
      type: 'value',
      name: '数量'
    },
    series: [
      {
        name: '活跃用户',
        type: 'line',
        data: userValues,
        smooth: true,
        itemStyle: { color: '#409EFF' }
      },
      {
        name: '活跃企业',
        type: 'line',
        data: companyValues,
        smooth: true,
        itemStyle: { color: '#67C23A' }
      }
    ]
  }
  
  activityChart.setOption(option)
}

// 获取活跃度统计
const fetchActivityStatistics = async () => {
  try {
    activityLoading.value = true
    const params = {}
    if (activityDateRange.value && activityDateRange.value.length === 2) {
      params.startDate = activityDateRange.value[0]
      params.endDate = activityDateRange.value[1]
    }
    const res = await adminAPI.getActivityStatistics(params)
    if (res.code === 200 && res.data) {
      activityStats.value = res.data
      renderActivityChart()
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取活跃度统计失败' })
  } finally {
    activityLoading.value = false
  }
}

// 刷新所有数据
const refreshAllData = () => {
  if (activeTab.value === 'trend') {
    fetchUserRegisterTrend()
    fetchPositionPublishTrend()
    fetchApplicationTrend()
  } else if (activeTab.value === 'distribution') {
    fetchIndustryDistribution()
    fetchRegionDistribution()
  } else if (activeTab.value === 'activity') {
    fetchActivityStatistics()
  }
}

onMounted(() => {
  // 初始化默认数据
  fetchUserRegisterTrend()
  fetchIndustryDistribution()
  fetchRegionDistribution()
  fetchActivityStatistics()
  
  // 添加resize监听
  window.addEventListener('resize', handleChartResize)
})

onBeforeUnmount(() => {
  // 移除resize监听
  window.removeEventListener('resize', handleChartResize)
  
  // 清理定时器
  if (resizeTimer) {
    clearTimeout(resizeTimer)
  }
  
  // 销毁图表实例
  userTrendChart?.dispose()
  positionTrendChart?.dispose()
  applicationTrendChart?.dispose()
  industryChart?.dispose()
  regionChart?.dispose()
  activityChart?.dispose()
})
</script>

<style lang="scss" scoped>
.statistics-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }
}
</style>

