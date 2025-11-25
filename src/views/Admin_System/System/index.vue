<template>
  <div class="system-management">
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card>
          <template #header>
            <span>系统设置</span>
          </template>
          
          <el-tabs v-model="activeTab">
            <el-tab-pane label="系统信息" name="info">
              <el-descriptions :column="2" border>
                <el-descriptions-item label="系统名称">智能招聘系统</el-descriptions-item>
                <el-descriptions-item label="系统版本">v1.0.0</el-descriptions-item>
                <el-descriptions-item label="Java版本">Java 17</el-descriptions-item>
                <el-descriptions-item label="Spring Boot版本">3.1.12</el-descriptions-item>
                <el-descriptions-item label="数据库">MySQL 8.0</el-descriptions-item>
                <el-descriptions-item label="缓存">Redis</el-descriptions-item>
                <el-descriptions-item label="运行时间" :span="2">
                  {{ systemInfo.uptime || '--' }}
                </el-descriptions-item>
              </el-descriptions>
            </el-tab-pane>

            <el-tab-pane label="缓存管理" name="cache">
              <el-space direction="vertical" style="width: 100%">
                <el-card>
                  <template #header>
                    <span>字典缓存</span>
                  </template>
                  <p>清除字典数据缓存，清除后下次访问会重新加载。</p>
                  <el-button type="warning" @click="handleClearDictCache" :loading="cacheLoading">
                    清除字典缓存
                  </el-button>
                </el-card>

                <el-card>
                  <template #header>
                    <span>权限缓存</span>
                  </template>
                  <p>清除权限数据缓存，清除后下次访问会重新加载。</p>
                  <el-button type="warning" @click="handleClearPermissionCache" :loading="cacheLoading">
                    清除权限缓存
                  </el-button>
                </el-card>
              </el-space>
            </el-tab-pane>

            <el-tab-pane label="系统监控" name="monitor">
              <el-alert
                title="系统监控功能开发中..."
                type="info"
                :closable="false"
                show-icon
              />
              <p style="margin-top: 20px; color: #999;">
                系统监控功能包括：服务器资源监控、数据库连接监控、接口调用统计等。
              </p>
            </el-tab-pane>

            <el-tab-pane label="日志管理" name="logs">
              <el-alert
                title="日志管理功能开发中..."
                type="info"
                :closable="false"
                show-icon
              />
              <p style="margin-top: 20px; color: #999;">
                日志管理功能包括：系统日志查看、操作日志查询、错误日志分析等。
              </p>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeTab = ref('info')
const cacheLoading = ref(false)
const systemInfo = ref({
  uptime: '--'
})

// 清除字典缓存
const handleClearDictCache = () => {
  ElMessageBox.confirm('确定要清除字典缓存吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      cacheLoading.value = true
      await adminAPI.clearDictCache()
      ElMessage.success('缓存清除成功')
    } catch (error) {
      ElMessage.error('缓存清除失败')
    } finally {
      cacheLoading.value = false
    }
  }).catch(() => {})
}

// 清除权限缓存
const handleClearPermissionCache = () => {
  ElMessage.warning('权限缓存清除功能待实现')
}

// 获取系统信息
const fetchSystemInfo = () => {
  // TODO: 实现获取系统信息接口
  const startTime = Date.now()
  const formatUptime = () => {
    const now = Date.now()
    const diff = now - startTime
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    return `${days}天 ${hours}小时 ${minutes}分钟`
  }
  systemInfo.value.uptime = formatUptime()
  setInterval(() => {
    systemInfo.value.uptime = formatUptime()
  }, 60000) // 每分钟更新一次
}

onMounted(() => {
  fetchSystemInfo()
})
</script>

<style lang="scss" scoped>
.system-management {
  :deep(.el-tabs__content) {
    padding-top: 20px;
  }
}
</style>
