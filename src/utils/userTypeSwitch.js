/**
 * 用户类型切换工具函数
 * 统一处理用户类型切换逻辑，确保与后端一致
 */

import { changeUserRole, GetUserDetailAPI } from '@/apis/user'
import { ElMessage, ElLoading } from 'element-plus'

/**
 * 切换用户类型
 * @param {string} targetUserType - 目标用户类型 ('recruiter' | 'jobseeker')
 * @param {Object} options - 配置选项
 * @param {boolean} options.showLoading - 是否显示加载提示
 * @param {boolean} options.showSuccess - 是否显示成功提示
 * @param {Function} options.onSuccess - 成功回调
 * @param {Function} options.onError - 错误回调
 * @returns {Promise<{success: boolean, data?: any, error?: string}>}
 */
export const switchUserType = async (targetUserType, options = {}) => {
  const { 
    showLoading = true, 
    showSuccess = true,
    onSuccess = null,
    onError = null
  } = options
  
  // 验证目标类型
  if (targetUserType !== 'recruiter' && targetUserType !== 'jobseeker') {
    const error = '用户类型不支持，仅支持 recruiter 或 jobseeker'
    ElMessage.error(error)
    if (onError) onError(error)
    return { success: false, error }
  }
  
  let loadingInstance = null
  
  try {
    if (showLoading) {
      loadingInstance = ElLoading.service({
        lock: true,
        text: '正在切换用户类型...',
        background: 'rgba(0, 0, 0, 0.7)'
      })
    }
    
    // 调用后端接口切换用户类型
    const response = await changeUserRole(targetUserType)
    
    if (loadingInstance) {
      loadingInstance.close()
    }
    
    // 处理返回的数据
    let userData = null
    if (response?.data) {
      // 后端返回的数据结构可能是 { user: {...}, roles: [...], permissions: [...] }
      userData = response.data.user || response.data
    }
    
    if (showSuccess) {
      ElMessage.success('用户类型切换成功')
    }
    
    if (onSuccess) {
      onSuccess(userData, response?.data)
    }
    
    return { 
      success: true, 
      data: response?.data,
      userData 
    }
  } catch (error) {
    if (loadingInstance) {
      loadingInstance.close()
    }
    
    const errorMessage = error?.response?.data?.message || 
                        error?.message || 
                        '切换用户类型失败，请稍后重试'
    ElMessage.error(errorMessage)
    console.error('切换用户类型失败:', error)
    
    if (onError) {
      onError(error, errorMessage)
    }
    
    return { 
      success: false, 
      error: errorMessage 
    }
  }
}

/**
 * 获取默认路径（根据用户类型）
 * @param {string} userType - 用户类型
 * @returns {string} 默认路径
 */
export const getDefaultPath = (userType) => {
  switch (userType) {
    case 'recruiter':
      return '/compsystem'
    case 'jobseeker':
      return '/home'
    case 'admin':
      return '/admin'
    default:
      return '/home'
  }
}

/**
 * 切换用户类型并跳转
 * @param {string} targetUserType - 目标用户类型
 * @param {Object} options - 配置选项
 * @param {string} options.redirectPath - 跳转路径（可选，默认根据用户类型）
 * @param {boolean} options.reload - 是否刷新页面
 * @param {Function} options.onSuccess - 成功回调（可选，在跳转前执行）
 * @param {Object} options.router - Vue Router 实例（可选，如果不提供则使用 window.location）
 * @returns {Promise}
 */
export const switchUserTypeAndRedirect = async (targetUserType, options = {}) => {
  const { redirectPath = null, reload = true, onSuccess = null, router = null } = options
  
  const result = await switchUserType(targetUserType, {
    showLoading: options.showLoading !== false,
    showSuccess: options.showSuccess !== false,
    onSuccess: async (userData, responseData) => {
      // 更新用户信息
      if (responseData) {
        const { useUserStore } = await import('@/stores/user')
        const userStore = useUserStore()
        
        // 重新获取完整的用户信息
        try {
          const userInfoResponse = await GetUserDetailAPI()
          if (userInfoResponse?.data) {
            userStore.setInfo(userInfoResponse.data)
          } else if (responseData) {
            // 如果获取失败，使用接口返回的数据
            userStore.setInfo(responseData)
          }
        } catch (error) {
          console.warn('获取用户信息失败，使用接口返回的数据:', error)
          if (responseData) {
            userStore.setInfo(responseData)
          }
        }
      }
      
      // 执行自定义成功回调（在跳转前执行）
      if (onSuccess) {
        onSuccess(userData, responseData)
      }
      
      // 跳转
      if (redirectPath || reload) {
        const path = redirectPath || getDefaultPath(targetUserType)
        
        if (reload) {
          // 刷新页面以确保权限生效
          if (router) {
            await router.push(path)
            window.location.reload()
          } else {
            // 使用 window.location 进行跳转并刷新
            window.location.href = path
          }
        } else {
          // 不刷新页面，直接跳转
          if (router) {
            await router.push(path)
          } else {
            window.location.href = path
          }
        }
      }
    }
  })
  
  return result
}

