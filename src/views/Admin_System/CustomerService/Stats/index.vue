<template>
  <div class="customer-service-stats">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>客服服务质量统计</span>
          <el-button type="primary" @click="refreshAllData">刷新数据</el-button>
        </div>
      </template>
      
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <!-- 总体统计 -->
        <el-tab-pane label="总体统计" name="overall">
          <el-card shadow="hover" v-loading="overallLoading">
            <template #header>
              <div class="card-header">
                <span>服务质量统计</span>
                <div>
                  <el-select v-model="overallDays" style="width: 120px; margin-right: 12px;">
                    <el-option label="近7天" :value="7" />
                    <el-option label="近30天" :value="30" />
                    <el-option label="近90天" :value="90" />
                  </el-select>
                  <el-button type="primary" size="small" @click="fetchOverallStats">查询</el-button>
                </div>
              </div>
            </template>
            
            <el-row :gutter="20">
              <el-col :span="6">
                <el-card shadow="hover">
                  <el-statistic title="总会话数" :value="overallStats.totalSessions || 0" />
                </el-card>
              </el-col>
              <el-col :span="6">
                <el-card shadow="hover">
                  <el-statistic title="等待会话数" :value="overallStats.waitingSessions || 0">
                    <template #suffix>
                      <span style="color: #e6a23c; font-size: 14px;">
                        ({{ getPercentage(overallStats.waitingSessions, overallStats.totalSessions) }}%)
                      </span>
                    </template>
                  </el-statistic>
                </el-card>
              </el-col>
              <el-col :span="6">
                <el-card shadow="hover">
                  <el-statistic title="服务中会话数" :value="overallStats.servingSessions || 0">
                    <template #suffix>
                      <span style="color: #409eff; font-size: 14px;">
                        ({{ getPercentage(overallStats.servingSessions, overallStats.totalSessions) }}%)
                      </span>
                    </template>
                  </el-statistic>
                </el-card>
              </el-col>
              <el-col :span="6">
                <el-card shadow="hover">
                  <el-statistic title="已关闭会话数" :value="overallStats.closedSessions || 0">
                    <template #suffix>
                      <span style="color: #67c23a; font-size: 14px;">
                        ({{ getPercentage(overallStats.closedSessions, overallStats.totalSessions) }}%)
                      </span>
                    </template>
                  </el-statistic>
                </el-card>
              </el-col>
            </el-row>
            
            <el-row :gutter="20" style="margin-top: 20px;">
              <el-col :span="12">
                <el-card shadow="hover">
                  <el-statistic title="在线客服数" :value="overallStats.onlineStaffs || 0" />
                </el-card>
              </el-col>
              <el-col :span="12">
                <el-card shadow="hover">
                  <template #header>
                    <span>会话状态分布</span>
                  </template>
                  <div ref="overallChartRef" style="width: 100%; height: 300px;"></div>
                </el-card>
              </el-col>
            </el-row>
          </el-card>
        </el-tab-pane>

        <!-- 客服人员统计 -->
        <el-tab-pane label="客服人员统计" name="staff">
          <el-card shadow="hover" v-loading="staffLoading">
            <template #header>
              <div class="card-header">
                <span>客服人员统计</span>
                <div>
                  <el-select v-model="selectedStaffId" placeholder="请选择客服" clearable style="width: 200px; margin-right: 12px;">
                    <el-option
                      v-for="staff in staffList"
                      :key="staff.id"
                      :label="staff.staffName"
                      :value="staff.id"
                    />
                  </el-select>
                  <el-select v-model="staffDays" style="width: 120px; margin-right: 12px;">
                    <el-option label="近7天" :value="7" />
                    <el-option label="近30天" :value="30" />
                    <el-option label="近90天" :value="90" />
                  </el-select>
                  <el-button type="primary" size="small" @click="fetchStaffStats">查询</el-button>
                </div>
              </div>
            </template>
            
            <div v-if="selectedStaffId && staffStats">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-card shadow="hover">
                    <el-statistic title="服务会话数" :value="staffStats.totalSessions || 0" />
                  </el-card>
                </el-col>
                <el-col :span="6">
                  <el-card shadow="hover">
                    <el-statistic title="已关闭会话数" :value="staffStats.closedSessions || 0" />
                  </el-card>
                </el-col>
                <el-col :span="6">
                  <el-card shadow="hover">
                    <el-statistic title="当前会话数" :value="staffStats.currentSessions || 0" />
                  </el-card>
                </el-col>
                <el-col :span="6">
                  <el-card shadow="hover">
                    <el-statistic title="平均响应时间" :value="staffStats.avgResponseTime || 0">
                      <template #suffix>
                        <span style="font-size: 14px;">秒</span>
                      </template>
                    </el-statistic>
                  </el-card>
                </el-col>
              </el-row>
              
              <el-row :gutter="20" style="margin-top: 20px;">
                <el-col :span="12">
                  <el-card shadow="hover">
                    <el-statistic title="满意度评分" :value="staffStats.satisfactionScore || 0">
                      <template #suffix>
                        <span style="font-size: 14px;">分</span>
                      </template>
                    </el-statistic>
                    <el-progress 
                      :percentage="(staffStats.satisfactionScore || 0) * 10" 
                      :color="getSatisfactionColor(staffStats.satisfactionScore)"
                      :stroke-width="20"
                      style="margin-top: 10px;"
                    />
                  </el-card>
                </el-col>
                <el-col :span="12">
                  <el-card shadow="hover">
                    <template #header>
                      <span>客服信息</span>
                    </template>
                    <el-descriptions :column="1" border>
                      <el-descriptions-item label="客服姓名">{{ staffStats.staffName }}</el-descriptions-item>
                      <el-descriptions-item label="工号">{{ staffStats.staffCode || '-' }}</el-descriptions-item>
                      <el-descriptions-item label="部门">{{ staffStats.department || '-' }}</el-descriptions-item>
                    </el-descriptions>
                  </el-card>
                </el-col>
              </el-row>
            </div>
            <el-empty v-else description="请选择客服人员查看统计" />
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

const activeTab = ref('overall')

// 总体统计
const overallLoading = ref(false)
const overallDays = ref(7)
const overallStats = ref({})
const overallChartRef = ref(null)
let overallChart = null

// 客服人员统计
const staffLoading = ref(false)
const staffDays = ref(30)
const selectedStaffId = ref(null)
const staffList = ref([])
const staffStats = ref(null)

// 计算百分比
const getPercentage = (value, total) => {
  if (!total || total === 0) return '0.00'
  return ((value / total) * 100).toFixed(2)
}

// 获取满意度颜色
const getSatisfactionColor = (score) => {
  if (!score) return '#909399'
  if (score >= 4.5) return '#67c23a'
  if (score >= 4.0) return '#95d475'
  if (score >= 3.5) return '#e6a23c'
  return '#f56c6c'
}

// 标签页切换
const handleTabChange = (tab) => {
  nextTick(() => {
    if (tab === 'overall') {
      if (!overallChart && overallChartRef.value) {
        initOverallChart()
      }
    }
  })
}

// 初始化总体统计图表
const initOverallChart = () => {
  if (!overallChartRef.value) return
  overallChart = echarts.init(overallChartRef.value)
  renderOverallChart()
}

// 渲染总体统计图表
const renderOverallChart = () => {
  if (!overallChart) return
  
  const data = [
    { value: overallStats.value.waitingSessions || 0, name: '等待' },
    { value: overallStats.value.servingSessions || 0, name: '服务中' },
    { value: overallStats.value.closedSessions || 0, name: '已关闭' }
  ]
  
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
      name: '会话状态',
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
  
  overallChart.setOption(option)
}

// 获取总体统计
const fetchOverallStats = async () => {
  try {
    overallLoading.value = true
    const res = await adminAPI.getCustomerServiceStats(overallDays.value)
    if (res.code === 200 && res.data) {
      overallStats.value = res.data
      renderOverallChart()
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取总体统计失败' })
  } finally {
    overallLoading.value = false
  }
}

// 获取客服人员列表
const fetchStaffList = async () => {
  try {
    const res = await adminAPI.getCustomerServiceStaffList({ page: 1, size: 100 })
    if (res.code === 200) {
      staffList.value = res.data?.items || res.data?.records || []
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取客服列表失败' })
  }
}

// 获取客服人员统计
const fetchStaffStats = async () => {
  if (!selectedStaffId.value) {
    return
  }
  
  try {
    staffLoading.value = true
    const res = await adminAPI.getCustomerServiceStaffStats(selectedStaffId.value, staffDays.value)
    if (res.code === 200 && res.data) {
      staffStats.value = res.data
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取客服统计失败' })
  } finally {
    staffLoading.value = false
  }
}

// 刷新所有数据
const refreshAllData = () => {
  if (activeTab.value === 'overall') {
    fetchOverallStats()
  } else if (activeTab.value === 'staff') {
    fetchStaffStats()
  }
}

// 图表resize处理
let resizeTimer = null
const handleChartResize = () => {
  if (resizeTimer) {
    clearTimeout(resizeTimer)
  }
  resizeTimer = setTimeout(() => {
    overallChart?.resize()
  }, 100)
}

onMounted(() => {
  fetchOverallStats()
  fetchStaffList()
  window.addEventListener('resize', handleChartResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleChartResize)
  if (resizeTimer) {
    clearTimeout(resizeTimer)
  }
  overallChart?.dispose()
})
</script>

<style lang="scss" scoped>
.customer-service-stats {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }
}
</style>

