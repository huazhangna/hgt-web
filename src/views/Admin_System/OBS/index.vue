<template>
  <div class="obs-management">
    <el-tabs v-model="activeTab" @tab-change="handleTabChange">
      <!-- OBS配置 -->
      <el-tab-pane label="OBS配置" name="config">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>OBS配置</span>
              <el-button type="primary" @click="handleSaveConfig" :loading="saving">
                保存配置
              </el-button>
            </div>
          </template>
          
          <el-form :model="configForm" :rules="configRules" ref="configFormRef" label-width="150px" v-loading="configLoading">
            <el-form-item label="服务提供商" prop="provider">
              <el-select v-model="configForm.provider" placeholder="请选择" style="width: 100%">
                <el-option label="华为云OBS" value="HUAWEI_OBS" />
                <el-option label="阿里云OSS" value="ALIYUN_OSS" />
                <el-option label="腾讯云COS" value="TENCENT_COS" />
                <el-option label="AWS S3" value="AWS_S3" />
              </el-select>
            </el-form-item>
            <el-form-item label="访问密钥ID" prop="accessKeyId">
              <el-input v-model="configForm.accessKeyId" placeholder="请输入访问密钥ID" />
            </el-form-item>
            <el-form-item label="访问密钥Secret" prop="accessKeySecret">
              <el-input v-model="configForm.accessKeySecret" type="password" placeholder="请输入访问密钥Secret" show-password />
            </el-form-item>
            <el-form-item label="存储桶名称" prop="bucketName">
              <el-input v-model="configForm.bucketName" placeholder="请输入存储桶名称" />
            </el-form-item>
            <el-form-item label="区域" prop="region">
              <el-input v-model="configForm.region" placeholder="例如: cn-north-1" />
            </el-form-item>
            <el-form-item label="端点地址" prop="endpoint">
              <el-input v-model="configForm.endpoint" placeholder="例如: https://obs.cn-north-1.myhuaweicloud.com" />
            </el-form-item>
            <el-form-item label="CDN域名" prop="cdnDomain">
              <el-input v-model="configForm.cdnDomain" placeholder="CDN加速域名（可选）" />
            </el-form-item>
            <el-form-item label="是否启用">
              <el-switch v-model="configForm.enabled" />
            </el-form-item>
          </el-form>
        </el-card>
      </el-tab-pane>

      <!-- 存储统计 -->
      <el-tab-pane label="存储统计" name="stats">
        <el-card v-loading="statsLoading">
          <template #header>
            <div class="card-header">
              <span>存储统计</span>
              <el-button type="primary" size="small" @click="fetchStorageStats">刷新</el-button>
            </div>
          </template>
          
          <el-row :gutter="20">
            <el-col :span="6">
              <el-card shadow="hover">
                <el-statistic title="总存储空间" :value="storageStats.totalSpace || 0">
                  <template #suffix>
                    <span style="font-size: 14px;">GB</span>
                  </template>
                </el-statistic>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover">
                <el-statistic title="已使用空间" :value="storageStats.usedSpace || 0">
                  <template #suffix>
                    <span style="font-size: 14px;">GB</span>
                  </template>
                </el-statistic>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover">
                <el-statistic title="可用空间" :value="storageStats.availableSpace || 0">
                  <template #suffix>
                    <span style="font-size: 14px;">GB</span>
                  </template>
                </el-statistic>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover">
                <el-statistic title="文件总数" :value="storageStats.totalFiles || 0" />
              </el-card>
            </el-col>
          </el-row>

          <el-row :gutter="20" style="margin-top: 20px;">
            <el-col :span="12">
              <el-card shadow="hover">
                <template #header>
                  <span>存储使用率</span>
                </template>
                <el-progress 
                  :percentage="storageUsagePercentage" 
                  :color="getStorageColor(storageUsagePercentage)"
                  :stroke-width="20"
                />
                <div style="margin-top: 10px; color: #909399; font-size: 12px;">
                  已使用 {{ storageStats.usedSpace || 0 }} GB / 总计 {{ storageStats.totalSpace || 0 }} GB
                </div>
              </el-card>
            </el-col>
            <el-col :span="12">
              <el-card shadow="hover">
                <template #header>
                  <span>文件类型分布</span>
                </template>
                <el-descriptions :column="1" border>
                  <el-descriptions-item 
                    v-for="(count, type) in storageStats.fileTypeDistribution" 
                    :key="type"
                    :label="type || '未知'"
                  >
                    {{ count }} 个文件
                  </el-descriptions-item>
                  <el-descriptions-item v-if="!storageStats.fileTypeDistribution || Object.keys(storageStats.fileTypeDistribution).length === 0">
                    <span style="color: #909399;">暂无数据</span>
                  </el-descriptions-item>
                </el-descriptions>
              </el-card>
            </el-col>
          </el-row>
        </el-card>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const activeTab = ref('config')

// OBS配置
const configLoading = ref(false)
const saving = ref(false)
const configFormRef = ref(null)
const configForm = reactive({
  provider: '',
  accessKeyId: '',
  accessKeySecret: '',
  bucketName: '',
  region: '',
  endpoint: '',
  cdnDomain: '',
  enabled: true
})

const configRules = {
  provider: [{ required: true, message: '请选择服务提供商', trigger: 'change' }],
  accessKeyId: [{ required: true, message: '请输入访问密钥ID', trigger: 'blur' }],
  accessKeySecret: [{ required: true, message: '请输入访问密钥Secret', trigger: 'blur' }],
  bucketName: [{ required: true, message: '请输入存储桶名称', trigger: 'blur' }],
  region: [{ required: true, message: '请输入区域', trigger: 'blur' }],
  endpoint: [{ required: true, message: '请输入端点地址', trigger: 'blur' }]
}

// 存储统计
const statsLoading = ref(false)
const storageStats = ref({})

// 计算存储使用率
const storageUsagePercentage = computed(() => {
  if (!storageStats.value.totalSpace || storageStats.value.totalSpace === 0) {
    return 0
  }
  return Math.round((storageStats.value.usedSpace / storageStats.value.totalSpace) * 100)
})

// 获取存储颜色
const getStorageColor = (percentage) => {
  if (percentage < 50) {
    return '#67c23a'
  } else if (percentage < 80) {
    return '#e6a23c'
  } else {
    return '#f56c6c'
  }
}

// 标签页切换
const handleTabChange = (tab) => {
  if (tab === 'config') {
    fetchObsConfig()
  } else if (tab === 'stats') {
    fetchStorageStats()
  }
}

// 获取OBS配置
const fetchObsConfig = async () => {
  try {
    configLoading.value = true
    const res = await adminAPI.getObsConfig()
    if (res.code === 200 && res.data) {
      Object.assign(configForm, {
        provider: res.data.provider || '',
        accessKeyId: res.data.accessKeyId || '',
        accessKeySecret: res.data.accessKeySecret || '',
        bucketName: res.data.bucketName || '',
        region: res.data.region || '',
        endpoint: res.data.endpoint || '',
        cdnDomain: res.data.cdnDomain || '',
        enabled: res.data.enabled !== undefined ? res.data.enabled : true
      })
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取配置失败' })
  } finally {
    configLoading.value = false
  }
}

// 保存配置
const handleSaveConfig = async () => {
  if (!configFormRef.value) return
  
  await configFormRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      saving.value = true
      await adminAPI.updateObsConfig(configForm)
      showSuccess('保存成功')
    } catch (error) {
      handleApiError(error, { defaultMessage: '保存失败' })
    } finally {
      saving.value = false
    }
  })
}

// 获取存储统计
const fetchStorageStats = async () => {
  try {
    statsLoading.value = true
    const res = await adminAPI.getObsStorageStats()
    if (res.code === 200 && res.data) {
      storageStats.value = res.data
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取存储统计失败' })
  } finally {
    statsLoading.value = false
  }
}

onMounted(() => {
  fetchObsConfig()
  fetchStorageStats()
})
</script>

<style lang="scss" scoped>
.obs-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }
}
</style>
