<template>
  <div class="support-login">
    <div class="login-container">
      <div class="login-box">
        <div class="login-header">
          <img src="@/assets/images/和光通35@2x.png" alt="Logo" class="logo" />
          <h2>客服工作台登录</h2>
          <p>请使用客服账号登录</p>
        </div>
        
        <el-form
          ref="formRef"
          :model="loginForm"
          :rules="rules"
          class="login-form"
        >
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入用户名或手机号"
              size="large"
              :prefix-icon="User"
              clearable
            />
          </el-form-item>
          
          <el-form-item prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              size="large"
              :prefix-icon="Lock"
              show-password
              @keyup.enter="handleLogin"
            />
          </el-form-item>
          
          <el-form-item>
            <el-button
              type="primary"
              size="large"
              :loading="loading"
              @click="handleLogin"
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
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import { User, Lock, HomeFilled } from '@element-plus/icons-vue'
import { LoginByPasswordCodeAPI, GetUserDetailAPI } from '@/apis/user'

const router = useRouter()
const userStore = useUserStore()

const formRef = ref(null)
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [
    { required: true, message: '请输入用户名或手机号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    
    loading.value = true
    try {
      // 1. 先调用登录API获取token
      const loginRes = await LoginByPasswordCodeAPI({
        phone: loginForm.username,
        password: loginForm.password
      })
      
      if (loginRes.code !== 200) {
        ElMessage.error(loginRes.message || '登录失败')
        loading.value = false
        return
      }
      
      // 2. 保存token和refresh_token
      userStore.setInfo({ 
        token: loginRes.data?.access_token,
        refresh_token: loginRes.data?.refresh_token
      })
      
      // 3. 获取用户详细信息（包括角色和权限）
      const userRes = await GetUserDetailAPI()
      console.log('客服登录 - 获取用户信息:', userRes)
      
      if (userRes.data) {
        // 后端返回的数据结构: { user: {...}, roles: [...], permissions: [...] }
        // 确保token也被包含在用户信息中
        userStore.setInfo({
          ...userRes.data,
          token: loginRes.data?.access_token,  // 确保token被保留
          refresh_token: loginRes.data?.refresh_token  // 确保refresh_token被保留
        })
        
        // 等待一下确保数据已保存
        await new Promise(resolve => setTimeout(resolve, 100))
        
        console.log('客服登录 - 用户信息已更新:', {
          userInfo: userStore.userInfo,
          roles: userStore.roles,
          rolesArray: Array.isArray(userStore.roles) ? [...userStore.roles] : [],
          permissions: userStore.permissions,
          hasRoleSUPPORT: userStore.hasRole('SUPPORT'),
          hasRoleADMIN: userStore.hasRole('ADMIN')
        })
      }
      
      // 4. 检查是否是客服或管理员
      const hasSupport = userStore.hasRole('SUPPORT')
      const hasAdmin = userStore.hasRole('ADMIN')
      
      console.log('客服登录 - 角色检查:', {
        hasSupport,
        hasAdmin,
        roles: userStore.roles,
        rolesArray: Array.isArray(userStore.roles) ? [...userStore.roles] : []
      })
      
      if (hasSupport || hasAdmin) {
        ElMessage.success('登录成功')
        // 跳转到客服工作台
        await router.push('/support/workbench')
      } else {
        console.error('客服登录 - 角色检查失败:', {
          roles: userStore.roles,
          rolesArray: Array.isArray(userStore.roles) ? [...userStore.roles] : [],
          userInfo: userStore.userInfo
        })
        ElMessage.error('您没有客服权限，无法访问客服工作台。请确保账号已分配SUPPORT角色')
        userStore.clearInfo()
      }
    } catch (error) {
      console.error('登录失败:', error)
      ElMessage.error(error.message || '登录失败，请检查网络连接')
      userStore.clearInfo()
    } finally {
      loading.value = false
    }
  })
}

const goHome = () => {
  router.push('/home')
}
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
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 9999;
  
  .login-container {
    width: 100%;
    max-width: 420px;
    
    .login-box {
      background: #fff;
      border-radius: 12px;
      padding: 50px 40px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
      
      .login-header {
        text-align: center;
        margin-bottom: 40px;
        
        .logo {
          width: 80px;
          height: 80px;
          margin-bottom: 20px;
          object-fit: contain;
        }
        
        h2 {
          font-size: 24px;
          font-weight: 600;
          color: #333;
          margin-bottom: 8px;
        }
        
        p {
          font-size: 14px;
          color: #999;
        }
      }
      
      .login-form {
        :deep(.el-form-item) {
          margin-bottom: 24px;
        }
        
        :deep(.el-input__wrapper) {
          border-radius: 8px;
        }
        
        .login-button {
          width: 100%;
          height: 44px;
          font-size: 16px;
          font-weight: 500;
          border-radius: 8px;
          margin-top: 10px;
        }
      }
      
      .login-footer {
        text-align: center;
        margin-top: 30px;
        padding-top: 20px;
        border-top: 1px solid #eee;
        
        :deep(.el-link) {
          color: #999;
          font-size: 14px;
          
          &:hover {
            color: #1890ff;
          }
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .support-login {
    .login-container {
      .login-box {
        padding: 40px 30px;
        
        .login-header {
          margin-bottom: 30px;
          
          .logo {
            width: 60px;
            height: 60px;
          }
          
          h2 {
            font-size: 20px;
          }
        }
      }
    }
  }
}
</style>

