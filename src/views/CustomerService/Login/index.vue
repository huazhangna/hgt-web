<template>
  <div class="support-login">
    <div class="login-container">
      <div class="login-box">
        <div class="login-header">
          <img src="@/assets/images/和光通35@2x.png" alt="Logo" class="logo" />
          <h2>客服工作台登录</h2>
          <p>请使用客服账号登录</p>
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
const { loading, errorMessage, handlePasswordLogin: baseHandlePasswordLogin, handleSmsLogin: baseHandleSmsLogin } = useLogin({
  userType: 'support',
  redirectPath: '/support/workbench',
  roleValidator: () => {
    const hasSupport = userStore.hasRole('SUPPORT')
    const hasAdmin = userStore.hasRole('ADMIN')
    return hasSupport || hasAdmin
  },
  errorMessage: '您没有客服权限，无法访问客服工作台。请确保账号已分配SUPPORT角色'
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

onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})
</script>

<style lang="scss" scoped>
.support-login {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%);
  background-size: 400% 400%;
  animation: gradientShift 15s ease infinite;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 9999;
  overflow: hidden;
  
  // 背景装饰圆圈
  &::before,
  &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    animation: float 20s ease-in-out infinite;
  }
  
  &::before {
    width: 500px;
    height: 500px;
    top: -200px;
    right: -200px;
    animation-delay: 0s;
  }
  
  &::after {
    width: 400px;
    height: 400px;
    bottom: -150px;
    left: -150px;
    animation-delay: 5s;
  }
  
  .login-container {
    width: 100%;
    max-width: 450px;
    position: relative;
    z-index: 1;
    
    .login-box {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 20px;
      padding: 50px 45px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3),
                  0 0 0 1px rgba(255, 255, 255, 0.2) inset;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 25px 70px rgba(0, 0, 0, 0.35),
                    0 0 0 1px rgba(255, 255, 255, 0.3) inset;
      }
      
      .login-header {
        text-align: center;
        margin-bottom: 40px;
        
        .logo {
          width: 90px;
          height: 90px;
          margin-bottom: 24px;
          object-fit: contain;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
          animation: logoFloat 3s ease-in-out infinite;
        }
        
        h2 {
          font-size: 28px;
          font-weight: 700;
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 10px;
          letter-spacing: 0.5px;
        }
        
        p {
          font-size: 15px;
          color: #666;
          font-weight: 400;
        }
      }
      
      .login-tabs {
        margin-bottom: 30px;
        display: flex;
        justify-content: center;
        
        :deep(.el-radio-group) {
          width: 100%;
          background: rgba(245, 87, 108, 0.1);
          border-radius: 12px;
          padding: 4px;
        }
        
        :deep(.el-radio-button) {
          flex: 1;
          
          .el-radio-button__inner {
            width: 100%;
            border-radius: 8px;
            border: none;
            background: transparent;
            color: #666;
            font-weight: 500;
            transition: all 0.3s ease;
          }
          
          &.is-active .el-radio-button__inner {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%);
            color: #fff;
            box-shadow: 0 4px 12px rgba(245, 87, 108, 0.4);
          }
        }
      }
      
      .error-alert {
        margin-bottom: 20px;
        border-radius: 12px;
        border: none;
        box-shadow: 0 4px 12px rgba(245, 108, 108, 0.2);
        
        :deep(.el-alert__content) {
          word-break: break-word;
        }
      }
      
      .login-form {
        :deep(.el-form-item) {
          margin-bottom: 24px;
          
          // 确保所有表单项宽度一致
          .el-form-item__content {
            width: 100%;
          }
        }
        
        // 统一所有输入框的样式
        :deep(.el-input) {
          width: 100%;
          
          .el-input__wrapper {
            width: 100%;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
            transition: all 0.3s ease;
            padding: 4px 12px;
            height: 48px;
            
            &:hover {
              box-shadow: 0 4px 12px rgba(245, 87, 108, 0.15);
            }
            
            &.is-focus {
              box-shadow: 0 4px 16px rgba(245, 87, 108, 0.25);
            }
          }
          
          .el-input__inner {
            font-size: 15px;
            height: 100%;
            line-height: 1.5;
          }
        }
        
        // 验证码输入框容器
        .code-input-wrapper {
          display: flex;
          gap: 12px;
          width: 100%;
          align-items: stretch;
          
          :deep(.el-input) {
            flex: 1;
            min-width: 0; // 防止flex子元素溢出
            
            .el-input__wrapper {
              width: 100%;
              height: 48px;
            }
          }
          
          .send-code-btn {
            white-space: nowrap;
            min-width: 140px;
            max-width: 160px;
            height: 48px;
            border-radius: 12px;
            font-weight: 500;
            font-size: 14px;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%);
            border: none;
            transition: all 0.3s ease;
            flex-shrink: 0;
            
            &:hover:not(:disabled) {
              transform: translateY(-2px);
              box-shadow: 0 6px 16px rgba(245, 87, 108, 0.4);
            }
            
            &:disabled {
              opacity: 0.6;
            }
          }
        }
        
        .login-button {
          width: 100%;
          height: 48px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 12px;
          margin-top: 10px;
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%);
          border: none;
          box-shadow: 0 6px 20px rgba(245, 87, 108, 0.4);
          transition: all 0.3s ease;
          
          &:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(245, 87, 108, 0.5);
          }
          
          &:active {
            transform: translateY(0);
          }
        }
      }
      
      .login-footer {
        text-align: center;
        margin-top: 30px;
        padding-top: 24px;
        border-top: 1px solid rgba(0, 0, 0, 0.08);
        
        :deep(.el-link) {
          color: #666;
          font-size: 14px;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          
          &:hover {
            color: #f5576c;
            transform: translateX(-2px);
          }
        }
      }
    }
  }
}

// 动画定义
@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(30px, -30px) rotate(120deg);
  }
  66% {
    transform: translate(-20px, 20px) rotate(240deg);
  }
}

@keyframes logoFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

// 响应式设计 - 移动端适配
@media (max-width: 768px) {
  .support-login {
    padding: 10px;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%);
    
    // 隐藏装饰圆圈（移动端性能优化）
    &::before,
    &::after {
      display: none;
    }
    
    .login-container {
      width: 100%;
      max-width: 100%;
      
      .login-box {
        padding: 30px 20px;
        border-radius: 16px;
        margin: 0;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        
        &:hover {
          transform: none; // 移动端禁用hover效果
        }
        
        .login-header {
          margin-bottom: 25px;
          
          .logo {
            width: 60px;
            height: 60px;
            margin-bottom: 16px;
          }
          
          h2 {
            font-size: 22px;
            margin-bottom: 8px;
          }
          
          p {
            font-size: 13px;
          }
        }
        
        .login-tabs {
          margin-bottom: 25px;
          
          :deep(.el-radio-group) {
            padding: 3px;
          }
          
          :deep(.el-radio-button__inner) {
            font-size: 13px;
            padding: 8px 12px;
          }
        }
        
        .error-alert {
          margin-bottom: 18px;
          font-size: 13px;
          
          :deep(.el-alert__content) {
            font-size: 13px;
          }
        }
        
        .login-form {
          :deep(.el-form-item) {
            margin-bottom: 20px;
          }
          
          :deep(.el-input) {
            .el-input__wrapper {
              height: 44px;
              padding: 4px 12px;
              border-radius: 10px;
            }
            
            .el-input__inner {
              font-size: 16px; // 防止iOS自动缩放
            }
            
            .el-input__prefix {
              .el-icon {
                font-size: 18px;
              }
            }
          }
          
          .code-input-wrapper {
            flex-direction: column;
            gap: 12px;
            
            :deep(.el-input) {
              width: 100%;
              
              .el-input__wrapper {
                width: 100%;
                height: 44px;
              }
            }
            
            .send-code-btn {
              width: 100%;
              min-width: 100%;
              max-width: 100%;
              height: 44px;
              font-size: 14px;
              border-radius: 10px;
            }
          }
          
          .login-button {
            width: 100%;
            height: 44px;
            font-size: 16px;
            border-radius: 10px;
            margin-top: 8px;
          }
        }
        
        .login-footer {
          margin-top: 25px;
          padding-top: 20px;
          
          :deep(.el-link) {
            font-size: 13px;
          }
        }
      }
    }
  }
}

// 超小屏幕适配（iPhone SE等）
@media (max-width: 375px) {
  .support-login {
    padding: 8px;
    
    .login-container {
      .login-box {
        padding: 25px 16px;
        
        .login-header {
          .logo {
            width: 50px;
            height: 50px;
            margin-bottom: 12px;
          }
          
          h2 {
            font-size: 20px;
          }
          
          p {
            font-size: 12px;
          }
        }
        
        .login-tabs {
          :deep(.el-radio-button__inner) {
            font-size: 12px;
            padding: 6px 10px;
          }
        }
        
        .login-form {
          :deep(.el-input) {
            .el-input__wrapper {
              height: 42px;
            }
            
            .el-input__inner {
              font-size: 16px;
            }
          }
          
          .code-input-wrapper {
            .send-code-btn {
              height: 42px;
              font-size: 13px;
            }
          }
          
          .login-button {
            height: 42px;
            font-size: 15px;
          }
        }
      }
    }
  }
}

// 横屏适配
@media (max-width: 768px) and (orientation: landscape) {
  .support-login {
    padding: 10px;
    align-items: flex-start;
    overflow-y: auto;
    
    .login-container {
      .login-box {
        padding: 25px 30px;
        margin-top: 20px;
        margin-bottom: 20px;
        
        .login-header {
          margin-bottom: 20px;
          
          .logo {
            width: 50px;
            height: 50px;
            margin-bottom: 10px;
          }
          
          h2 {
            font-size: 20px;
            margin-bottom: 5px;
          }
          
          p {
            font-size: 12px;
          }
        }
        
        .login-tabs {
          margin-bottom: 20px;
        }
        
        .login-form {
          :deep(.el-form-item) {
            margin-bottom: 16px;
          }
        }
      }
    }
  }
}
</style>

