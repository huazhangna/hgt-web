<template>
  <div class="enterprise-login">
    <div class="login-container">
      <div class="login-box">
        <div class="login-header">
          <img src="@/assets/images/和光通35@2x.png" alt="Logo" class="logo" />
          <h2>企业端登录</h2>
          <p>请使用企业账号登录</p>
        </div>
        
        <!-- 登录方式切换 -->
        <div class="login-tabs">
          <el-radio-group v-model="loginType" size="small" @change="handleLoginTypeChange">
            <el-radio-button label="password">密码登录</el-radio-button>
            <el-radio-button label="sms">验证码登录</el-radio-button>
          </el-radio-group>
        </div>
        
        <!-- 错误提示区域 -->
        <el-alert
          v-if="errorMessage"
          :title="errorMessage"
          type="error"
          :closable="true"
          show-icon
          @close="errorMessage = ''"
          class="error-alert"
        />
        
        <!-- 密码登录表单 -->
        <el-form
          v-if="loginType === 'password'"
          ref="passwordFormRef"
          :model="passwordForm"
          :rules="passwordRules"
          class="login-form"
        >
          <el-form-item prop="username">
            <el-input
              v-model="passwordForm.username"
              placeholder="请输入用户名或手机号"
              size="large"
              :prefix-icon="User"
              clearable
            />
          </el-form-item>
          
          <el-form-item prop="password">
            <el-input
              v-model="passwordForm.password"
              type="password"
              placeholder="请输入密码"
              size="large"
              :prefix-icon="Lock"
              show-password
              @keyup.enter="handlePasswordLogin"
            />
          </el-form-item>
          
          <el-form-item>
            <el-button
              type="primary"
              size="large"
              :loading="loading"
              @click="handlePasswordLogin"
              class="login-button"
            >
              {{ loading ? '登录中...' : '登录' }}
            </el-button>
          </el-form-item>
        </el-form>
        
        <!-- 验证码登录表单 -->
        <el-form
          v-else
          ref="smsFormRef"
          :model="smsForm"
          :rules="smsRules"
          class="login-form"
        >
          <el-form-item prop="phone">
            <el-input
              v-model="smsForm.phone"
              placeholder="请输入手机号"
              size="large"
              :prefix-icon="Phone"
              clearable
              maxlength="11"
            />
          </el-form-item>
          
          <el-form-item prop="code">
            <div class="code-input-wrapper">
              <el-input
                v-model="smsForm.code"
                placeholder="请输入验证码"
                size="large"
                :prefix-icon="Message"
                clearable
                maxlength="6"
                @keyup.enter="handleSmsLogin"
              />
              <el-button
                :disabled="codeCountdown > 0"
                :loading="sendingCode"
                @click="handleSendCode"
                class="send-code-btn"
              >
                {{ codeCountdown > 0 ? `${codeCountdown}秒后重试` : '获取验证码' }}
              </el-button>
            </div>
          </el-form-item>
          
          <el-form-item>
            <el-button
              type="primary"
              size="large"
              :loading="loading"
              @click="handleSmsLogin"
              class="login-button"
            >
              {{ loading ? '登录中...' : '登录' }}
            </el-button>
          </el-form-item>
        </el-form>
        
        <div class="login-footer">
          <el-link type="info" @click="goHome">
            <el-icon><HomeFilled /></el-icon>
            返回首页
          </el-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import { User, Lock, HomeFilled, Phone, Message } from '@element-plus/icons-vue'
import { SetPhoneCodeAPI } from '@/apis/user'
import { useLogin } from '@/composables/useLogin'

const router = useRouter()
const userStore = useUserStore()

// 使用统一的登录逻辑
// 注意：企业端登录允许没有RECRUITER角色的用户登录（后端会设置为USER角色），
// 以便用户可以登录企业端完成企业四要素认证
const { loading, errorMessage, handlePasswordLogin: baseHandlePasswordLogin, handleSmsLogin: baseHandleSmsLogin } = useLogin({
  userType: 'recruiter',
  redirectPath: '/compsystem/home',
  // 移除严格的角色验证，因为后端已经处理了角色验证和激活逻辑
  // 允许任何用户登录企业端，前端路由守卫会限制访问权限
  roleValidator: null,
  errorMessage: ''
})

const passwordFormRef = ref(null)
const smsFormRef = ref(null)
const sendingCode = ref(false)
const loginType = ref('password')
const codeCountdown = ref(0)
let countdownTimer = null

const passwordForm = reactive({
  username: '',
  password: ''
})

const smsForm = reactive({
  phone: '',
  code: ''
})

const passwordRules = {
  username: [
    { required: true, message: '请输入用户名或手机号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

const smsRules = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  code: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { pattern: /^\d{6}$/, message: '验证码为6位数字', trigger: 'blur' }
  ]
}

const handleLoginTypeChange = () => {
  // 切换登录方式时清空表单和错误信息
  passwordForm.username = ''
  passwordForm.password = ''
  smsForm.phone = ''
  smsForm.code = ''
  errorMessage.value = ''
}

const handlePasswordLogin = async () => {
  if (!passwordFormRef.value) return
  
  await passwordFormRef.value.validate(async (valid) => {
    if (!valid) return
    await baseHandlePasswordLogin(passwordForm.username, passwordForm.password)
  })
}

const handleSendCode = async () => {
  if (!smsFormRef.value) return
  
  // 清空之前的错误信息
  errorMessage.value = ''
  
  // 只验证手机号
  await smsFormRef.value.validateField('phone', async (valid) => {
    if (!valid) return
    
    sendingCode.value = true
    try {
      const res = await SetPhoneCodeAPI({ phone: smsForm.phone })
      if (res.code === 200) {
        errorMessage.value = '' // 清空错误信息
        ElMessage.success('验证码已发送')
        // 开始倒计时
        codeCountdown.value = 60
        countdownTimer = setInterval(() => {
          codeCountdown.value--
          if (codeCountdown.value <= 0) {
            clearInterval(countdownTimer)
            countdownTimer = null
          }
        }, 1000)
      } else {
        errorMessage.value = res.message || '验证码发送失败，请稍后重试'
        ElMessage.error(res.message || '验证码发送失败')
      }
    } catch (error) {
      console.error('发送验证码失败:', error)
      // 提取错误信息
      let errorMsg = '验证码发送失败，请稍后重试'
      if (error.response && error.response.data) {
        errorMsg = error.response.data.message || error.response.data.msg || errorMsg
      } else if (error.message) {
        errorMsg = error.message
      }
      errorMessage.value = errorMsg
      ElMessage.error(errorMsg)
    } finally {
      sendingCode.value = false
    }
  })
}

const handleSmsLogin = async () => {
  if (!smsFormRef.value) return
  
  await smsFormRef.value.validate(async (valid) => {
    if (!valid) return
    await baseHandleSmsLogin(smsForm.phone, smsForm.code)
  })
}

const goHome = () => {
  router.push('/home')
}

// 组件卸载时清理定时器
onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
    countdownTimer = null
  }
})
</script>

<style lang="scss" scoped>
.enterprise-login {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;

  .login-container {
    width: 100%;
    max-width: 450px;

    .login-box {
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);

      .login-header {
        text-align: center;
        margin-bottom: 30px;

        .logo {
          width: 120px;
          height: auto;
          margin-bottom: 20px;
        }

        h2 {
          margin: 0 0 8px 0;
          font-size: 24px;
          color: #303133;
          font-weight: 600;
        }

        p {
          margin: 0;
          color: #909399;
          font-size: 14px;
        }
      }

      .login-tabs {
        margin-bottom: 24px;
        display: flex;
        justify-content: center;
      }

      .error-alert {
        margin-bottom: 20px;
      }

      .login-form {
        .code-input-wrapper {
          display: flex;
          gap: 12px;

          .el-input {
            flex: 1;
          }

          .send-code-btn {
            white-space: nowrap;
            min-width: 120px;
          }
        }

        .login-button {
          width: 100%;
          margin-top: 10px;
        }
      }

      .login-footer {
        margin-top: 24px;
        text-align: center;
      }
    }
  }
}
</style>
