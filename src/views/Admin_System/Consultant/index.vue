<template>
  <div class="admin-consultant">
    <el-tabs v-model="activeTab" @tab-change="handleTabChange">
      <el-tab-pane label="求职申请管理" name="applications">
        <RouterView />
      </el-tab-pane>
      <el-tab-pane label="人才意向记录" name="talent-intentions">
        <RouterView />
      </el-tab-pane>
      <el-tab-pane label="顾问服务统计" name="statistics">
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
const activeTab = ref('applications')

// 根据路由设置激活的tab
watch(() => route.path, (path) => {
  if (path.includes('talent-intentions')) {
    activeTab.value = 'talent-intentions'
  } else if (path.includes('statistics')) {
    activeTab.value = 'statistics'
  } else {
    activeTab.value = 'applications'
  }
}, { immediate: true })

const handleTabChange = (name) => {
  if (name === 'talent-intentions') {
    router.push('/admin/consultant/talent-intentions')
  } else if (name === 'statistics') {
    router.push('/admin/consultant/statistics')
  } else {
    router.push('/admin/consultant/applications')
  }
}
</script>

<style lang="scss" scoped>
.admin-consultant {
  :deep(.el-tabs__content) {
    padding-top: 20px;
  }
}
</style>
