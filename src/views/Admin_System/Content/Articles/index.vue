<template>
  <div class="admin-content-articles">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>广场内容审核</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="标题/内容" clearable />
        </el-form-item>
        <el-form-item label="审核状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable>
            <el-option label="待审核" value="PENDING" />
            <el-option label="已通过" value="APPROVED" />
            <el-option label="已拒绝" value="REJECTED" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 批量操作栏 -->
      <transition name="fade">
        <div v-if="selectedRows.length > 0" class="batch-actions">
          <span class="selected-count">已选择 <strong>{{ selectedRows.length }}</strong> 项</span>
          <el-button type="success" size="small" @click="handleBatchApprove" :loading="batchLoading">
            批量通过
          </el-button>
          <el-button type="danger" size="small" @click="handleBatchReject" :loading="batchLoading">
            批量拒绝
          </el-button>
          <el-button type="info" size="small" @click="handleClearSelection">取消选择</el-button>
        </div>
      </transition>

      <!-- 数据表格 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        @selection-change="handleSelectionChange"
        empty-text="暂无数据"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="articleId" label="ID" width="80">
          <template #default="{ row }">
            {{ row.articleId || row.id }}
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="userId" label="用户ID" width="100" />
        <el-table-column prop="topic" label="话题" width="120" show-overflow-tooltip />
        <el-table-column prop="content" label="内容" min-width="300" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-html="row.content?.substring(0, 100)"></span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="审核状态" width="120">
          <template #default="{ row }">
            <el-tag :type="getStatusTag(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="likeNum" label="点赞" width="80" align="center" />
        <el-table-column prop="commentNum" label="评论" width="80" align="center" />
        <el-table-column prop="forwardNum" label="转发" width="80" align="center" />
        <el-table-column prop="createTime" label="发布时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.createTime, 'YYYY-MM-DD HH:mm') }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-button 
              v-if="row.status === 'PENDING'"
              type="success" 
              link 
              @click="handleAudit(row, 'APPROVED')"
            >
              通过
            </el-button>
            <el-button 
              v-if="row.status === 'PENDING'"
              type="danger" 
              link 
              @click="handleAudit(row, 'REJECTED')"
            >
              拒绝
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          :current-page="pagination.page"
          :page-size="pagination.size"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 审核对话框 -->
    <el-dialog
      v-model="auditDialogVisible"
      :title="auditForm.status === 'APPROVED' ? '审核通过' : '审核拒绝'"
      width="500px"
    >
      <el-form :model="auditForm" label-width="80px">
        <el-form-item label="审核结果">
          <el-tag :type="auditForm.status === 'APPROVED' ? 'success' : 'danger'">
            {{ auditForm.status === 'APPROVED' ? '通过' : '拒绝' }}
          </el-tag>
        </el-form-item>
        <el-form-item label="审核备注">
          <el-input
            v-model="auditForm.remark"
            type="textarea"
            :rows="4"
            placeholder="请输入审核备注（可选）"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="auditDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmAudit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 查看详情对话框 -->
    <el-dialog
      v-model="viewDialogVisible"
      title="内容详情"
      width="800px"
    >
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="文章ID">{{ currentRow.articleId || currentRow.id }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ currentRow.userId }}</el-descriptions-item>
        <el-descriptions-item label="标题">{{ currentRow.title }}</el-descriptions-item>
        <el-descriptions-item label="话题">{{ currentRow.topic || '无' }}</el-descriptions-item>
        <el-descriptions-item label="审核状态">
          <el-tag :type="getStatusTag(currentRow.status)">
            {{ getStatusText(currentRow.status) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="发布时间">{{ formatDate(currentRow.createTime) }}</el-descriptions-item>
        <el-descriptions-item label="点赞数">{{ currentRow.likeNum || 0 }}</el-descriptions-item>
        <el-descriptions-item label="评论数">{{ currentRow.commentNum || 0 }}</el-descriptions-item>
        <el-descriptions-item label="转发数">{{ currentRow.forwardNum || 0 }}</el-descriptions-item>
        <el-descriptions-item label="更新时间" v-if="currentRow.updateTime">
          {{ formatDate(currentRow.updateTime) }}
        </el-descriptions-item>
        <el-descriptions-item label="内容" :span="2">
          <div v-html="currentRow.content" class="content-preview"></div>
        </el-descriptions-item>
        <el-descriptions-item label="图片" :span="2" v-if="currentRow.images">
          <div class="images-preview">
            <img 
              v-for="(img, index) in (currentRow.images.split(',').filter(i => i.trim()))" 
              :key="index"
              :src="img.trim()" 
              alt="图片"
              class="preview-image"
            />
          </div>
        </el-descriptions-item>
        <el-descriptions-item label="视频" :span="2" v-if="currentRow.videos">
          <div class="videos-preview">
            <video 
              v-for="(video, index) in (currentRow.videos.split(',').filter(v => v.trim()))" 
              :key="index"
              :src="video.trim()" 
              controls
              class="preview-video"
            />
          </div>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'
import { formatDate } from '@/utils/export'

const loading = ref(false)
const batchLoading = ref(false)
const tableData = ref([])
const selectedRows = ref([])
const searchForm = ref({
  keyword: '',
  status: ''
})

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const auditDialogVisible = ref(false)
const viewDialogVisible = ref(false)
const auditForm = ref({
  articleId: null,
  status: '',
  remark: ''
})
const currentRow = ref(null)

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}

// 选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 清除选择
const handleClearSelection = () => {
  selectedRows.value = []
}

// 获取列表数据
const fetchList = async () => {
  try {
    loading.value = true
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      ...searchForm.value
    }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    const res = await adminAPI.getSquareArticleList(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || res.data?.records || []
      pagination.value.total = res.data?.total || 0
    } else {
      handleApiError(new Error(res.message || '获取数据失败'))
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取数据失败' })
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchList()
}

// 重置
const handleReset = () => {
  searchForm.value = {
    keyword: '',
    status: ''
  }
  handleSearch()
}

// 刷新
const handleRefresh = () => {
  fetchList()
}

// 查看详情
const handleView = (row) => {
  currentRow.value = row
  viewDialogVisible.value = true
}

// 审核
const handleAudit = (row, status) => {
  auditForm.value = {
    articleId: row.articleId || row.id,
    status,
    remark: ''
  }
  auditDialogVisible.value = true
}

// 确认审核
const handleConfirmAudit = async () => {
  try {
    await adminAPI.auditSquareArticle(auditForm.value.articleId, {
      auditResult: auditForm.value.status,
      remark: auditForm.value.remark
    })
    showSuccess('审核成功')
    auditDialogVisible.value = false
    fetchList()
  } catch (error) {
    handleApiError(error, { defaultMessage: '审核失败' })
  }
}

// 批量通过
const handleBatchApprove = async () => {
  const pendingItems = selectedRows.value.filter(row => row.status === 'PENDING')
  if (pendingItems.length === 0) {
    ElMessage.warning('请选择待审核的内容')
    return
  }
  
  ElMessageBox.confirm(
    `确定要批量通过 ${pendingItems.length} 条内容吗？`,
    '批量审核确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(async () => {
    try {
      batchLoading.value = true
      const promises = pendingItems.map(item => 
        adminAPI.auditSquareArticle(item.articleId || item.id, { auditResult: 'APPROVED', remark: '批量审核通过' })
      )
      await Promise.all(promises)
      showSuccess(`成功通过 ${pendingItems.length} 条内容`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量审核失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
}

// 批量拒绝
const handleBatchReject = async () => {
  const pendingItems = selectedRows.value.filter(row => row.status === 'PENDING')
  if (pendingItems.length === 0) {
    ElMessage.warning('请选择待审核的内容')
    return
  }
  
  ElMessageBox.prompt(
    `确定要批量拒绝 ${pendingItems.length} 条内容吗？请输入拒绝原因：`,
    '批量审核确认',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      inputType: 'textarea',
      inputPlaceholder: '请输入拒绝原因'
    }
  ).then(async ({ value }) => {
    try {
      batchLoading.value = true
      const promises = pendingItems.map(item => 
        adminAPI.auditSquareArticle(item.articleId || item.id, { auditResult: 'REJECTED', remark: value || '批量审核拒绝' })
      )
      await Promise.all(promises)
      showSuccess(`成功拒绝 ${pendingItems.length} 条内容`)
      selectedRows.value = []
      fetchList()
    } catch (error) {
      handleApiError(error, { defaultMessage: '批量审核失败' })
    } finally {
      batchLoading.value = false
    }
  }).catch(() => {})
}

// 状态标签
const getStatusTag = (status) => {
  const map = {
    'PENDING': 'warning',
    'APPROVED': 'success',
    'REJECTED': 'danger'
  }
  return map[status] || 'info'
}

// 状态文本
const getStatusText = (status) => {
  const map = {
    'PENDING': '待审核',
    'APPROVED': '已通过',
    'REJECTED': '已拒绝'
  }
  return map[status] || '未知'
}

// 分页
const handleSizeChange = (size) => {
  pagination.value.size = size
  pagination.value.page = 1
  fetchList()
}

const handlePageChange = (page) => {
  pagination.value.page = page
  fetchList()
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.admin-content-articles {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }

  .search-form {
    margin-bottom: 20px;
  }

  .batch-actions {
    margin-bottom: 16px;
    padding: 12px 16px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 4px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
    
    .selected-count {
      color: #fff;
      font-size: 14px;
      font-weight: 500;
      
      strong {
        color: #ffd700;
        font-size: 16px;
      }
    }
    
    :deep(.el-button) {
      border-color: rgba(255, 255, 255, 0.3);
      color: #fff;
      
      &:hover {
        background-color: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.5);
      }
    }
  }
  
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s, transform 0.3s;
  }
  
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }

  .content-preview {
    max-height: 400px;
    overflow-y: auto;
    padding: 10px;
    background-color: #f5f7fa;
    border-radius: 4px;
  }

  .images-preview {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 10px;

    .preview-image {
      max-width: 200px;
      max-height: 200px;
      object-fit: cover;
      border-radius: 4px;
      cursor: pointer;
      transition: transform 0.2s;

      &:hover {
        transform: scale(1.05);
      }
    }
  }

  .videos-preview {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 10px;

    .preview-video {
      max-width: 300px;
      max-height: 200px;
      border-radius: 4px;
    }
  }
}
</style>
