<template>
  <div class="bailian-test-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>百炼模型测试</span>
          <div class="header-actions">
            <el-button type="primary" @click="handleRefresh">刷新配置</el-button>
          </div>
        </div>
      </template>
      
      <!-- 配置信息卡片 -->
      <div class="config-cards" v-if="config">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-card shadow="hover" class="config-card">
              <div class="config-item">
                <div class="config-label">服务状态</div>
                <div class="config-value">
                  <el-tag :type="config.enabled ? 'success' : 'danger'">
                    {{ config.enabled ? '已启用' : '已禁用' }}
                  </el-tag>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="config-card">
              <div class="config-item">
                <div class="config-label">默认模型</div>
                <div class="config-value">{{ config.defaultModel || '-' }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="config-card">
              <div class="config-item">
                <div class="config-label">最大Token数</div>
                <div class="config-value">{{ config.maxTokens || '-' }}</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="6">
            <el-card shadow="hover" class="config-card">
              <div class="config-item">
                <div class="config-label">温度参数</div>
                <div class="config-value">{{ config.temperature || '-' }}</div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- 应用列表 -->
      <div class="applications-section" v-if="config && config.applications">
        <el-divider content-position="left">应用列表</el-divider>
        <el-row :gutter="20">
          <el-col :span="8" v-for="(app, key) in config.applications" :key="key">
            <el-card shadow="hover" class="app-card">
              <div class="app-item">
                <div class="app-name">{{ getApplicationName(key) }}</div>
                <div class="app-id">{{ app.appId }}</div>
                <el-tag :type="app.enabled ? 'success' : 'info'" size="small">
                  {{ app.enabled ? '已启用' : '已禁用' }}
                </el-tag>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <!-- 测试区域 -->
      <el-tabs v-model="activeTab" class="test-tabs">
        <!-- 简单聊天测试 -->
        <el-tab-pane label="简单聊天测试" name="chat">
          <el-form :model="chatForm" label-width="120px" class="test-form">
            <el-form-item label="应用类型">
              <el-select v-model="chatForm.applicationType" placeholder="选择应用（可选，默认使用通用模型）" clearable style="width: 100%">
                <el-option label="客服应用" value="customer-service" />
                <el-option label="兼职职位描述" value="part-time-description" />
                <el-option label="兼职任职要求" value="part-time-requirement" />
                <el-option label="全职岗位职责" value="full-time-description" />
                <el-option label="全职任职要求" value="full-time-requirement" />
              </el-select>
            </el-form-item>
            <el-form-item label="系统提示词">
              <el-input
                v-model="chatForm.systemPrompt"
                type="textarea"
                :rows="3"
                placeholder="可选，输入系统提示词"
              />
            </el-form-item>
            <el-form-item label="用户消息" required>
              <el-input
                v-model="chatForm.userMessage"
                type="textarea"
                :rows="5"
                placeholder="请输入要测试的消息"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleTestChat" :loading="chatLoading">
                发送测试
              </el-button>
              <el-button @click="handleClearChat">清空</el-button>
            </el-form-item>
          </el-form>
          
          <!-- 测试结果 -->
          <el-card v-if="chatResult" class="result-card">
            <template #header>
              <span>测试结果</span>
            </template>
            <div class="result-content">
              <div class="result-item">
                <strong>模型：</strong>{{ chatResult.model }}
              </div>
              <div class="result-item">
                <strong>回复内容：</strong>
                <div class="result-text">{{ chatResult.content }}</div>
              </div>
              <div class="result-item" v-if="chatResult.promptTokens !== undefined">
                <strong>Token使用：</strong>
                提示: {{ chatResult.promptTokens || 0 }}, 
                完成: {{ chatResult.completionTokens || 0 }}, 
                总计: {{ chatResult.totalTokens || 0 }}
              </div>
            </div>
          </el-card>
        </el-tab-pane>

        <!-- 职位描述生成测试 -->
        <el-tab-pane label="职位描述生成" name="description">
          <el-form :model="descriptionForm" label-width="120px" class="test-form">
            <el-form-item label="职位类型">
              <el-select v-model="descriptionForm.positionType" placeholder="选择职位类型" clearable style="width: 100%">
                <el-option label="兼职" value="part-time" />
                <el-option label="全职" value="full-time" />
              </el-select>
            </el-form-item>
            <el-form-item label="职位名称" required>
              <el-input v-model="descriptionForm.positionTitle" placeholder="请输入职位名称" />
            </el-form-item>
            <el-form-item label="公司信息">
              <el-input
                v-model="descriptionForm.companyInfo"
                type="textarea"
                :rows="2"
                placeholder="可选，输入公司信息"
              />
            </el-form-item>
            <el-form-item label="原始描述">
              <el-input
                v-model="descriptionForm.originalDescription"
                type="textarea"
                :rows="4"
                placeholder="可选，输入原始职位描述"
              />
            </el-form-item>
            <el-form-item label="职位要求">
              <el-input
                v-model="descriptionForm.requirements"
                type="textarea"
                :rows="3"
                placeholder="可选，输入职位要求"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleTestDescription" :loading="descriptionLoading">
                生成职位描述
              </el-button>
              <el-button @click="handleClearDescription">清空</el-button>
            </el-form-item>
          </el-form>
          
          <!-- 测试结果 -->
          <el-card v-if="descriptionResult" class="result-card">
            <template #header>
              <span>生成结果</span>
            </template>
            <div class="result-content">
              <div class="result-text">{{ descriptionResult }}</div>
            </div>
          </el-card>
        </el-tab-pane>

        <!-- 职位要求生成测试 -->
        <el-tab-pane label="职位要求生成" name="requirement">
          <el-form :model="requirementForm" label-width="120px" class="test-form">
            <el-form-item label="职位类型">
              <el-select v-model="requirementForm.positionType" placeholder="选择职位类型" clearable style="width: 100%">
                <el-option label="兼职" value="part-time" />
                <el-option label="全职" value="full-time" />
              </el-select>
            </el-form-item>
            <el-form-item label="职位名称" required>
              <el-input v-model="requirementForm.positionTitle" placeholder="请输入职位名称" />
            </el-form-item>
            <el-form-item label="职位描述" required>
              <el-input
                v-model="requirementForm.positionDescription"
                type="textarea"
                :rows="5"
                placeholder="请输入职位描述"
              />
            </el-form-item>
            <el-form-item label="公司信息">
              <el-input
                v-model="requirementForm.companyInfo"
                type="textarea"
                :rows="2"
                placeholder="可选，输入公司信息"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleTestRequirement" :loading="requirementLoading">
                生成职位要求
              </el-button>
              <el-button @click="handleClearRequirement">清空</el-button>
            </el-form-item>
          </el-form>
          
          <!-- 测试结果 -->
          <el-card v-if="requirementResult" class="result-card">
            <template #header>
              <span>生成结果</span>
            </template>
            <div class="result-content">
              <div class="result-text">{{ requirementResult }}</div>
            </div>
          </el-card>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { adminAPI } from '@/apis/admin'

// 配置信息
const config = ref(null)

// 标签页
const activeTab = ref('chat')

// 聊天测试表单
const chatForm = ref({
  applicationType: '',
  systemPrompt: '',
  userMessage: ''
})
const chatLoading = ref(false)
const chatResult = ref(null)

// 职位描述表单
const descriptionForm = ref({
  positionType: '',
  positionTitle: '',
  companyInfo: '',
  originalDescription: '',
  requirements: ''
})
const descriptionLoading = ref(false)
const descriptionResult = ref(null)

// 职位要求表单
const requirementForm = ref({
  positionType: '',
  positionTitle: '',
  positionDescription: '',
  companyInfo: ''
})
const requirementLoading = ref(false)
const requirementResult = ref(null)

// 获取应用名称
const getApplicationName = (key) => {
  const names = {
    'customer-service': '客服应用',
    'part-time-requirement': '兼职任职要求',
    'part-time-description': '兼职职位描述',
    'full-time-requirement': '全职任职要求',
    'full-time-description': '全职岗位职责'
  }
  return names[key] || key
}

// 加载配置信息
const loadConfig = async () => {
  try {
    const response = await adminAPI.getBailianConfig()
    if (response.code === 200) {
      config.value = response.data
    } else {
      ElMessage.error(response.message || '获取配置信息失败')
    }
  } catch (error) {
    console.error('获取配置信息失败:', error)
    ElMessage.error('获取配置信息失败')
  }
}

// 刷新配置
const handleRefresh = () => {
  loadConfig()
}

// 测试聊天
const handleTestChat = async () => {
  if (!chatForm.value.userMessage || !chatForm.value.userMessage.trim()) {
    ElMessage.warning('请输入用户消息')
    return
  }
  
  chatLoading.value = true
  chatResult.value = null
  
  try {
    const response = await adminAPI.testBailianChat({
      userMessage: chatForm.value.userMessage,
      systemPrompt: chatForm.value.systemPrompt || undefined,
      applicationType: chatForm.value.applicationType || undefined
    })
    
    if (response.code === 200) {
      chatResult.value = response.data
      ElMessage.success('测试成功')
    } else {
      ElMessage.error(response.message || '测试失败')
    }
  } catch (error) {
    console.error('测试失败:', error)
    ElMessage.error('测试失败: ' + (error.message || '未知错误'))
  } finally {
    chatLoading.value = false
  }
}

// 清空聊天表单
const handleClearChat = () => {
  chatForm.value = {
    applicationType: '',
    systemPrompt: '',
    userMessage: ''
  }
  chatResult.value = null
}

// 测试职位描述生成
const handleTestDescription = async () => {
  if (!descriptionForm.value.positionTitle || !descriptionForm.value.positionTitle.trim()) {
    ElMessage.warning('请输入职位名称')
    return
  }
  
  descriptionLoading.value = true
  descriptionResult.value = null
  
  try {
    const response = await adminAPI.testBailianPositionDescription({
      positionTitle: descriptionForm.value.positionTitle,
      companyInfo: descriptionForm.value.companyInfo || undefined,
      originalDescription: descriptionForm.value.originalDescription || undefined,
      requirements: descriptionForm.value.requirements || undefined,
      positionType: descriptionForm.value.positionType || undefined
    })
    
    if (response.code === 200) {
      descriptionResult.value = response.data
      ElMessage.success('生成成功')
    } else {
      ElMessage.error(response.message || '生成失败')
    }
  } catch (error) {
    console.error('生成失败:', error)
    ElMessage.error('生成失败: ' + (error.message || '未知错误'))
  } finally {
    descriptionLoading.value = false
  }
}

// 清空职位描述表单
const handleClearDescription = () => {
  descriptionForm.value = {
    positionType: '',
    positionTitle: '',
    companyInfo: '',
    originalDescription: '',
    requirements: ''
  }
  descriptionResult.value = null
}

// 测试职位要求生成
const handleTestRequirement = async () => {
  if (!requirementForm.value.positionTitle || !requirementForm.value.positionTitle.trim()) {
    ElMessage.warning('请输入职位名称')
    return
  }
  if (!requirementForm.value.positionDescription || !requirementForm.value.positionDescription.trim()) {
    ElMessage.warning('请输入职位描述')
    return
  }
  
  requirementLoading.value = true
  requirementResult.value = null
  
  try {
    const response = await adminAPI.testBailianPositionRequirement({
      positionTitle: requirementForm.value.positionTitle,
      positionDescription: requirementForm.value.positionDescription,
      companyInfo: requirementForm.value.companyInfo || undefined,
      positionType: requirementForm.value.positionType || undefined
    })
    
    if (response.code === 200) {
      requirementResult.value = response.data
      ElMessage.success('生成成功')
    } else {
      ElMessage.error(response.message || '生成失败')
    }
  } catch (error) {
    console.error('生成失败:', error)
    ElMessage.error('生成失败: ' + (error.message || '未知错误'))
  } finally {
    requirementLoading.value = false
  }
}

// 清空职位要求表单
const handleClearRequirement = () => {
  requirementForm.value = {
    positionType: '',
    positionTitle: '',
    positionDescription: '',
    companyInfo: ''
  }
  requirementResult.value = null
}

// 初始化
onMounted(() => {
  loadConfig()
})
</script>

<style scoped>
.bailian-test-management {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.config-cards {
  margin-bottom: 20px;
}

.config-card {
  margin-bottom: 0;
}

.config-item {
  text-align: center;
}

.config-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
}

.config-value {
  font-size: 18px;
  font-weight: bold;
  color: #303133;
}

.applications-section {
  margin: 20px 0;
}

.app-card {
  margin-bottom: 10px;
}

.app-item {
  text-align: center;
}

.app-name {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 8px;
  color: #303133;
}

.app-id {
  font-size: 12px;
  color: #909399;
  margin-bottom: 8px;
  word-break: break-all;
}

.test-tabs {
  margin-top: 20px;
}

.test-form {
  max-width: 800px;
  margin: 20px 0;
}

.result-card {
  margin-top: 20px;
  max-width: 800px;
}

.result-content {
  padding: 10px 0;
}

.result-item {
  margin-bottom: 15px;
}

.result-item:last-child {
  margin-bottom: 0;
}

.result-text {
  margin-top: 8px;
  padding: 12px;
  background-color: #f5f7fa;
  border-radius: 4px;
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.6;
}
</style>

