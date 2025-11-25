<template>
  <div class="admin-users">
    <el-tabs v-model="activeTab" @tab-change="handleTabChange">
      <el-tab-pane label="求职者管理" name="jobseekers">
        <RouterView />
      </el-tab-pane>
      <el-tab-pane label="招聘者管理" name="recruiters">
        <RouterView />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const activeTab = ref('jobseekers')

// 根据路由设置激活的tab
watch(() => route.path, (path) => {
  if (path.includes('recruiters')) {
    activeTab.value = 'recruiters'
  } else {
    activeTab.value = 'jobseekers'
  }
}, { immediate: true })

const handleTabChange = (name) => {
  if (name === 'recruiters') {
    router.push('/admin/users/recruiters')
  } else {
    router.push('/admin/users/jobseekers')
  }
}
</script>

<style lang="scss" scoped>
.admin-users {
  :deep(.el-tabs__content) {
    padding-top: 20px;
  }
}
</style>

