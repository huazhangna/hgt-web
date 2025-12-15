<template>
  <div class="admin-notifications-send">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>发送系统通知</span>
        </div>
      </template>
      
      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
        <el-form-item label="通知类型" prop="type">
          <el-select v-model="form.type" placeholder="请选择通知类型" style="width: 100%">
            <el-option label="系统通知" value="SYSTEM" />
            <el-option label="公告通知" value="ANNOUNCEMENT" />
            <el-option label="提醒通知" value="REMINDER" />
            <el-option label="消息" value="MESSAGE" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="通知标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入通知标题" />
        </el-form-item>
        
        <el-form-item label="通知内容" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="6"
            placeholder="请输入通知内容"
          />
        </el-form-item>
        
        <el-form-item label="接收对象" prop="userType">
          <el-radio-group v-model="form.userType">
            <el-radio label="all">全部用户</el-radio>
            <el-radio label="jobseeker">求职者</el-radio>
            <el-radio label="recruiter">招聘者</el-radio>
            <el-radio label="specific">指定用户</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <el-form-item 
          v-if="form.userType === 'specific'" 
          label="用户ID列表" 
          prop="userIds"
        >
          <el-input
            v-model="form.userIds"
            type="textarea"
            :rows="3"
            placeholder="请输入用户ID，多个ID用逗号分隔，例如：1,2,3"
          />
        </el-form-item>
        
        <el-form-item label="跳转链接">
          <el-input v-model="form.link" placeholder="请输入跳转链接（可选）" />
        </el-form-item>
        
        <el-form-item label="跳转类型">
          <el-select v-model="form.linkType" placeholder="请选择跳转类型" style="width: 100%">
            <el-option label="无跳转" value="NONE" />
            <el-option label="外部链接" value="URL" />
            <el-option label="内部页面" value="PAGE" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="优先级">
          <el-radio-group v-model="form.priority">
            <el-radio :label="0">普通</el-radio>
            <el-radio :label="1">重要</el-radio>
            <el-radio :label="2">紧急</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <el-form-item label="立即发送">
          <el-switch v-model="form.sendImmediately" />
          <span class="form-tip">关闭后将在指定时间发送</span>
        </el-form-item>
        
        <el-form-item 
          v-if="!form.sendImmediately" 
          label="发送时间" 
          prop="sendTime"
        >
          <el-date-picker
            v-model="form.sendTime"
            type="datetime"
            placeholder="选择发送时间"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="loading">
            发送通知
          </el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button @click="handlePreview">预览</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    
    <!-- 预览对话框 -->
    <el-dialog v-model="previewVisible" title="通知预览" width="600px">
      <div class="preview-content">
        <h3>{{ form.title }}</h3>
        <p class="preview-time">发送时间：{{ form.sendImmediately ? '立即发送' : form.sendTime }}</p>
        <div class="preview-body">{{ form.content }}</div>
        <p class="preview-target">接收对象：{{ getTargetText(form.targetType) }}</p>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const formRef = ref(null)
const loading = ref(false)
const previewVisible = ref(false)

const form = reactive({
  type: 'SYSTEM',
  title: '',
  content: '',
  userType: 'all',
  userIds: '',
  link: '',
  linkType: 'NONE',
  priority: 0,
  sendImmediately: true,
  sendTime: ''
})

const rules = {
  type: [{ required: true, message: '请选择通知类型', trigger: 'change' }],
  title: [{ required: true, message: '请输入通知标题', trigger: 'blur' }],
  content: [{ required: true, message: '请输入通知内容', trigger: 'blur' }],
  userType: [{ required: true, message: '请选择接收对象', trigger: 'change' }],
  userIds: [
    {
      validator: (rule, value, callback) => {
        if (form.userType === 'specific' && !value) {
          callback(new Error('请输入用户ID列表'))
        } else if (form.userType === 'specific' && value) {
          const ids = value.split(',').map(id => id.trim()).filter(id => id)
          if (ids.length === 0) {
            callback(new Error('请输入有效的用户ID'))
          } else if (ids.some(id => isNaN(Number(id)))) {
            callback(new Error('用户ID必须为数字'))
          } else {
            callback()
          }
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  sendTime: [
    {
      validator: (rule, value, callback) => {
        if (!form.sendImmediately && !value) {
          callback(new Error('请选择发送时间'))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ]
}

// 获取接收对象文本
const getTargetText = (userType) => {
  const map = {
    'all': '全部用户',
    'jobseeker': '求职者',
    'recruiter': '招聘者',
    'specific': '指定用户'
  }
  return map[userType] || userType
}

// 提交
const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    
    try {
      loading.value = true
      const data = {
        type: form.type,
        title: form.title,
        content: form.content,
        userType: form.userType,
        link: form.link || null,
        linkType: form.linkType || 'NONE',
        sendImmediately: form.sendImmediately
      }
      
      if (form.userType === 'specific') {
        data.userIds = form.userIds.split(',').map(id => Number(id.trim())).filter(id => !isNaN(id))
      }
      
      if (!form.sendImmediately && form.sendTime) {
        data.scheduledTime = form.sendTime
      }
      
      await adminAPI.sendNotification(data)
      showSuccess('发送成功')
      handleReset()
    } catch (error) {
      handleApiError(error, { defaultMessage: '发送失败' })
    } finally {
      loading.value = false
    }
  })
}

// 重置
const handleReset = () => {
  formRef.value?.resetFields()
  Object.assign(form, {
    type: 'SYSTEM',
    title: '',
    content: '',
    userType: 'all',
    userIds: '',
    link: '',
    linkType: 'NONE',
    priority: 0,
    sendImmediately: true,
    sendTime: ''
  })
}

// 预览
const handlePreview = () => {
  if (!form.title || !form.content) {
    ElMessage.warning('请先填写标题和内容')
    return
  }
  previewVisible.value = true
}
</script>

<style lang="scss" scoped>
.admin-notifications-send {
  .card-header {
    font-size: 18px;
    font-weight: 600;
  }
  
  .form-tip {
    margin-left: 10px;
    color: #909399;
    font-size: 12px;
  }
  
  .preview-content {
    h3 {
      margin: 0 0 10px 0;
      font-size: 18px;
      font-weight: 600;
    }
    
    .preview-time {
      color: #909399;
      font-size: 12px;
      margin: 0 0 15px 0;
    }
    
    .preview-body {
      padding: 15px;
      background-color: #f5f7fa;
      border-radius: 4px;
      margin-bottom: 15px;
      white-space: pre-wrap;
      line-height: 1.6;
    }
    
    .preview-target {
      color: #606266;
      font-size: 14px;
      margin: 0;
    }
  }
}
</style>
