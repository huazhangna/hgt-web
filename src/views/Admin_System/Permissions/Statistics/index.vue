<template>
  <div class="permissions-statistics">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>权限统计</span>
          <el-button @click="refreshData">刷新</el-button>
        </div>
      </template>
      
      <el-row :gutter="20" v-loading="loading">
        <!-- 统计概览 -->
        <el-col :span="24">
          <el-card shadow="hover">
            <template #header>
              <span>统计概览</span>
            </template>
            <el-row :gutter="20">
              <el-col :span="6">
                <el-statistic title="角色总数" :value="statistics.totalRoles || 0" />
              </el-col>
              <el-col :span="6">
                <el-statistic title="权限总数" :value="statistics.totalPermissions || 0" />
              </el-col>
              <el-col :span="6">
                <el-statistic title="用户角色关联" :value="statistics.totalUserRoles || 0" />
              </el-col>
              <el-col :span="6">
                <el-statistic title="角色权限关联" :value="statistics.totalRolePermissions || 0" />
              </el-col>
            </el-row>
          </el-card>
        </el-col>
        
        <!-- 权限检查统计 -->
        <el-col :span="24" style="margin-top: 20px">
          <el-card shadow="hover">
            <template #header>
              <span>权限检查统计</span>
            </template>
            <el-row :gutter="20" v-if="checkStats">
              <el-col :span="6">
                <el-statistic title="总检查次数" :value="checkStats.totalChecks || 0" />
              </el-col>
              <el-col :span="6">
                <el-statistic title="成功次数" :value="checkStats.successChecks || 0">
                  <template #suffix>
                    <span style="color: #67c23a">({{ ((checkStats.successRate || 0) * 100).toFixed(2) }}%)</span>
                  </template>
                </el-statistic>
              </el-col>
              <el-col :span="6">
                <el-statistic title="失败次数" :value="checkStats.failureChecks || 0" />
              </el-col>
              <el-col :span="6">
                <el-statistic title="平均耗时" :value="(checkStats.avgDuration || 0).toFixed(2)">
                  <template #suffix>ms</template>
                </el-statistic>
              </el-col>
            </el-row>
          </el-card>
        </el-col>
        
        <!-- 热门权限 -->
        <el-col :span="12" style="margin-top: 20px">
          <el-card shadow="hover">
            <template #header>
              <span>热门权限 Top 10</span>
            </template>
            <el-table :data="topPermissions" border style="width: 100%">
              <el-table-column type="index" label="排名" width="60" />
              <el-table-column prop="permission" label="权限" />
              <el-table-column prop="count" label="使用次数" width="120" />
            </el-table>
          </el-card>
        </el-col>
        
        <!-- 失败统计 -->
        <el-col :span="12" style="margin-top: 20px">
          <el-card shadow="hover">
            <template #header>
              <span>权限检查失败统计</span>
            </template>
            <el-table :data="failureStatsList" border style="width: 100%">
              <el-table-column prop="permission" label="权限" />
              <el-table-column prop="count" label="失败次数" width="120" />
            </el-table>
          </el-card>
        </el-col>
        
        <!-- 使用趋势 -->
        <el-col :span="24" style="margin-top: 20px">
          <el-card shadow="hover">
            <template #header>
              <div style="display: flex; justify-content: space-between; align-items: center">
                <span>使用趋势</span>
                <el-radio-group v-model="trendDays" @change="fetchTrend">
                  <el-radio-button :label="7">7天</el-radio-button>
                  <el-radio-button :label="30">30天</el-radio-button>
                  <el-radio-button :label="90">90天</el-radio-button>
                </el-radio-group>
              </div>
            </template>
            <div id="trendChart" style="width: 100%; height: 300px"></div>
          </el-card>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'

const loading = ref(false)
const statistics = ref({})
const checkStats = ref(null)
const topPermissions = ref([])
const failureStats = ref({})
const failureStatsList = ref([])
const trendDays = ref(7)
const trendData = ref({})

// 获取统计数据
const fetchStatistics = async () => {
  try {
    loading.value = true
    const res = await adminAPI.getPermissionStatistics()
    if (res.code === 200 && res.data) {
      statistics.value = res.data
      checkStats.value = res.data.checkStats || {}
      
      // 处理热门权限
      if (res.data.topPermissions) {
        topPermissions.value = res.data.topPermissions
      } else {
        // 从checkStats中获取
        const permissionCounts = checkStats.value.permissionCheckCounts || {}
        topPermissions.value = Object.entries(permissionCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 10)
          .map(([permission, count]) => ({ permission, count }))
      }
      
      // 处理失败统计
      failureStats.value = res.data.failureStats || {}
      failureStatsList.value = Object.entries(failureStats.value)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([permission, count]) => ({ permission, count }))
    }
  } catch (error) {
    console.error('获取统计数据失败:', error)
    ElMessage.error('获取统计数据失败')
  } finally {
    loading.value = false
  }
}

// 获取趋势数据
const fetchTrend = async () => {
  try {
    const res = await adminAPI.getPermissionUsageTrend(trendDays.value)
    if (res.code === 200 && res.data) {
      trendData.value = res.data
      renderTrendChart()
    }
  } catch (error) {
    console.error('获取趋势数据失败:', error)
  }
}

// 渲染趋势图表
const renderTrendChart = async () => {
  await nextTick()
  const chartDom = document.getElementById('trendChart')
  if (!chartDom) return
  
  try {
    // 动态导入echarts
    const echartsModule = await import('echarts')
    const echarts = echartsModule.default || echartsModule
    const myChart = echarts.init(chartDom)
    const dailyStats = trendData.value.dailyStats || {}
    
    const dates = Object.keys(dailyStats).sort()
    const values = dates.map(date => dailyStats[date])
    
    const option = {
      tooltip: {
        trigger: 'axis'
      },
      xAxis: {
        type: 'category',
        data: dates
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          data: values,
          type: 'line',
          smooth: true,
          areaStyle: {}
        }
      ]
    }
    
    myChart.setOption(option)
  } catch (error) {
    console.error('渲染图表失败:', error)
    // 如果echarts未安装，显示提示
    if (chartDom) {
      chartDom.innerHTML = '<div style="text-align: center; padding: 50px; color: #909399;">图表功能需要安装echarts库</div>'
    }
  }
}

// 刷新数据
const refreshData = () => {
  fetchStatistics()
  fetchTrend()
}

onMounted(() => {
  fetchStatistics()
  fetchTrend()
})
</script>

<style lang="scss" scoped>
.permissions-statistics {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }
}
</style>

