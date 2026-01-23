<template>
  <div class="jobseekers-management">
    <UserList :config="config" @view-resume="handleViewResume" />
    
    <!-- 简历详情抽屉 -->
    <el-drawer
      v-model="resumeDrawerVisible"
      :title="resumeDrawerTitle"
      size="600px"
      :before-close="handleResumeDrawerClose"
    >
      <div v-loading="resumeLoading" style="min-height: 200px;">
        <div v-if="!resumeLoading && !resumeDetail" class="empty-state">
          <el-empty description="该用户尚未创建简历" />
        </div>
        <ResumeDetailContent 
          v-else-if="resumeDetail" 
          :resume="resumeDetail" 
          :userId="currentUserId"
        />
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import UserList from '@/components/Admin/UserList.vue'
import { jobseekerConfig } from '../userListConfig.js'
import { adminAPI } from '@/apis/admin'
import { handleApiError } from '@/utils/errorHandler'
import ResumeDetailContent from '../AllUsers/components/ResumeDetailContent.vue'

const config = jobseekerConfig

// 为配置添加查看回调，点击"查看"按钮时显示简历
config.onView = (row, userId, router) => {
  // 对于求职者，点击查看时显示简历
  handleViewResume(row)
}

// 简历详情抽屉
const resumeDrawerVisible = ref(false)
const resumeLoading = ref(false)
const resumeDetail = ref(null)
const resumeDrawerTitle = ref('简历详情')
const currentUserId = ref(null)

// 查看简历详情
const handleViewResume = async (row) => {
  try {
    const userId = row.userId || row.id
    if (!userId) {
      ElMessage.error('用户ID不存在')
      return
    }
    
    // 保存当前用户ID
    currentUserId.value = userId
    
    // 如果是无简历的求职者，显示空状态
    if (!row.hasResume) {
      resumeDrawerTitle.value = `${row.nickname || row.username}的简历详情`
      resumeDetail.value = null
      resumeDrawerVisible.value = true
      return
    }
    
    // 加载简历详情
    resumeLoading.value = true
    resumeDrawerTitle.value = `${row.nickname || row.username}的简历详情`
    resumeDrawerVisible.value = true
    
    const res = await adminAPI.getUserResume(userId)
    if (res.code === 200) {
      if (res.data) {
        resumeDetail.value = res.data
      } else {
        resumeDetail.value = null
      }
    } else {
      ElMessage.error(res.message || '获取简历详情失败')
      resumeDetail.value = null
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取简历详情失败' })
    resumeDetail.value = null
  } finally {
    resumeLoading.value = false
  }
}

// 关闭简历抽屉
const handleResumeDrawerClose = () => {
  resumeDetail.value = null
  currentUserId.value = null
  resumeDrawerVisible.value = false
}
</script>

<style lang="scss" scoped>
.jobseekers-management {
  .empty-state {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 300px;
  }
}
</style>

