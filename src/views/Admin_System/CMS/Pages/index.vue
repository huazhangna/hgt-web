<template>
  <div class="admin-cms-pages">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>主页内容管理</span>
          <el-button type="primary" @click="handleSave" :loading="saving">保存</el-button>
        </div>
      </template>
      
      <el-form :model="form" label-width="120px" v-loading="loading">
        <el-form-item label="主页标题">
          <el-input v-model="form.title" placeholder="请输入主页标题" />
        </el-form-item>
        
        <el-form-item label="主页描述">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入主页描述"
          />
        </el-form-item>
        
        <el-form-item label="主页内容">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="10"
            placeholder="请输入主页内容（支持HTML）"
          />
        </el-form-item>
        
        <el-form-item label="SEO关键词">
          <el-input v-model="form.keywords" placeholder="请输入SEO关键词，多个用逗号分隔" />
        </el-form-item>
        
        <el-form-item label="SEO描述">
          <el-input
            v-model="form.seoDescription"
            type="textarea"
            :rows="3"
            placeholder="请输入SEO描述"
          />
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const loading = ref(false)
const saving = ref(false)

const form = reactive({
  title: '',
  description: '',
  content: '',
  keywords: '',
  seoDescription: ''
})

// 获取主页内容
const fetchHomeContent = async () => {
  try {
    loading.value = true
    const res = await adminAPI.getHomeContent()
    if (res.code === 200 && res.data) {
      Object.assign(form, {
        title: res.data.title || '',
        description: res.data.description || '',
        content: res.data.content || '',
        keywords: res.data.keywords || '',
        seoDescription: res.data.seoDescription || ''
      })
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取主页内容失败' })
  } finally {
    loading.value = false
  }
}

// 保存
const handleSave = async () => {
  try {
    saving.value = true
    await adminAPI.updateHomeContent(form)
    showSuccess('保存成功')
  } catch (error) {
    handleApiError(error, { defaultMessage: '保存失败' })
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  fetchHomeContent()
})
</script>

<style lang="scss" scoped>
.admin-cms-pages {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }
}
</style>
