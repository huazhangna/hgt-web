<template>
  <div class="admin-consultant-talent-interests">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>人才意向记录</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="关键词">
          <el-input 
            v-model="searchForm.keyword" 
            placeholder="备注关键词" 
            clearable 
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="意向类型">
          <el-select v-model="searchForm.intentionType" placeholder="请选择" clearable style="width: 150px">
            <el-option label="全部" value="" />
            <el-option label="感兴趣" value="INTERESTED" />
            <el-option label="查看详情" value="DETAIL_VIEW" />
            <el-option label="进一步了解" value="FURTHER_INQUIRY" />
          </el-select>
        </el-form-item>
        <el-form-item label="招聘者ID">
          <el-input 
            v-model.number="searchForm.recruiterId" 
            placeholder="招聘者ID" 
            clearable 
            style="width: 150px"
          />
        </el-form-item>
        <el-form-item label="公司ID">
          <el-input 
            v-model.number="searchForm.companyId" 
            placeholder="公司ID" 
            clearable 
            style="width: 150px"
          />
        </el-form-item>
        <el-form-item label="人才ID">
          <el-input 
            v-model.number="searchForm.talentUserId" 
            placeholder="人才ID" 
            clearable 
            style="width: 150px"
          />
        </el-form-item>
        <el-form-item label="操作时间">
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
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 统计卡片 -->
      <div class="statistics-cards">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-label">总记录数</div>
            <div class="stat-value">{{ statistics.totalIntentions || 0 }}</div>
          </div>
        </el-card>
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-label">今日新增</div>
            <div class="stat-value">{{ statistics.todayIntentions || 0 }}</div>
          </div>
        </el-card>
      </div>

      <!-- 数据表格 -->
      <el-table 
        v-loading="loading" 
        :data="tableData" 
        border 
        style="width: 100%"
        empty-text="暂无数据"
      >
        <el-table-column type="index" label="序号" width="60" align="center" :index="indexMethod" />
        <el-table-column prop="id" label="记录ID" width="100" />
        <el-table-column prop="actionTime" label="操作时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.actionTime) }}
          </template>
        </el-table-column>
        <el-table-column label="招聘者" width="150">
          <template #default="{ row }">
            <div class="user-info">
              <el-avatar :size="32" :src="row.recruiterAvatar">
                {{ row.recruiterName?.charAt(0) || 'R' }}
              </el-avatar>
              <span class="user-name">{{ row.recruiterName || '未知' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="companyName" label="公司名称" width="150" show-overflow-tooltip />
        <el-table-column label="人才" width="150">
          <template #default="{ row }">
            <div class="user-info">
              <el-avatar :size="32" :src="row.talentAvatar">
                {{ row.talentName?.charAt(0) || 'T' }}
              </el-avatar>
              <span class="user-name">{{ row.talentName || '未知' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="talentExpectedPosition" label="期望职位" width="120" show-overflow-tooltip />
        <el-table-column prop="intentionType" label="意向类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getIntentionTypeTagType(row.intentionType)">
              {{ row.intentionTypeText || row.intentionType }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="source" label="来源" width="120">
          <template #default="{ row }">
            {{ row.sourceText || row.source }}
          </template>
        </el-table-column>
        <el-table-column prop="viewDuration" label="查看时长" width="100">
          <template #default="{ row }">
            {{ row.viewDuration ? `${row.viewDuration}秒` : '-' }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleView(row)">查看详情</el-button>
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
      v-model="detailDialogVisible" 
      title="意向记录详情" 
      width="900px"
      :close-on-click-modal="false"
    >
      <div v-if="currentDetail" class="detail-content">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="记录ID">{{ currentDetail.id }}</el-descriptions-item>
          <el-descriptions-item label="意向类型">
            <el-tag :type="getIntentionTypeTagType(currentDetail.intentionType)">
              {{ currentDetail.intentionTypeText || currentDetail.intentionType }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="来源">{{ currentDetail.sourceText || currentDetail.source }}</el-descriptions-item>
          <el-descriptions-item label="查看时长">
            {{ currentDetail.viewDuration ? `${currentDetail.viewDuration}秒` : '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="操作时间">{{ formatDate(currentDetail.actionTime) }}</el-descriptions-item>
          <el-descriptions-item label="备注">{{ currentDetail.remark || '无' }}</el-descriptions-item>
        </el-descriptions>

        <el-divider>招聘者信息</el-divider>
        <el-descriptions v-if="currentDetail.recruiterInfo" :column="2" border>
          <el-descriptions-item label="招聘者ID">{{ currentDetail.recruiterInfo.recruiterId }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ currentDetail.recruiterInfo.recruiterName }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ currentDetail.recruiterInfo.recruiterPhone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ currentDetail.recruiterInfo.recruiterEmail }}</el-descriptions-item>
        </el-descriptions>

        <el-divider>公司信息</el-divider>
        <el-descriptions v-if="currentDetail.companyInfo" :column="2" border>
          <el-descriptions-item label="公司ID">{{ currentDetail.companyInfo.companyId }}</el-descriptions-item>
          <el-descriptions-item label="公司名称">{{ currentDetail.companyInfo.companyName }}</el-descriptions-item>
          <el-descriptions-item label="行业">{{ currentDetail.companyInfo.companyIndustry }}</el-descriptions-item>
          <el-descriptions-item label="规模">{{ currentDetail.companyInfo.companyScale }}</el-descriptions-item>
          <el-descriptions-item label="认证状态">
            <el-tag :type="currentDetail.companyInfo.isVerified ? 'success' : 'info'">
              {{ currentDetail.companyInfo.isVerified ? '已认证' : '未认证' }}
            </el-tag>
          </el-descriptions-item>
        </el-descriptions>

        <el-divider>人才信息</el-divider>
        <el-descriptions v-if="currentDetail.talentInfo" :column="2" border>
          <el-descriptions-item label="人才ID">{{ currentDetail.talentInfo.talentUserId }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ currentDetail.talentInfo.talentName }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ currentDetail.talentInfo.talentPhone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ currentDetail.talentInfo.talentEmail }}</el-descriptions-item>
          <el-descriptions-item label="期望职位">{{ currentDetail.talentInfo.expectedPosition }}</el-descriptions-item>
          <el-descriptions-item label="期望城市">{{ currentDetail.talentInfo.expectedWorkCity }}</el-descriptions-item>
          <el-descriptions-item label="期望薪资">{{ currentDetail.talentInfo.expectedSalaryRange }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { formatDate } from '@/utils/export'

const loading = ref(false)
const tableData = ref([])
const statistics = ref({
  totalIntentions: 0,
  todayIntentions: 0
})
const searchForm = reactive({
  keyword: '',
  intentionType: '',
  recruiterId: null,
  companyId: null,
  talentUserId: null,
  startDate: '',
  endDate: ''
})
const dateRange = ref(null)

const pagination = ref({
  page: 1,
  size: 10,
  total: 0
})

const detailDialogVisible = ref(false)
const currentDetail = ref(null)

// 监听日期范围变化
watch(dateRange, (val) => {
  if (val && val.length === 2) {
    searchForm.startDate = val[0]
    searchForm.endDate = val[1]
  } else {
    searchForm.startDate = ''
    searchForm.endDate = ''
  }
})

// 获取意向记录列表
const fetchTalentIntentions = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.value.page,
      size: pagination.value.size,
      ...searchForm
    }
    // 移除空值
    Object.keys(params).forEach(key => {
      if (params[key] === '' || params[key] === null || params[key] === undefined) {
        delete params[key]
      }
    })
    
    const res = await adminAPI.getConsultantTalentIntentions(params)
    if (res.code === 200) {
      tableData.value = res.data?.items || []
      pagination.value.total = res.data?.total || 0
    } else {
      ElMessage.error(res.message || '获取意向记录列表失败')
    }
  } catch (error) {
    console.error('获取意向记录列表失败:', error)
    ElMessage.error('获取意向记录列表失败')
  } finally {
    loading.value = false
  }
}

// 获取统计信息
const fetchStatistics = async () => {
  try {
    const params = {}
    if (searchForm.startDate) params.startDate = searchForm.startDate
    if (searchForm.endDate) params.endDate = searchForm.endDate
    
    const res = await adminAPI.getConsultantTalentIntentionStatistics(params)
    if (res.code === 200) {
      statistics.value = {
        totalIntentions: res.data?.totalIntentions || 0,
        todayIntentions: res.data?.todayIntentions || 0
      }
    }
  } catch (error) {
    console.error('获取统计信息失败:', error)
  }
}

// 获取记录详情
const fetchIntentionDetail = async (intentionId) => {
  try {
    const res = await adminAPI.getConsultantTalentIntentionDetail(intentionId)
    if (res.code === 200) {
      currentDetail.value = res.data
      detailDialogVisible.value = true
    } else {
      ElMessage.error(res.message || '获取记录详情失败')
    }
  } catch (error) {
    console.error('获取记录详情失败:', error)
    ElMessage.error('获取记录详情失败')
  }
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  fetchTalentIntentions()
  fetchStatistics()
}

// 重置
const handleReset = () => {
  searchForm.keyword = ''
  searchForm.intentionType = ''
  searchForm.recruiterId = null
  searchForm.companyId = null
  searchForm.talentUserId = null
  searchForm.startDate = ''
  searchForm.endDate = ''
  dateRange.value = null
  pagination.value.page = 1
  fetchTalentIntentions()
  fetchStatistics()
}

// 刷新
const handleRefresh = () => {
  fetchTalentIntentions()
  fetchStatistics()
}

// 查看详情
const handleView = (row) => {
  fetchIntentionDetail(row.id)
}

// 分页
const handleSizeChange = (size) => {
  pagination.value.size = size
  pagination.value.page = 1
  fetchTalentIntentions()
}

const handlePageChange = (page) => {
  pagination.value.page = page
  fetchTalentIntentions()
}

// 序号计算
const indexMethod = (index) => {
  return (pagination.value.page - 1) * pagination.value.size + index + 1
}

// 意向类型标签类型
const getIntentionTypeTagType = (type) => {
  const typeMap = {
    'INTERESTED': 'success',
    'DETAIL_VIEW': 'info',
    'FURTHER_INQUIRY': 'warning'
  }
  return typeMap[type] || ''
}

onMounted(() => {
  fetchTalentIntentions()
  fetchStatistics()
})
</script>

<style lang="scss" scoped>
.admin-consultant-talent-interests {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .search-form {
    margin-bottom: 20px;
  }

  .statistics-cards {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;

    .el-card {
      flex: 1;
    }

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
        color: #1890ff;
      }
    }
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 8px;

    .user-name {
      font-weight: 500;
    }
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
