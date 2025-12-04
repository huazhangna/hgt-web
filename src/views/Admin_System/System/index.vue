<template>
  <div class="system-management">
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card>
          <template #header>
            <span>系统设置</span>
          </template>
          
          <el-tabs v-model="activeTab" @tab-change="handleTabChange">
            <!-- 系统信息 -->
            <el-tab-pane label="系统信息" name="info">
              <el-descriptions v-loading="infoLoading" :column="2" border>
                <el-descriptions-item label="系统名称">{{ systemInfo.systemName || '--' }}</el-descriptions-item>
                <el-descriptions-item label="系统版本">{{ systemInfo.version || '--' }}</el-descriptions-item>
                <el-descriptions-item label="Java版本">{{ systemInfo.javaVersion || '--' }}</el-descriptions-item>
                <el-descriptions-item label="Spring Boot版本">{{ systemInfo.springBootVersion || '--' }}</el-descriptions-item>
                <el-descriptions-item label="数据库">{{ systemInfo.database || '--' }}</el-descriptions-item>
                <el-descriptions-item label="缓存">{{ systemInfo.cache || '--' }}</el-descriptions-item>
                <el-descriptions-item label="操作系统">{{ systemInfo.osName || '--' }} {{ systemInfo.osVersion || '' }}</el-descriptions-item>
                <el-descriptions-item label="系统架构">{{ systemInfo.osArch || '--' }}</el-descriptions-item>
                <el-descriptions-item label="运行时间" :span="2">
                  {{ systemInfo.uptime || '--' }}
                </el-descriptions-item>
                <el-descriptions-item label="服务器时间" :span="2">
                  {{ systemInfo.serverTime || '--' }}
                </el-descriptions-item>
              </el-descriptions>
            </el-tab-pane>

            <!-- 缓存管理 -->
            <el-tab-pane label="缓存管理" name="cache">
              <el-space direction="vertical" style="width: 100%">
                <el-card>
                  <template #header>
                    <div class="card-header">
                      <span>缓存统计</span>
                      <el-button type="primary" size="small" @click="fetchCacheStats">刷新</el-button>
                    </div>
                  </template>
                  <el-descriptions v-loading="cacheStatsLoading" :column="2" border>
                    <el-descriptions-item label="连接状态">
                      <el-tag :type="cacheStats.status === 'connected' ? 'success' : 'danger'">
                        {{ cacheStats.status === 'connected' ? '已连接' : '未连接' }}
                      </el-tag>
                    </el-descriptions-item>
                    <el-descriptions-item label="总键数">{{ cacheStats.totalKeys || 0 }}</el-descriptions-item>
                    <el-descriptions-item label="内存使用">{{ cacheStats.memoryUsage || '--' }}</el-descriptions-item>
                    <el-descriptions-item label="命中率">{{ cacheStats.hitRate || '--' }}</el-descriptions-item>
                    <el-descriptions-item label="连接数">{{ cacheStats.connections || '--' }}</el-descriptions-item>
                    <el-descriptions-item v-if="cacheStats.keyStats" label="缓存分类统计" :span="2">
                      <el-tag v-for="(count, key) in cacheStats.keyStats" :key="key" style="margin-right: 8px;">
                        {{ key }}: {{ count }}
                      </el-tag>
                    </el-descriptions-item>
                  </el-descriptions>
                </el-card>

                <el-card>
                  <template #header>
                    <span>清除缓存</span>
                  </template>
                  <el-space>
                    <el-input
                      v-model="cacheKey"
                      placeholder="请输入缓存key（留空则清除所有）"
                      style="width: 300px"
                      clearable
                    />
                    <el-button 
                      type="warning" 
                      @click="handleClearCache"
                      :loading="cacheLoading"
                    >
                      清除指定缓存
                    </el-button>
                    <el-button 
                      type="danger" 
                      @click="handleClearAllCache"
                      :loading="cacheLoading"
                    >
                      清除所有缓存
                  </el-button>
                  </el-space>
                </el-card>
              </el-space>
            </el-tab-pane>

            <!-- 系统监控 -->
            <el-tab-pane label="系统监控" name="monitor">
              <el-card v-loading="monitorLoading">
                <template #header>
                  <div class="card-header">
                    <span>系统监控</span>
                    <div>
                      <el-switch
                        v-model="autoRefresh"
                        active-text="自动刷新"
                        inactive-text="手动刷新"
                        @change="handleAutoRefreshChange"
                      />
                      <el-button 
                        type="primary" 
                        size="small" 
                        style="margin-left: 12px;"
                        @click="fetchSystemMonitor"
                      >
                        刷新
                      </el-button>
                    </div>
                  </div>
                </template>
                <el-descriptions :column="2" border>
                  <el-descriptions-item label="CPU使用率">
                    <el-progress 
                      v-if="monitor.cpuUsage" 
                      :percentage="parseFloat(monitor.cpuUsage)" 
                      :color="getProgressColor(parseFloat(monitor.cpuUsage))"
                    />
                    <span v-else>--</span>
                  </el-descriptions-item>
                  <el-descriptions-item label="内存使用率">
                    <el-progress 
                      v-if="monitor.memoryUsage" 
                      :percentage="parseFloat(monitor.memoryUsage)" 
                      :color="getProgressColor(parseFloat(monitor.memoryUsage))"
                    />
                    <span v-else>--</span>
                  </el-descriptions-item>
                  <el-descriptions-item label="磁盘使用率">
                    <el-progress 
                      v-if="monitor.diskUsage" 
                      :percentage="parseFloat(monitor.diskUsage)" 
                      :color="getProgressColor(parseFloat(monitor.diskUsage))"
                    />
                    <span v-else>--</span>
                  </el-descriptions-item>
                  <el-descriptions-item label="线程数">
                    <el-tag type="info">{{ monitor.threadCount || '--' }}</el-tag>
                  </el-descriptions-item>
                  <el-descriptions-item label="JVM堆内存">
                    {{ monitor.heapMemory || '--' }}
                  </el-descriptions-item>
                  <el-descriptions-item label="非堆内存">
                    {{ monitor.nonHeapMemory || '--' }}
                  </el-descriptions-item>
                </el-descriptions>
                <div style="margin-top: 20px; color: #909399; font-size: 12px;">
                  <el-icon><Clock /></el-icon>
                  最后更新时间：{{ lastUpdateTime || '--' }}
                </div>
              </el-card>
            </el-tab-pane>

            <!-- 日志管理 -->
            <el-tab-pane label="日志管理" name="logs">
              <el-card>
                <template #header>
                  <div class="card-header">
                    <span>系统日志</span>
                    <el-button type="primary" size="small" @click="handleExportLogs">导出日志</el-button>
                  </div>
                </template>
                
                <!-- 搜索表单 -->
                <el-form :inline="true" :model="logSearchForm" class="search-form">
                  <el-form-item label="日志级别">
                    <el-select v-model="logSearchForm.level" placeholder="请选择" clearable>
                      <el-option label="DEBUG" value="DEBUG" />
                      <el-option label="INFO" value="INFO" />
                      <el-option label="WARN" value="WARN" />
                      <el-option label="ERROR" value="ERROR" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="关键词">
                    <el-input v-model="logSearchForm.keyword" placeholder="搜索关键词" clearable />
                  </el-form-item>
                  <el-form-item label="时间范围">
                    <el-date-picker
                      v-model="logDateRange"
                      type="datetimerange"
                      range-separator="至"
                      start-placeholder="开始时间"
                      end-placeholder="结束时间"
                      format="YYYY-MM-DD HH:mm:ss"
                      value-format="YYYY-MM-DD HH:mm:ss"
                    />
                  </el-form-item>
                  <el-form-item>
                    <el-button type="primary" @click="fetchLogList">搜索</el-button>
                    <el-button @click="handleResetLogSearch">重置</el-button>
                  </el-form-item>
                </el-form>

                <!-- 日志列表 -->
                <el-table v-loading="logLoading" :data="logList" border style="width: 100%">
                  <el-table-column prop="level" label="级别" width="100">
                    <template #default="{ row }">
                      <el-tag :type="getLogLevelTag(row.level)">
                        {{ row.level }}
                      </el-tag>
                    </template>
                  </el-table-column>
                  <el-table-column prop="message" label="日志内容" min-width="300" show-overflow-tooltip />
                  <el-table-column prop="logger" label="Logger" width="200" show-overflow-tooltip />
                  <el-table-column prop="timestamp" label="时间" width="180" />
                </el-table>

                <!-- 分页 -->
                <div class="pagination-container">
                  <el-pagination
                    v-model:current-page="logPagination.page"
                    v-model:page-size="logPagination.size"
                    :total="logPagination.total"
                    :page-sizes="[10, 20, 50, 100]"
                    layout="total, sizes, prev, pager, next, jumper"
                    @size-change="handleLogSizeChange"
                    @current-change="handleLogPageChange"
                  />
                </div>
              </el-card>
            </el-tab-pane>

            <!-- 部署信息 -->
            <el-tab-pane label="部署信息" name="deploy">
              <el-card v-loading="deployLoading">
                <el-descriptions :column="2" border>
                  <el-descriptions-item label="部署环境">
                    {{ deployInfo.environment || '--' }}
                  </el-descriptions-item>
                  <el-descriptions-item label="部署时间">
                    {{ deployInfo.deployTime || '--' }}
                  </el-descriptions-item>
                  <el-descriptions-item label="构建版本">
                    {{ deployInfo.buildVersion || '--' }}
                  </el-descriptions-item>
                  <el-descriptions-item label="Git提交">
                    {{ deployInfo.gitCommit || '--' }}
                  </el-descriptions-item>
                  <el-descriptions-item label="服务器IP">
                    {{ deployInfo.serverIp || '--' }}
                  </el-descriptions-item>
                  <el-descriptions-item label="服务器端口">
                    {{ deployInfo.serverPort || '--' }}
                  </el-descriptions-item>
                </el-descriptions>
                <div style="margin-top: 20px;">
                  <el-button type="primary" @click="fetchDeployInfo">刷新部署信息</el-button>
                </div>
              </el-card>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, onBeforeUnmount } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Clock } from '@element-plus/icons-vue'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const activeTab = ref('info')

// 系统信息
const infoLoading = ref(false)
const systemInfo = ref({})

// 缓存管理
const cacheLoading = ref(false)
const cacheStatsLoading = ref(false)
const cacheStats = ref({})
const cacheKey = ref('')

// 系统监控
const monitorLoading = ref(false)
const monitor = ref({})
const autoRefresh = ref(false)
const refreshTimer = ref(null)
const lastUpdateTime = ref('')

// 日志管理
const logLoading = ref(false)
const logList = ref([])
const logDateRange = ref([])
const logSearchForm = reactive({
  level: '',
  keyword: '',
  startTime: '',
  endTime: ''
})
const logPagination = ref({
  page: 1,
  size: 10,
  total: 0
})

// 部署信息
const deployLoading = ref(false)
const deployInfo = ref({})

// 监听日志日期范围
watch(logDateRange, (val) => {
  if (val && val.length === 2) {
    logSearchForm.startTime = val[0]
    logSearchForm.endTime = val[1]
  } else {
    logSearchForm.startTime = ''
    logSearchForm.endTime = ''
  }
})

// 标签页切换
const handleTabChange = (tab) => {
  if (tab === 'info') {
    fetchSystemInfo()
  } else if (tab === 'cache') {
    fetchCacheStats()
  } else if (tab === 'monitor') {
    fetchSystemMonitor()
  } else if (tab === 'logs') {
    fetchLogList()
  } else if (tab === 'deploy') {
    fetchDeployInfo()
  }
}

// 获取系统信息
const fetchSystemInfo = async () => {
  try {
    infoLoading.value = true
    const res = await adminAPI.getSystemInfo()
    if (res.code === 200 && res.data) {
      systemInfo.value = res.data
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取系统信息失败' })
  } finally {
    infoLoading.value = false
  }
}

// 获取缓存统计
const fetchCacheStats = async () => {
  try {
    cacheStatsLoading.value = true
    const res = await adminAPI.getCacheStats()
    if (res.code === 200 && res.data) {
      cacheStats.value = res.data
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取缓存统计失败' })
  } finally {
    cacheStatsLoading.value = false
  }
}

// 清除指定缓存
const handleClearCache = () => {
  if (!cacheKey.value) {
    ElMessage.warning('请输入缓存key')
    return
  }
  ElMessageBox.confirm('确定要清除该缓存吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      cacheLoading.value = true
      await adminAPI.clearCache(cacheKey.value)
      showSuccess('清除成功')
      cacheKey.value = ''
      fetchCacheStats()
    } catch (error) {
      handleApiError(error, { defaultMessage: '清除失败' })
    } finally {
      cacheLoading.value = false
    }
  }).catch(() => {})
}

// 清除所有缓存
const handleClearAllCache = () => {
  ElMessageBox.confirm('确定要清除所有缓存吗？此操作不可恢复！', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      cacheLoading.value = true
      await adminAPI.clearAllCache()
      showSuccess('清除成功')
      fetchCacheStats()
    } catch (error) {
      handleApiError(error, { defaultMessage: '清除失败' })
    } finally {
      cacheLoading.value = false
    }
  }).catch(() => {})
}

// 获取系统监控
const fetchSystemMonitor = async () => {
  try {
    monitorLoading.value = true
    const res = await adminAPI.getSystemMonitor()
    if (res.code === 200 && res.data) {
      monitor.value = res.data
      lastUpdateTime.value = new Date().toLocaleString('zh-CN')
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取监控数据失败' })
  } finally {
    monitorLoading.value = false
  }
}

// 自动刷新切换
const handleAutoRefreshChange = (val) => {
  if (val) {
    // 开启自动刷新，每5秒刷新一次
    refreshTimer.value = setInterval(() => {
      fetchSystemMonitor()
    }, 5000)
    fetchSystemMonitor() // 立即刷新一次
  } else {
    // 关闭自动刷新
    if (refreshTimer.value) {
      clearInterval(refreshTimer.value)
      refreshTimer.value = null
    }
  }
}

// 进度条颜色
const getProgressColor = (percentage) => {
  if (percentage < 50) {
    return '#67c23a'
  } else if (percentage < 80) {
    return '#e6a23c'
  } else {
    return '#f56c6c'
  }
}

// 获取日志列表
const fetchLogList = async () => {
  try {
    logLoading.value = true
    const params = {
      page: logPagination.value.page,
      size: logPagination.value.size,
      ...logSearchForm
    }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getLogList(params)
    if (res.code === 200 && res.data) {
      logList.value = res.data.records || []
      logPagination.value.total = res.data.total || 0
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取日志列表失败' })
  } finally {
    logLoading.value = false
  }
}

// 重置日志搜索
const handleResetLogSearch = () => {
  Object.assign(logSearchForm, {
    level: '',
    keyword: '',
    startTime: '',
    endTime: ''
  })
  logDateRange.value = []
  logPagination.value.page = 1
  fetchLogList()
}

// 导出日志
const handleExportLogs = async () => {
  try {
    const params = { ...logSearchForm }
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const blob = await adminAPI.exportLogs(params)
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `系统日志_${new Date().toISOString().split('T')[0]}.log`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    showSuccess('导出成功')
  } catch (error) {
    handleApiError(error, { defaultMessage: '导出失败' })
  }
}

// 获取部署信息
const fetchDeployInfo = async () => {
  try {
    deployLoading.value = true
    const res = await adminAPI.getDeployInfo()
    if (res.code === 200 && res.data) {
      deployInfo.value = res.data
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取部署信息失败' })
  } finally {
    deployLoading.value = false
  }
}

// 日志级别标签
const getLogLevelTag = (level) => {
  const map = {
    'DEBUG': 'info',
    'INFO': 'success',
    'WARN': 'warning',
    'ERROR': 'danger'
  }
  return map[level] || 'info'
}

// 日志分页
const handleLogSizeChange = (size) => {
  logPagination.value.size = size
  logPagination.value.page = 1
  fetchLogList()
}

const handleLogPageChange = (page) => {
  logPagination.value.page = page
  fetchLogList()
}

onMounted(() => {
  fetchSystemInfo()
})

onBeforeUnmount(() => {
  // 清理定时器
  if (refreshTimer.value) {
    clearInterval(refreshTimer.value)
    refreshTimer.value = null
  }
})
</script>

<style lang="scss" scoped>
.system-management {
  :deep(.el-tabs__content) {
    padding-top: 20px;
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .search-form {
    margin-bottom: 20px;
  }
  
  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
