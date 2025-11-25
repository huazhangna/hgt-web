/**
 * 统一错误处理工具
 */
import { ElMessage, ElMessageBox } from 'element-plus'

/**
 * 处理API错误
 * @param {Error} error - 错误对象
 * @param {Object} options - 配置选项
 * @param {string} options.defaultMessage - 默认错误消息
 * @param {boolean} options.showMessage - 是否显示消息
 * @param {Function} options.onError - 错误回调
 */
export const handleApiError = (error, options = {}) => {
  const {
    defaultMessage = '操作失败，请稍后重试',
    showMessage = true,
    onError
  } = options

  let errorMessage = defaultMessage

  if (error?.response?.data) {
    const data = error.response.data
    errorMessage = data.message || data.msg || errorMessage
  } else if (error?.message) {
    errorMessage = error.message
  }

  if (showMessage) {
    ElMessage.error(errorMessage)
  }

  if (onError && typeof onError === 'function') {
    onError(error, errorMessage)
  }

  console.error('API Error:', error)
  return errorMessage
}

/**
 * 处理业务错误
 * @param {Object} response - 响应对象
 * @param {string} defaultMessage - 默认错误消息
 */
export const handleBusinessError = (response, defaultMessage = '操作失败') => {
  if (response?.code !== 200) {
    const message = response?.message || response?.msg || defaultMessage
    ElMessage.error(message)
    return true
  }
  return false
}

/**
 * 确认对话框
 * @param {string} message - 提示消息
 * @param {string} title - 标题
 * @param {Object} options - 配置选项
 */
export const confirmAction = (message, title = '提示', options = {}) => {
  return ElMessageBox.confirm(message, title, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    ...options
  })
}

/**
 * 成功提示
 * @param {string} message - 提示消息
 */
export const showSuccess = (message = '操作成功') => {
  ElMessage.success(message)
}

/**
 * 警告提示
 * @param {string} message - 提示消息
 */
export const showWarning = (message = '警告') => {
  ElMessage.warning(message)
}

/**
 * 信息提示
 * @param {string} message - 提示消息
 */
export const showInfo = (message = '提示') => {
  ElMessage.info(message)
}

