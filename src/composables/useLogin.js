/**
 * 登录逻辑 Composable
 * 统一处理密码登录和验证码登录逻辑
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { LoginByPasswordCodeAPI, LoginByPhoneCodeAPI, GetUserDetailAPI } from '@/apis/user'

/**
 * 使用登录逻辑
 * @param {Object} options 配置选项
 * @param {string} options.userType 用户类型：'admin' | 'support' | 'recruiter' | 'jobseeker'
 * @param {string} options.redirectPath 登录成功后的跳转路径
 * @param {Function} options.roleValidator 角色验证函数，返回boolean
 * @param {string} options.errorMessage 角色验证失败时的错误提示
 * @param {Function} options.onSuccess 登录成功回调（可选）
 * @param {Function} options.onError 登录失败回调（可选）
 */
export function useLogin(options) {
  const {
    userType,
    redirectPath,
    roleValidator,
    errorMessage: roleErrorMessage,
    onSuccess,
    onError
  } = options

  const router = useRouter()
  const userStore = useUserStore()
  
  const loading = ref(false)
  const errorMessage = ref('')

  /**
   * 初始化当前角色
   */
  const initCurrentRole = (userData) => {
    if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
      // 优先使用用户信息中的currentRole
      if (userData.user?.currentRole) {
        userStore.setCurrentRole(userData.user.currentRole)
      } else if (userData.currentRole) {
        userStore.setCurrentRole(userData.currentRole)
      } else {
        // 如果没有，根据userType设置默认角色
        const roleMap = {
          'admin': 'ADMIN',
          'support': 'SUPPORT',
          'recruiter': 'RECRUITER',
          'jobseeker': 'JOBSEEKER'
        }
        const defaultRole = roleMap[userType]
        
        // 特殊处理：企业端登录（recruiter）
        // 如果用户没有RECRUITER角色，后端会设置为USER角色
        // 但前端可能收到其他角色（如SUPPORT），此时应该使用第一个可用角色
        if (userType === 'recruiter') {
          // 优先尝试使用RECRUITER角色
          if (userStore.roles.includes('RECRUITER')) {
            userStore.setCurrentRole('RECRUITER')
          } else if (userStore.roles.includes('USER')) {
            // 如果后端设置了USER角色，使用它
            userStore.setCurrentRole('USER')
          } else {
            // 否则使用第一个可用角色（可能是SUPPORT等）
            userStore.setCurrentRole(userStore.roles[0])
          }
        } else {
          // 其他登录类型：优先使用默认角色，如果不存在则使用第一个可用角色
          if (defaultRole && userStore.roles.includes(defaultRole)) {
            userStore.setCurrentRole(defaultRole)
          } else {
            userStore.setCurrentRole(userStore.roles[0])
          }
        }
      }
    }
  }

  /**
   * 处理登录响应
   */
  const handleLoginResponse = async (loginRes) => {
    // 处理响应结构，兼容不同的响应格式
    const responseData = loginRes?.data || loginRes
    if (responseData?.code !== undefined && responseData.code !== 200) {
      const errorMsg = responseData.message || responseData.msg || '登录失败，请检查用户名和密码'
      errorMessage.value = errorMsg
      ElMessage.error(errorMsg)
      return false
    }

    // 保存token和refresh_token，同时保存loginEntryType
    const tokenData = responseData?.data || responseData
    userStore.setInfo({ 
      token: tokenData?.access_token || tokenData?.token,
      refresh_token: tokenData?.refresh_token,
      loginEntryType: userType // 保存登录入口类型
    })

    // 获取用户详细信息（包括角色和权限）
    const userRes = await GetUserDetailAPI()
    const userResponseData = userRes?.data || userRes
    if (userResponseData?.code !== undefined && userResponseData.code !== 200) {
      const errorMsg = userResponseData.message || userResponseData.msg || '获取用户信息失败'
      errorMessage.value = errorMsg
      ElMessage.error(errorMsg)
      userStore.clearInfo()
      return false
    }

    const userData = userResponseData?.data || userResponseData
    if (userData) {
      // 确保token也被包含在用户信息中
      // 后端返回的数据结构：{ user: {...}, roles: [...], permissions: [...] }
      const infoData = {
        ...userData,
        token: tokenData?.access_token || tokenData?.token,
        refresh_token: tokenData?.refresh_token,
        loginEntryType: userType // 保存登录入口类型
      }
      
      if (import.meta.env.DEV) {
        console.log('useLogin: 设置用户信息', {
          hasUser: !!userData.user,
          hasRoles: !!userData.roles,
          hasPermissions: !!userData.permissions,
          userDataKeys: Object.keys(userData)
        })
      }
      
      userStore.setInfo(infoData)

      // 等待一下确保数据已保存
      await new Promise(resolve => setTimeout(resolve, 100))
      
      // 验证 userInfo 是否被正确设置
      if (import.meta.env.DEV) {
        console.log('useLogin: 用户信息设置后验证', {
          userInfo: userStore.userInfo,
          roles: userStore.roles,
          currentRole: userStore.currentRole,
          hasUserInfo: !!userStore.userInfo
        })
      }

      // 初始化当前角色
      initCurrentRole(userData)
    } else {
      // 即使 userData 为空，也要确保至少设置了 token
      userStore.setInfo({
        token: tokenData?.access_token || tokenData?.token,
        refresh_token: tokenData?.refresh_token
      })
      
      if (import.meta.env.DEV) {
        console.warn('useLogin: userData 为空，仅设置 token')
      }
    }

    return true
  }

  /**
   * 密码登录
   */
  const handlePasswordLogin = async (username, password) => {
    loading.value = true
    errorMessage.value = ''

    try {
      // 调用登录API
      const loginRes = await LoginByPasswordCodeAPI({
        phone: username,
        password: password,
        userType: userType
      })

      // 处理登录响应
      const success = await handleLoginResponse(loginRes)
      if (!success) {
        loading.value = false
        if (onError) onError(errorMessage.value)
        return false
      }

      // 验证角色权限
      if (roleValidator && !roleValidator()) {
        const errorMsg = roleErrorMessage || '您没有权限访问'
        errorMessage.value = errorMsg
        ElMessage.error(errorMsg)
        userStore.clearInfo()
        loading.value = false
        if (onError) onError(errorMsg)
        return false
      }

      // 登录成功
      errorMessage.value = ''
      ElMessage.success('登录成功')
      
      if (onSuccess) {
        onSuccess()
      } else if (redirectPath) {
        await router.push(redirectPath)
      }

      return true
    } catch (error) {
      console.error('登录失败:', error)
      let errorMsg = '登录失败，请检查网络连接'
      if (error.response && error.response.data) {
        errorMsg = error.response.data.message || error.response.data.msg || errorMsg
      } else if (error.message) {
        errorMsg = error.message
      }
      errorMessage.value = errorMsg
      ElMessage.error(errorMsg)
      userStore.clearInfo()
      if (onError) onError(errorMsg)
      return false
    } finally {
      loading.value = false
    }
  }

  /**
   * 验证码登录
   */
  const handleSmsLogin = async (phone, code) => {
    loading.value = true
    errorMessage.value = ''

    try {
      // 调用登录API
      const loginRes = await LoginByPhoneCodeAPI({
        phone: phone,
        code: code,
        userType: userType
      })

      // 处理登录响应
      const success = await handleLoginResponse(loginRes)
      if (!success) {
        loading.value = false
        if (onError) onError(errorMessage.value)
        return false
      }

      // 验证角色权限
      if (roleValidator && !roleValidator()) {
        const errorMsg = roleErrorMessage || '您没有权限访问'
        errorMessage.value = errorMsg
        ElMessage.error(errorMsg)
        userStore.clearInfo()
        loading.value = false
        if (onError) onError(errorMsg)
        return false
      }

      // 登录成功
      errorMessage.value = ''
      ElMessage.success('登录成功')
      
      if (onSuccess) {
        onSuccess()
      } else if (redirectPath) {
        await router.push(redirectPath)
      }

      return true
    } catch (error) {
      console.error('登录失败:', error)
      let errorMsg = '登录失败，请检查网络连接'
      if (error.response && error.response.data) {
        errorMsg = error.response.data.message || error.response.data.msg || errorMsg
      } else if (error.message) {
        errorMsg = error.message
      }
      errorMessage.value = errorMsg
      ElMessage.error(errorMsg)
      userStore.clearInfo()
      if (onError) onError(errorMsg)
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    errorMessage,
    handlePasswordLogin,
    handleSmsLogin
  }
}
