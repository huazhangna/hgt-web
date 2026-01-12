<template>
  <div class="deploy-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>部署记录管理</span>
          <div>
            <el-button type="primary" @click="fetchCurrentDeploy">查看当前版本</el-button>
            <el-button @click="handleRefresh">刷新</el-button>
          </div>
        </div>
      </template>

      <!-- 当前部署版本卡片 -->
      <el-card v-if="currentDeploy" class="current-deploy-card" style="margin-bottom: 20px;">
        <template #header>
          <div class="card-header">
            <span>当前部署版本</span>
            <el-tag :type="getStatusType(currentDeploy.deployStatus)" size="large">
              {{ getStatusText(currentDeploy.deployStatus) }}
            </el-tag>
          </div>
        </template>
        <el-descriptions :column="3" border>
          <el-descriptions-item label="部署版本">{{ currentDeploy.deployVersion || '--' }}</el-descriptions-item>
          <el-descriptions-item label="部署类型">
            <el-tag :type="getDeployTypeType(currentDeploy.deployType)" size="small">
              {{ getDeployTypeText(currentDeploy.deployType) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="Git分支">
            <el-tag type="info" size="small">{{ currentDeploy.gitBranch || '--' }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="Git提交">
            <el-tag type="info" size="small">{{ currentDeploy.gitCommit || '--' }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="构建编号">{{ currentDeploy.buildNumber || '--' }}</el-descriptions-item>
          <el-descriptions-item label="部署环境">
            <el-tag :type="getProfileType(currentDeploy.springProfile)" size="small">
              {{ currentDeploy.springProfile || '--' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="部署服务器">{{ currentDeploy.deployHost || '--' }}</el-descriptions-item>
          <el-descriptions-item label="部署用户">{{ currentDeploy.deployUser || '--' }}</el-descriptions-item>
          <el-descriptions-item label="本机IP">{{ currentDeploy.localMachineIp || '--' }}</el-descriptions-item>
          <el-descriptions-item label="本机主机名">{{ currentDeploy.localMachineHostname || '--' }}</el-descriptions-item>
          <el-descriptions-item label="本机操作系统" :span="2">
            <el-tag type="info" size="small">{{ currentDeploy.localMachineOs || '--' }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="部署时间" :span="2">
            {{ formatDateTime(currentDeploy.deployStartTime) }}
          </el-descriptions-item>
        </el-descriptions>
      </el-card>

      <!-- 搜索栏 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="部署类型">
          <el-select v-model="searchForm.deployType" placeholder="请选择类型" clearable style="width: 150px">
            <el-option label="全部" value="" />
            <el-option label="后端" value="BACKEND" />
            <el-option label="前端" value="FRONTEND" />
          </el-select>
        </el-form-item>
        <el-form-item label="部署状态">
          <el-select v-model="searchForm.deployStatus" placeholder="请选择状态" clearable style="width: 150px">
            <el-option label="全部" value="" />
            <el-option label="成功" value="SUCCESS" />
            <el-option label="失败" value="FAILED" />
            <el-option label="回滚" value="ROLLBACK" />
          </el-select>
        </el-form-item>
        <el-form-item label="Git分支">
          <el-input v-model="searchForm.gitBranch" placeholder="请输入分支名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="部署服务器">
          <el-input v-model="searchForm.deployHost" placeholder="请输入服务器" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="本机IP">
          <el-input v-model="searchForm.localMachineIp" placeholder="请输入本机IP" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="操作系统">
          <el-input v-model="searchForm.localMachineOs" placeholder="请输入操作系统" clearable style="width: 200px" />
        </el-form-item>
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
          <el-button type="primary" @click="handleSearch" :icon="Search">搜索</el-button>
          <el-button @click="handleReset" :icon="Refresh">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 部署记录列表 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        :default-sort="{ prop: 'deployStartTime', order: 'descending' }"
      >
        <el-table-column prop="id" label="ID" width="80" fixed="left" />
        <el-table-column prop="deployType" label="类型" width="100" fixed="left">
          <template #default="{ row }">
            <el-tag :type="getDeployTypeType(row.deployType)" size="small">
              {{ getDeployTypeText(row.deployType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="deployVersion" label="部署版本" width="180" show-overflow-tooltip />
        <el-table-column prop="deployStatus" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.deployStatus)" size="small">
              {{ getStatusText(row.deployStatus) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="gitBranch" label="Git分支" width="120">
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.gitBranch || '--' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="gitCommit" label="Git提交" width="120" show-overflow-tooltip>
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.gitCommit || '--' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="buildNumber" label="构建编号" width="120" show-overflow-tooltip />
        <el-table-column prop="springProfile" label="环境" width="100">
          <template #default="{ row }">
            <el-tag :type="getProfileType(row.springProfile)" size="small">
              {{ row.springProfile || '--' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="deployHost" label="部署服务器" width="150" show-overflow-tooltip />
        <el-table-column prop="deployUser" label="部署用户" width="120" />
        <el-table-column prop="localMachineIp" label="本机IP" width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <el-tooltip 
              v-if="row.localMachineHostname || row.localMachineOs" 
              :content="`主机名: ${row.localMachineHostname || '--'}\n操作系统: ${row.localMachineOs || '--'}`" 
              placement="top"
            >
              <span>{{ row.localMachineIp || '--' }}</span>
            </el-tooltip>
            <span v-else>{{ row.localMachineIp || '--' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="localMachineOs" label="操作系统" width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.localMachineOs || '--' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="deployDuration" label="耗时" width="100">
          <template #default="{ row }">
            <span>{{ formatDuration(row.deployDuration) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="healthCheckStatus" label="健康检查" width="100">
          <template #default="{ row }">
            <el-tag 
              v-if="row.healthCheckStatus" 
              :type="row.healthCheckStatus === 'SUCCESS' ? 'success' : 'danger'" 
              size="small"
            >
              {{ row.healthCheckStatus === 'SUCCESS' ? '成功' : '失败' }}
            </el-tag>
            <span v-else>--</span>
          </template>
        </el-table-column>
        <el-table-column prop="deployStartTime" label="部署时间" width="180" sortable>
          <template #default="{ row }">
            {{ formatDateTime(row.deployStartTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleViewDetail(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.size"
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
      v-model="detailVisible" 
      title="部署记录详情" 
      width="900px"
      @close="handleDetailClose"
    >
      <el-descriptions v-if="currentDetail" :column="2" border>
        <el-descriptions-item label="部署版本" :span="2">
          <el-tag type="primary" size="large">{{ currentDetail.deployVersion || '--' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="部署类型">
          <el-tag :type="getDeployTypeType(currentDetail.deployType)" size="small">
            {{ getDeployTypeText(currentDetail.deployType) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="部署状态">
          <el-tag :type="getStatusType(currentDetail.deployStatus)" size="small">
            {{ getStatusText(currentDetail.deployStatus) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="健康检查状态">
          <el-tag 
            v-if="currentDetail.healthCheckStatus" 
            :type="currentDetail.healthCheckStatus === 'SUCCESS' ? 'success' : 'danger'" 
            size="small"
          >
            {{ currentDetail.healthCheckStatus === 'SUCCESS' ? '成功' : '失败' }}
          </el-tag>
          <span v-else>--</span>
        </el-descriptions-item>
        <el-descriptions-item label="构建编号">{{ currentDetail.buildNumber || '--' }}</el-descriptions-item>
        <el-descriptions-item label="Git分支">
          <el-tag type="info" size="small">{{ currentDetail.gitBranch || '--' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="Git提交(短)">{{ currentDetail.gitCommit || '--' }}</el-descriptions-item>
        <el-descriptions-item label="Git提交(完整)" :span="2">
          <el-tag type="info" size="small">{{ currentDetail.gitCommitFull || '--' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="JAR文件名">{{ currentDetail.jarFileName || '--' }}</el-descriptions-item>
        <el-descriptions-item label="JAR文件大小">
          {{ formatFileSize(currentDetail.jarFileSize) }}
        </el-descriptions-item>
        <el-descriptions-item label="Spring环境">
          <el-tag :type="getProfileType(currentDetail.springProfile)" size="small">
            {{ currentDetail.springProfile || '--' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="Java/Node版本">{{ currentDetail.javaVersion || '--' }}</el-descriptions-item>
        <el-descriptions-item label="部署用户">{{ currentDetail.deployUser || '--' }}</el-descriptions-item>
        <el-descriptions-item label="部署服务器">{{ currentDetail.deployHost || '--' }}</el-descriptions-item>
        <el-descriptions-item label="本机IP">{{ currentDetail.localMachineIp || '--' }}</el-descriptions-item>
        <el-descriptions-item label="本机主机名">{{ currentDetail.localMachineHostname || '--' }}</el-descriptions-item>
        <el-descriptions-item label="本机操作系统" :span="2">
          <el-tag type="info" size="small">{{ currentDetail.localMachineOs || '--' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="部署开始时间">
          {{ formatDateTime(currentDetail.deployStartTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="部署结束时间">
          {{ formatDateTime(currentDetail.deployEndTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="部署耗时">
          {{ formatDuration(currentDetail.deployDuration) }}
        </el-descriptions-item>
        <el-descriptions-item label="健康检查时间">
          {{ formatDateTime(currentDetail.healthCheckTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="回滚版本" v-if="currentDetail.rollbackVersion">
          <el-tag type="warning" size="small">{{ currentDetail.rollbackVersion }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">
          {{ currentDetail.remark || '--' }}
        </el-descriptions-item>
        <el-descriptions-item label="错误信息" v-if="currentDetail.errorMessage" :span="2">
          <el-alert type="error" :closable="false" show-icon>
            <pre style="margin: 0; white-space: pre-wrap; word-break: break-all;">{{ currentDetail.errorMessage }}</pre>
          </el-alert>
        </el-descriptions-item>
        <el-descriptions-item label="部署日志" v-if="currentDetail.deployLog" :span="2">
          <el-card>
            <pre style="margin: 0; white-space: pre-wrap; word-break: break-all; max-height: 300px; overflow-y: auto;">
              {{ JSON.stringify(currentDetail.deployLog, null, 2) }}
            </pre>
          </el-card>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { Search, Refresh } from '@element-plus/icons-vue'
import dayjs from 'dayjs'

const loading = ref(false)
const tableData = ref([])
const currentDeploy = ref(null)
const detailVisible = ref(false)
const currentDetail = ref(null)

// 搜索表单
const searchForm = reactive({
  deployType: '',
  deployStatus: '',
  gitBranch: '',
  deployHost: '',
  localMachineIp: '',
  localMachineOs: '',
  startTime: '',
  endTime: ''
})

const dateRange = ref([])

// 分页
const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 监听日期范围
watch(dateRange, (val) => {
  if (val && val.length === 2) {
    searchForm.startTime = val[0]
    searchForm.endTime = val[1]
  } else {
    searchForm.startTime = ''
    searchForm.endTime = ''
  }
})

// 获取部署记录列表
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.page,
      size: pagination.size
    }
    if (searchForm.deployType) params.deployType = searchForm.deployType
    if (searchForm.deployStatus) params.deployStatus = searchForm.deployStatus
    if (searchForm.gitBranch) params.gitBranch = searchForm.gitBranch
    if (searchForm.deployHost) params.deployHost = searchForm.deployHost
    if (searchForm.localMachineIp) params.localMachineIp = searchForm.localMachineIp
    if (searchForm.localMachineOs) params.localMachineOs = searchForm.localMachineOs
    if (searchForm.startTime) params.startTime = searchForm.startTime
    if (searchForm.endTime) params.endTime = searchForm.endTime
    
    const res = await adminAPI.getDeployRecords(params)
    if (res.code === 200 && res.data) {
      tableData.value = res.data.items || []
      pagination.total = res.data.total || 0
    } else {
      ElMessage.error(res.message || '获取部署记录列表失败')
    }
  } catch (error) {
    console.error('获取部署记录列表失败:', error)
    ElMessage.error('获取部署记录列表失败')
  } finally {
    loading.value = false
  }
}

// 获取当前部署版本
const fetchCurrentDeploy = async () => {
  try {
    const res = await adminAPI.getCurrentDeployRecord()
    if (res.code === 200 && res.data) {
      currentDeploy.value = res.data
      ElMessage.success('获取当前部署版本成功')
    } else {
      ElMessage.warning(res.message || '暂无部署记录')
      currentDeploy.value = null
    }
  } catch (error) {
    console.error('获取当前部署版本失败:', error)
    ElMessage.error('获取当前部署版本失败')
  }
}

// 查看详情
const handleViewDetail = async (row) => {
  try {
    const res = await adminAPI.getDeployRecordById(row.id)
    if (res.code === 200 && res.data) {
      currentDetail.value = res.data
      detailVisible.value = true
    } else {
      ElMessage.error(res.message || '获取部署记录详情失败')
    }
  } catch (error) {
    console.error('获取部署记录详情失败:', error)
    ElMessage.error('获取部署记录详情失败')
  }
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  fetchList()
}

// 重置
const handleReset = () => {
  searchForm.deployType = ''
  searchForm.deployStatus = ''
  searchForm.gitBranch = ''
  searchForm.deployHost = ''
  searchForm.localMachineIp = ''
  searchForm.localMachineOs = ''
  searchForm.startTime = ''
  searchForm.endTime = ''
  dateRange.value = []
  pagination.page = 1
  fetchList()
}

// 刷新
const handleRefresh = () => {
  fetchList()
  fetchCurrentDeploy()
}

// 分页
const handleSizeChange = (size) => {
  pagination.size = size
  pagination.page = 1
  fetchList()
}

const handlePageChange = (page) => {
  pagination.page = page
  fetchList()
}

// 详情关闭
const handleDetailClose = () => {
  currentDetail.value = null
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '--'
  return dayjs(dateTime).format('YYYY-MM-DD HH:mm:ss')
}

// 格式化文件大小
const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '--'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

// 格式化耗时
const formatDuration = (seconds) => {
  if (!seconds || seconds === 0) return '--'
  if (seconds < 60) {
    return `${seconds}秒`
  } else if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return secs > 0 ? `${minutes}分${secs}秒` : `${minutes}分钟`
  } else {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    let result = `${hours}小时`
    if (minutes > 0) result += `${minutes}分钟`
    if (secs > 0) result += `${secs}秒`
    return result
  }
}

// 获取状态类型
const getStatusType = (status) => {
  const map = {
    'SUCCESS': 'success',
    'FAILED': 'danger',
    'ROLLBACK': 'warning'
  }
  return map[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const map = {
    'SUCCESS': '成功',
    'FAILED': '失败',
    'ROLLBACK': '回滚'
  }
  return map[status] || status || '--'
}

// 获取环境类型
const getProfileType = (profile) => {
  const map = {
    'prod': 'danger',
    'test': 'warning',
    'dev': 'success',
    'frontend': 'info'
  }
  return map[profile] || 'info'
}

// 获取部署类型标签类型
const getDeployTypeType = (type) => {
  const map = {
    'BACKEND': 'primary',
    'FRONTEND': 'success'
  }
  return map[type] || 'info'
}

// 获取部署类型文本
const getDeployTypeText = (type) => {
  const map = {
    'BACKEND': '后端',
    'FRONTEND': '前端'
  }
  return map[type] || type || '--'
}

onMounted(() => {
  fetchList()
  fetchCurrentDeploy()
})
</script>

<style lang="scss" scoped>
.deploy-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .current-deploy-card {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    
    :deep(.el-card__header) {
      background: transparent;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      color: white;
    }
    
    :deep(.el-card__body) {
      background: white;
    }
    
    :deep(.el-descriptions__label) {
      font-weight: 600;
    }
  }
  
  .search-form {
    margin-bottom: 20px;
    background: #f5f7fa;
    padding: 20px;
    border-radius: 4px;
  }
  
  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  
  :deep(.el-table) {
    .el-table__header {
      th {
        background-color: #f5f7fa;
        font-weight: 600;
      }
    }
  }
}
</style>

