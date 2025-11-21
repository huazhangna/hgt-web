<template>
  <div class="create-admin-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>创建管理员账号</span>
        </div>
      </template>

      <el-form
        :model="formData"
        :rules="formRules"
        ref="formRef"
        label-width="120px"
        style="max-width: 600px"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" />
        </el-form-item>

        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="formData.nickname" placeholder="请输入昵称" />
        </el-form-item>

        <el-form-item label="手机号" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入手机号" />
        </el-form-item>

        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" placeholder="请输入邮箱（可选）" />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="formData.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>

        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input
            v-model="formData.confirmPassword"
            type="password"
            placeholder="请再次输入密码"
            show-password
          />
        </el-form-item>

        <el-form-item label="管理员类型">
          <el-radio-group v-model="formData.adminType">
            <el-radio label="admin">普通管理员</el-radio>
            <el-radio label="super">超级管理员</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="loading">
            创建管理员
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-divider />

      <el-alert
        title="提示"
        type="info"
        :closable="false"
        show-icon
      >
        <template #default>
          <p>创建管理员账号后，需要手动为用户分配 ADMIN 角色才能访问管理员系统。</p>
          <p>可以通过以下方式分配角色：</p>
          <ol>
            <li>通过数据库直接分配角色</li>
            <li>通过现有管理员在"角色权限"页面分配</li>
          </ol>
        </template>
      </el-alert>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import http from '@/utils/http'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)

const formData = ref({
  username: '',
  nickname: '',
  phone: '',
  email: '',
  password: '',
  confirmPassword: '',
  adminType: 'admin'
})

const validateConfirmPassword = (rule, value, callback) => {
  if (value !== formData.value.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const formRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在3到20个字符', trigger: 'blur' }
  ],
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  email: [
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在6到20个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const handleSubmit = async () => {
  if (!formRef.value) return

  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        loading.value = true
        const apiPath = formData.value.adminType === 'super' 
          ? '/system/admin/create-super-admin'
          : '/system/admin/create-admin'
        
        const res = await http.post(apiPath, {
          username: formData.value.username,
          nickname: formData.value.nickname,
          phone: formData.value.phone,
          email: formData.value.email || null,
          password: formData.value.password
        })

        if (res.code === 200) {
          ElMessage.success('管理员账号创建成功！')
          ElMessage.warning('请记住：创建后需要手动分配 ADMIN 角色才能访问管理员系统')
          handleReset()
        } else {
          ElMessage.error(res.message || '创建失败')
        }
      } catch (error) {
        console.error('创建管理员失败:', error)
        ElMessage.error(error.message || '创建失败，请检查网络连接')
      } finally {
        loading.value = false
      }
    }
  })
}

const handleReset = () => {
  formData.value = {
    username: '',
    nickname: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    adminType: 'admin'
  }
  formRef.value?.resetFields()
}
</script>

<style lang="scss" scoped>
.create-admin-page {
  .card-header {
    font-size: 18px;
    font-weight: 600;
  }
}
</style>

