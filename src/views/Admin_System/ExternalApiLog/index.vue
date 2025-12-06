<template>
  <div class="external-api-log-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>外部接口调用记录</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleRefresh">刷新</el-button>
          </div>
        </div>
      </template>
      
      <!-- 统计信息卡片 -->
      <div class="statistics-cards" v-if="statistics">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-item">
                <div class="stat-label">总调用次数</div>
                <div class="stat-value">{{ statistics.totalCalls || 0 }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card success">
              <div class="stat-item">
                <div class="stat-label">成功率</div>
                <div class="stat-value">{{ formatPercent(statistics.successRate) }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-item">
                <div class="stat-label">平均响应时间</div>
                <div class="stat-value">{{ formatResponseTime(statistics.avgResponseTime) }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="stat-card">
              <div class="stat-item">
                <div class="stat-label">统计时间范围</div>
                <div class="stat-value" style="font-size: 14px;">最近7天</div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="接口提供商">
          <el-select 
            v-model="searchForm.provider" 
            placeholder="全部" 
            clearable 
            style="width: 150px"
          >
            <el-option label="数据宝" value="DATAPAY" />
            <el-option label="支付宝" value="ALIPAY" />
            <el-option label="微信" value="WECHAT" />
            <el-option label="短信服务" value="SMS" />
          </el-select>
        </el-form-item>
        <el-form-item label="API类型">
          <el-select 
            v-model="searchForm.apiType" 
            placeholder="全部" 
            clearable 
            style="width: 150px"
          >
            <el-option label="身份认证" value="IDENTITY_AUTH" />
            <el-option label="支付" value="PAYMENT" />
            <el-option label="短信" value="SMS" />
            <el-option label="OCR识别" value="OCR" />
          </el-select>
        </el-form-item>
        <el-form-item label="用户ID">
          <el-input 
            v-model.number="searchForm.userId" 
            placeholder="请输入用户ID" 
            clearable 
            style="width: 150px"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="调用状态">
          <el-select v-model="searchForm.success" placeholder="全部" clearable style="width: 120px">
            <el-option label="成功" :value="true" />
            <el-option label="失败" :value="false" />
          </el-select>
        </el-form-item>
        <el-form-item label="调用时间">
          <el-date-picker
            v-model="dateRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 360px"
            @change="handleDateRangeChange"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch" :loading="loading">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 日志列表 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        empty-text="暂无调用记录"
        @row-click="handleRowClick"
      >
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="id" label="记录ID" width="100" align="center" />
        <el-table-column prop="requestId" label="请求ID" width="200" show-overflow-tooltip />
        <el-table-column prop="userId" label="用户ID" width="100" align="center" />
        <el-table-column prop="provider" label="提供商" width="120" align="center">
          <template #default="{ row }">
            <el-tag size="small" type="info">{{ row.provider || '-' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="apiType" label="API类型" width="150" align="center">
          <template #default="{ row }">
            <el-tag size="small" type="primary">{{ row.apiType || '-' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="requestMethod" label="请求方法" width="100" align="center">
          <template #default="{ row }">
            <el-tag 
              size="small" 
              :type="row.requestMethod === 'GET' ? 'success' : row.requestMethod === 'POST' ? 'primary' : 'info'"
            >
              {{ row.requestMethod || '-' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="requestUrl" label="请求URL" min-width="200" show-overflow-tooltip />
        <el-table-column prop="responseCode" label="响应码" width="100" align="center">
          <template #default="{ row }">
            <el-tag 
              size="small" 
              :type="row.responseCode && row.responseCode.startsWith('2') ? 'success' : 'danger'"
            >
              {{ row.responseCode || '-' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="responseTime" label="响应时间" width="120" align="center">
          <template #default="{ row }">
            {{ formatResponseTime(row.responseTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="success" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag 
              size="small" 
              :type="row.success ? 'success' : 'danger'"
            >
              {{ row.success ? '成功' : '失败' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdTime" label="调用时间" width="180" align="center">
          <template #default="{ row }">
            {{ formatDateTime(row.createdTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click.stop="handleViewDetail(row)">
              查看详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination">
        <el-pagination
          :current-page="pagination.page"
          :page-size="pagination.size"
          :page-sizes="[10, 20, 50, 100]"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="外部接口调用记录详情"
      width="900px"
      :close-on-click-modal="false"
    >
      <el-tabs v-model="activeTab" v-if="currentLog">
        <el-tab-pane label="基本信息" name="basic">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="记录ID">{{ currentLog.id }}</el-descriptions-item>
            <el-descriptions-item label="请求ID">{{ currentLog.requestId }}</el-descriptions-item>
            <el-descriptions-item label="用户ID">{{ currentLog.userId || '-' }}</el-descriptions-item>
            <el-descriptions-item label="提供商">
              <el-tag size="small" type="info">{{ currentLog.provider || '-' }}</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="API类型">
              <el-tag size="small" type="primary">{{ currentLog.apiType || '-' }}</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="请求方法">
              <el-tag size="small" :type="currentLog.requestMethod === 'GET' ? 'success' : 'primary'">
                {{ currentLog.requestMethod || '-' }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="请求URL" :span="2">
              <el-text style="word-break: break-all;">{{ currentLog.requestUrl || '-' }}</el-text>
            </el-descriptions-item>
            <el-descriptions-item label="响应码">
              <el-tag 
                size="small" 
                :type="currentLog.responseCode && currentLog.responseCode.startsWith('2') ? 'success' : 'danger'"
              >
                {{ currentLog.responseCode || '-' }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="响应时间">
              {{ formatResponseTime(currentLog.responseTime) }}
            </el-descriptions-item>
            <el-descriptions-item label="调用状态">
              <el-tag 
                size="small" 
                :type="currentLog.success ? 'success' : 'danger'"
              >
                {{ currentLog.success ? '成功' : '失败' }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="错误信息" v-if="currentLog.errorMessage" :span="2">
              <el-text type="danger" style="word-break: break-all;">{{ currentLog.errorMessage }}</el-text>
            </el-descriptions-item>
            <el-descriptions-item label="客户端IP">{{ currentLog.clientIp || '-' }}</el-descriptions-item>
            <el-descriptions-item label="用户代理" :span="2">
              <el-text style="word-break: break-all;">{{ currentLog.userAgent || '-' }}</el-text>
            </el-descriptions-item>
            <el-descriptions-item label="调用时间" :span="2">
              {{ formatDateTime(currentLog.createdTime) }}
            </el-descriptions-item>
            <el-descriptions-item label="更新时间" :span="2">
              {{ formatDateTime(currentLog.updatedTime) }}
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>
        
        <el-tab-pane label="请求信息" name="request">
          <el-descriptions :column="1" border>
            <el-descriptions-item label="请求头">
              <pre v-if="currentLog.requestHeaders" class="json-content">{{ formatJson(currentLog.requestHeaders) }}</pre>
              <span v-else>-</span>
            </el-descriptions-item>
            <el-descriptions-item label="请求参数">
              <pre v-if="currentLog.requestParams" class="json-content">{{ formatJson(currentLog.requestParams) }}</pre>
              <span v-else>-</span>
            </el-descriptions-item>
            <el-descriptions-item label="请求体">
              <pre v-if="currentLog.requestBody" class="json-content">{{ formatJson(currentLog.requestBody) }}</pre>
              <span v-else>-</span>
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>
        
        <el-tab-pane label="响应信息" name="response">
          <el-descriptions :column="1" border>
            <el-descriptions-item label="响应头">
              <pre v-if="currentLog.responseHeaders" class="json-content">{{ formatJson(currentLog.responseHeaders) }}</pre>
              <span v-else>-</span>
            </el-descriptions-item>
            <el-descriptions-item label="响应体">
              <pre v-if="currentLog.responseBody" class="json-content">{{ formatJson(currentLog.responseBody) }}</pre>
              <span v-else>-</span>
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { adminAPI } from '@/apis/admin'
import { formatDate } from '@/utils/export'

// 数据
const loading = ref(false)
const tableData = ref([])
const statistics = ref(null)
const detailDialogVisible = ref(false)
const currentLog = ref(null)
const dateRange = ref(null)
const activeTab = ref('basic')

// 搜索表单
const searchForm = reactive({
  provider: '',
  apiType: '',
  userId: null,
  success: null,
  startTime: null,
  endTime: null
})

// 分页
const pagination = reactive({
  page: 1,
  size: 10,
  total: 0
})

// 序号计算
const indexMethod = (index) => {
  return (pagination.page - 1) * pagination.size + index + 1
}

// 获取外部接口调用记录列表
const fetchLogList = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      size: pagination.size,
      ...searchForm
    }
    
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    
    const res = await adminAPI.getExternalApiLogs(params)
    if (res.code === 200 && res.data) {
      tableData.value = res.data.items || []
      pagination.total = res.data.total || 0
    } else {
      ElMessage.error(res.message || '获取调用记录失败')
      tableData.value = []
      pagination.total = 0
    }
  } catch (error) {
    console.error('获取外部接口调用记录失败:', error)
    ElMessage.error('获取调用记录失败')
    tableData.value = []
    pagination.total = 0
  } finally {
    loading.value = false
  }
}

// 获取统计信息
const fetchStatistics = async () => {
  try {
    const params = {
      provider: searchForm.provider || undefined,
      apiType: searchForm.apiType || undefined,
      startTime: searchForm.startTime || undefined,
      endTime: searchForm.endTime || undefined
    }
    
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === undefined) {
        delete params[key]
      }
    })
    
    const res = await adminAPI.getExternalApiLogStatistics(params)
    if (res.code === 200 && res.data) {
      statistics.value = res.data
    }
  } catch (error) {
    console.error('获取统计信息失败:', error)
  }
}

// 搜索
const handleSearch = () => {
  pagination.page = 1
  fetchLogList()
  fetchStatistics()
}

// 重置
const handleReset = () => {
  searchForm.provider = ''
  searchForm.apiType = ''
  searchForm.userId = null
  searchForm.success = null
  searchForm.startTime = null
  searchForm.endTime = null
  dateRange.value = null
  pagination.page = 1
  fetchLogList()
  fetchStatistics()
}

// 刷新
const handleRefresh = () => {
  fetchLogList()
  fetchStatistics()
}

// 日期范围变化
const handleDateRangeChange = (dates) => {
  if (dates && dates.length === 2) {
    searchForm.startTime = dates[0]
    searchForm.endTime = dates[1]
  } else {
    searchForm.startTime = null
    searchForm.endTime = null
  }
}

// 分页大小变化
const handleSizeChange = (size) => {
  pagination.size = size
  pagination.page = 1
  fetchLogList()
}

// 页码变化
const handlePageChange = (page) => {
  pagination.page = page
  fetchLogList()
}

// 行点击
const handleRowClick = (row) => {
  handleViewDetail(row)
}

// 查看详情
const handleViewDetail = async (row) => {
  try {
    const res = await adminAPI.getExternalApiLogDetail(row.id)
    if (res.code === 200 && res.data) {
      currentLog.value = res.data
      activeTab.value = 'basic'
      detailDialogVisible.value = true
    } else {
      ElMessage.error(res.message || '获取详情失败')
    }
  } catch (error) {
    console.error('获取详情失败:', error)
    ElMessage.error('获取详情失败')
  }
}

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  return formatDate(dateTime, 'YYYY-MM-DD HH:mm:ss')
}

// 格式化响应时间
const formatResponseTime = (time) => {
  if (!time) return '-'
  if (time < 1000) {
    return `${time}ms`
  }
  return `${(time / 1000).toFixed(2)}s`
}

// 格式化百分比
const formatPercent = (rate) => {
  if (rate === null || rate === undefined) return '0.00%'
  return `${(rate * 100).toFixed(2)}%`
}

// 格式化JSON
const formatJson = (jsonString) => {
  if (!jsonString) return ''
  try {
    const obj = typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString
    return JSON.stringify(obj, null, 2)
  } catch (e) {
    return jsonString
  }
}

// 初始化
onMounted(() => {
  fetchLogList()
  fetchStatistics()
})
</script>

<style lang="scss" scoped>
.external-api-log-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    .header-actions {
      display: flex;
      gap: 10px;
    }
  }
  
  .statistics-cards {
    margin-bottom: 20px;
    
    .stat-card {
      .stat-item {
        text-align: center;
        
        .stat-label {
          font-size: 14px;
          color: #666;
          margin-bottom: 10px;
        }
        
        .stat-value {
          font-size: 24px;
          font-weight: bold;
          color: #333;
        }
      }
      
      &.success .stat-value {
        color: #67c23a;
      }
      
      &.danger .stat-value {
        color: #f56c6c;
      }
    }
  }
  
  .search-form {
    margin-bottom: 20px;
  }
  
  .pagination {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  
  .json-content {
    background: #f5f5f5;
    padding: 10px;
    border-radius: 4px;
    max-height: 400px;
    overflow: auto;
    font-size: 12px;
    line-height: 1.5;
    white-space: pre-wrap;
    word-break: break-all;
  }
}
</style>

