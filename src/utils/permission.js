import { useUserStore } from '@/stores/user'

/**
 * 检查用户是否有指定角色
 * @param {string} role - 角色名称
 * @returns {boolean}
 */
export const hasRole = (role) => {
  const userStore = useUserStore()
  if (!userStore.userInfo) return false
  return userStore.hasRole?.(role) || false
}

/**
 * 检查用户是否有指定权限
 * @param {string} permission - 权限名称
 * @returns {boolean}
 */
export const hasPermission = (permission) => {
  const userStore = useUserStore()
  if (!userStore.userInfo) return false
  return userStore.hasPermission?.(permission) || false
}

/**
 * 检查用户是否有任一权限
 * @param {string[]} permissionList - 权限列表
 * @returns {boolean}
 */
export const hasAnyPermission = (permissionList) => {
  const userStore = useUserStore()
  if (!userStore.userInfo || !permissionList || permissionList.length === 0) return false
  return userStore.hasAnyPermission?.(permissionList) || false
}

/**
 * 检查用户是否有所有权限
 * @param {string[]} permissionList - 权限列表
 * @returns {boolean}
 */
export const hasAllPermissions = (permissionList) => {
  const userStore = useUserStore()
  if (!userStore.userInfo || !permissionList || permissionList.length === 0) return false
  return userStore.hasAllPermissions?.(permissionList) || false
}

/**
 * 检查用户是否是管理员
 * @returns {boolean}
 */
export const isAdmin = () => {
  return hasRole('ADMIN')
}

/**
 * 权限指令（用于模板中）
 * 使用方式：v-permission="'PERMISSION_NAME'"
 */
export const permissionDirective = {
  mounted(el, binding) {
    const { value } = binding
    if (value && !hasPermission(value)) {
      el.style.display = 'none'
      // 或者直接移除元素
      // el.parentNode?.removeChild(el)
    }
  },
  updated(el, binding) {
    const { value } = binding
    if (value && !hasPermission(value)) {
      el.style.display = 'none'
    } else {
      el.style.display = ''
    }
  }
}

