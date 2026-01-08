<template>
  <div class="recruiters-management">
    <UserList :config="config" @view-company="handleViewCompany" />
    
    <!-- 公司详情抽屉 -->
    <el-drawer
      v-model="companyDrawerVisible"
      :title="companyDrawerTitle"
      size="800px"
      :before-close="handleCompanyDrawerClose"
    >
      <div v-loading="companyLoading" style="min-height: 200px;">
        <div v-if="!companyLoading && !companyDetail" class="empty-state">
          <el-empty description="该公司信息不存在" />
        </div>
        <CompanyDetailContent v-else-if="companyDetail" :company="companyDetail" />
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import UserList from '@/components/Admin/UserList.vue'
import { recruiterConfig } from '../userListConfig.js'
import { adminAPI } from '@/apis/admin'
import { handleApiError } from '@/utils/errorHandler'
import CompanyDetailContent from '../AllUsers/components/CompanyDetailContent.vue'

const config = recruiterConfig

// 为配置添加查看回调，点击公司名称时显示公司详情
config.onViewCompany = (row) => {
  handleViewCompany(row)
}

// 公司详情抽屉
const companyDrawerVisible = ref(false)
const companyLoading = ref(false)
const companyDetail = ref(null)
const companyDrawerTitle = ref('公司详情')

// 查看公司详情
const handleViewCompany = async (row) => {
  try {
    const companyId = row.companyId
    if (!companyId) {
      ElMessage.error('公司ID不存在')
      return
    }
    
    // 加载公司详情
    companyLoading.value = true
    companyDrawerTitle.value = `${row.companyName || '公司'}详情`
    companyDrawerVisible.value = true
    
    const res = await adminAPI.getCompanyDetail(companyId)
    if (res.code === 200) {
      if (res.data) {
        companyDetail.value = res.data
      } else {
        companyDetail.value = null
      }
    } else {
      ElMessage.error(res.message || '获取公司详情失败')
      companyDetail.value = null
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取公司详情失败' })
    companyDetail.value = null
  } finally {
    companyLoading.value = false
  }
}

// 关闭公司抽屉
const handleCompanyDrawerClose = () => {
  companyDetail.value = null
  companyDrawerVisible.value = false
}
</script>

<style lang="scss" scoped>
.recruiters-management {
  .empty-state {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 300px;
  }
}
</style>
