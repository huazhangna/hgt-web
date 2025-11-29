<template>
    <div class="login-log-management">
      <el-card>
        <template #header>
          <div class="card-header">
            <span>登录日志管理</span>
            <div class="header-actions">
              <el-button type="primary" @click="handleRefresh">刷新</el-button>
              <el-button type="danger" @click="handleCleanOldLogs" :disabled="cleaning">
                <el-icon><Delete /></el-icon>
                清理旧日志
              </el-button>
            </div>
          </div>
        </template>
        
        <!-- 统计信息卡片 -->
        <div class="statistics-cards" v-if="statistics">
          <el-row :gutter="20">
            <el-col :span="6">
              <el-card shadow="hover" class="stat-card">
                <div class="stat-item">
                  <div class="stat-label">总登录次数</div>
                  <div class="stat-value">{{ statistics.totalLogins || 0 }}</div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover" class="stat-card success">
                <div class="stat-item">
                  <div class="stat-label">成功登录</div>
                  <div class="stat-value">{{ statistics.successLogins || 0 }}</div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover" class="stat-card danger">
                <div class="stat-item">
                  <div class="stat-label">失败登录</div>
                  <div class="stat-value">{{ statistics.failedLogins || 0 }}</div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover" class="stat-card">
                <div class="stat-item">
                  <div class="stat-label">成功率</div>
                  <div class="stat-value">{{ statistics.successRate || '0.00%' }}</div>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </div>
  
        <!-- 搜索表单 -->
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="用户ID">
            <el-input 
              v-model.number="searchForm.userId" 
              placeholder="请输入用户ID" 
              clearable 
              style="width: 150px"
              @keyup.enter="handleSearch"
            />
          </el-form-item>
          <el-form-item label="用户名">
            <el-input 
              v-model="searchForm.username" 
              placeholder="请输入用户名" 
              clearable 
              style="width: 150px"
              @keyup.enter="handleSearch"
            />
          </el-form-item>
          <el-form-item label="登录状态">
            <el-select v-model="searchForm.loginStatus" placeholder="全部" clearable style="width: 120px">
              <el-option label="成功" value="SUCCESS" />
              <el-option label="失败" value="FAILED" />
              <el-option label="被阻止" value="BLOCKED" />
            </el-select>
          </el-form-item>
          <el-form-item label="登录类型">
            <el-select v-model="searchForm.loginType" placeholder="全部" clearable style="width: 150px">
              <el-option label="用户名密码" value="USERNAME_PASSWORD" />
              <el-option label="短信验证码" value="SMS_CODE" />
            </el-select>
          </el-form-item>
          <el-form-item label="IP地址">
            <el-input 
              v-model="searchForm.ipAddress" 
              placeholder="请输入IP地址" 
              clearable 
              style="width: 150px"
              @keyup.enter="handleSearch"
            />
          </el-form-item>
          <el-form-item label="登录时间">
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
          empty-text="暂无登录日志"
          @row-click="handleRowClick"
        >
          <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
          <el-table-column prop="id" label="日志ID" width="100" align="center" />
          <el-table-column prop="userId" label="用户ID" width="100" align="center" />
          <el-table-column prop="username" label="用户名" width="150" show-overflow-tooltip />
          <el-table-column prop="loginTypeLabel" label="登录类型" width="120" align="center">
            <template #default="{ row }">
              <el-tag size="small" type="info">{{ row.loginTypeLabel }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="loginStatusLabel" label="登录状态" width="100" align="center">
            <template #default="{ row }">
              <el-tag 
                size="small" 
                :type="row.loginStatus === 'SUCCESS' ? 'success' : row.loginStatus === 'FAILED' ? 'danger' : 'warning'"
              >
                {{ row.loginStatusLabel }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="ipAddress" label="IP地址" width="150" show-overflow-tooltip />
          <el-table-column prop="location" label="登录地点" width="150" show-overflow-tooltip>
            <template #default="{ row }">
              {{ row.location || '-' }}
            </template>
          </el-table-column>
          <el-table-column prop="deviceTypeLabel" label="设备类型" width="100" align="center">
            <template #default="{ row }">
              <el-tag size="small" type="info">{{ row.deviceTypeLabel }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="browser" label="浏览器" width="120" show-overflow-tooltip>
            <template #default="{ row }">
              {{ row.browser || '-' }}
            </template>
          </el-table-column>
          <el-table-column prop="os" label="操作系统" width="120" show-overflow-tooltip>
            <template #default="{ row }">
              {{ row.os || '-' }}
            </template>
          </el-table-column>
          <el-table-column prop="loginTime" label="登录时间" width="180" align="center">
            <template #default="{ row }">
              {{ formatDateTime(row.loginTime) }}
            </template>
          </el-table-column>
          <el-table-column prop="sessionDurationFormatted" label="会话时长" width="120" align="center">
            <template #default="{ row }">
              {{ row.sessionDurationFormatted || '-' }}
            </template>
          </el-table-column>
          <el-table-column prop="failReason" label="失败原因" min-width="200" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row.failReason" style="color: #f56c6c;">{{ row.failReason }}</span>
              <span v-else>-</span>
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
        title="登录日志详情"
        width="800px"
        :close-on-click-modal="false"
      >
        <el-descriptions :column="2" border v-if="currentLog">
          <el-descriptions-item label="日志ID">{{ currentLog.id }}</el-descriptions-item>
          <el-descriptions-item label="用户ID">{{ currentLog.userId || '-' }}</el-descriptions-item>
          <el-descriptions-item label="用户名">{{ currentLog.username }}</el-descriptions-item>
          <el-descriptions-item label="登录类型">
            <el-tag size="small" type="info">{{ currentLog.loginTypeLabel }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="登录状态">
            <el-tag 
              size="small" 
              :type="currentLog.loginStatus === 'SUCCESS' ? 'success' : currentLog.loginStatus === 'FAILED' ? 'danger' : 'warning'"
            >
              {{ currentLog.loginStatusLabel }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="IP地址">{{ currentLog.ipAddress }}</el-descriptions-item>
          <el-descriptions-item label="登录地点">{{ currentLog.location || '-' }}</el-descriptions-item>
          <el-descriptions-item label="设备类型">
            <el-tag size="small" type="info">{{ currentLog.deviceTypeLabel }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="浏览器">{{ currentLog.browser || '-' }}</el-descriptions-item>
          <el-descriptions-item label="操作系统">{{ currentLog.os || '-' }}</el-descriptions-item>
          <el-descriptions-item label="登录时间" :span="2">
            {{ formatDateTime(currentLog.loginTime) }}
          </el-descriptions-item>
          <el-descriptions-item label="登出时间" :span="2">
            {{ currentLog.logoutTime ? formatDateTime(currentLog.logoutTime) : '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="会话时长" :span="2">
            {{ currentLog.sessionDurationFormatted || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="用户代理" :span="2">
            <el-text style="word-break: break-all;">{{ currentLog.userAgent || '-' }}</el-text>
          </el-descriptions-item>
          <el-descriptions-item label="失败原因" :span="2" v-if="currentLog.failReason">
            <el-text type="danger">{{ currentLog.failReason }}</el-text>
          </el-descriptions-item>
        </el-descriptions>
        <template #footer>
          <el-button @click="detailDialogVisible = false">关闭</el-button>
        </template>
      </el-dialog>
  
      <!-- 清理旧日志对话框 -->
      <el-dialog
        v-model="cleanDialogVisible"
        title="清理旧日志"
        width="500px"
        :close-on-click-modal="false"
      >
        <el-form :model="cleanForm" label-width="120px">
          <el-form-item label="清理时间">
            <el-date-picker
              v-model="cleanForm.beforeTime"
              type="datetime"
              placeholder="选择时间，该时间之前的日志将被清理"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="YYYY-MM-DD HH:mm:ss"
              style="width: 100%"
            />
          </el-form-item>
          <el-alert
            title="警告"
            type="warning"
            :closable="false"
            style="margin-top: 10px;"
          >
            <template #default>
              <div>此操作将永久删除指定时间之前的所有登录日志，且无法恢复！请谨慎操作。</div>
            </template>
          </el-alert>
        </el-form>
        <template #footer>
          <el-button @click="cleanDialogVisible = false">取消</el-button>
          <el-button type="danger" @click="handleConfirmClean" :loading="cleaning">确认清理</el-button>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, onMounted, computed } from 'vue'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { adminAPI } from '@/apis/admin'
  import { Delete } from '@element-plus/icons-vue'
  import { logger } from '@/utils/logger'
  
  // 数据
  const loading = ref(false)
  const cleaning = ref(false)
  const tableData = ref([])
  const statistics = ref(null)
  const detailDialogVisible = ref(false)
  const cleanDialogVisible = ref(false)
  const currentLog = ref(null)
  const dateRange = ref(null)
  
  // 搜索表单
  const searchForm = reactive({
    userId: null,
    username: '',
    loginStatus: '',
    loginType: '',
    ipAddress: '',
    startTime: null,
    endTime: null
  })
  
  // 清理表单
  const cleanForm = reactive({
    beforeTime: ''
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
  
  // 获取登录日志列表
  const fetchLoginLogList = async () => {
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
      
      const response = await adminAPI.getLoginLogList(params)
      if (response.code === 200 && response.data) {
        tableData.value = response.data.items || []
        pagination.total = response.data.total || 0
      } else {
        ElMessage.error(response.message || '获取登录日志列表失败')
      }
    } catch (error) {
      logger.error('登录日志', '获取登录日志列表失败', error)
      ElMessage.error('获取登录日志列表失败')
    } finally {
      loading.value = false
    }
  }
  
  // 获取统计信息
  const fetchStatistics = async () => {
    try {
      const params = {}
      if (searchForm.startTime) {
        params.startTime = searchForm.startTime
      }
      if (searchForm.endTime) {
        params.endTime = searchForm.endTime
      }
      
      const response = await adminAPI.getLoginStatistics(params)
      if (response.code === 200 && response.data) {
        statistics.value = response.data
      }
    } catch (error) {
      logger.error('登录日志', '获取统计信息失败', error)
    }
  }
  
  // 搜索
  const handleSearch = () => {
    pagination.page = 1
    fetchLoginLogList()
    fetchStatistics()
  }
  
  // 重置
  const handleReset = () => {
    searchForm.userId = null
    searchForm.username = ''
    searchForm.loginStatus = ''
    searchForm.loginType = ''
    searchForm.ipAddress = ''
    searchForm.startTime = null
    searchForm.endTime = null
    dateRange.value = null
    pagination.page = 1
    fetchLoginLogList()
    fetchStatistics()
  }
  
  // 日期范围变化
  const handleDateRangeChange = (value) => {
    if (value && value.length === 2) {
      searchForm.startTime = value[0]
      searchForm.endTime = value[1]
    } else {
      searchForm.startTime = null
      searchForm.endTime = null
    }
  }
  
  // 刷新
  const handleRefresh = () => {
    fetchLoginLogList()
    fetchStatistics()
  }
  
  // 分页变化
  const handlePageChange = (page) => {
    pagination.page = page
    fetchLoginLogList()
  }
  
  const handleSizeChange = (size) => {
    pagination.size = size
    pagination.page = 1
    fetchLoginLogList()
  }
  
  // 查看详情
  const handleViewDetail = async (row) => {
    try {
      const response = await adminAPI.getLoginLogDetail(row.id)
      if (response.code === 200 && response.data) {
        currentLog.value = response.data
        detailDialogVisible.value = true
      } else {
        ElMessage.error(response.message || '获取日志详情失败')
      }
    } catch (error) {
      logger.error('登录日志', '获取日志详情失败', error)
      ElMessage.error('获取日志详情失败')
    }
  }
  
  // 行点击
  const handleRowClick = (row) => {
    handleViewDetail(row)
  }
  
  // 清理旧日志
  const handleCleanOldLogs = () => {
    cleanForm.beforeTime = ''
    cleanDialogVisible.value = true
  }
  
  // 确认清理
  const handleConfirmClean = async () => {
    if (!cleanForm.beforeTime) {
      ElMessage.warning('请选择清理时间')
      return
    }
    
    try {
      await ElMessageBox.confirm(
        `确定要清理 ${cleanForm.beforeTime} 之前的所有登录日志吗？此操作不可恢复！`,
        '确认清理',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
      
      cleaning.value = true
      const response = await adminAPI.cleanOldLogs(cleanForm.beforeTime)
      if (response.code === 200) {
        ElMessage.success(`清理成功，共清理 ${response.data?.deletedCount || 0} 条记录`)
        cleanDialogVisible.value = false
        handleRefresh()
      } else {
        ElMessage.error(response.message || '清理失败')
      }
    } catch (error) {
      if (error !== 'cancel') {
        logger.error('登录日志', '清理旧日志失败', error)
        ElMessage.error('清理旧日志失败')
      }
    } finally {
      cleaning.value = false
    }
  }
  
  // 格式化日期时间
  const formatDateTime = (dateTime) => {
    if (!dateTime) return '-'
    const date = new Date(dateTime)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }
  
  // 初始化
  onMounted(() => {
    fetchLoginLogList()
    fetchStatistics()
  })
  </script>
  
  <style lang="scss" scoped>
  .login-log-management {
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
            margin-bottom: 8px;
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
    
    // 表格行点击样式
    :deep(.el-table__row) {
      cursor: pointer;
      
      &:hover {
        background-color: #f5f7fa;
      }
    }
    
    // 详情对话框样式
    :deep(.el-descriptions__label) {
      font-weight: 600;
      width: 120px;
    }
    
    // 统计卡片动画
    .stat-card {
      transition: all 0.3s;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }
    }
  }
</style>