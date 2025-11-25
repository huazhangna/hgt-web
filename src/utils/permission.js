import { useUserStore } from '@/stores/user'

/**
 * 检查用户是否有指定角色
 * @param {string} role - 角色名称
 * @returns {boolean}
 */
export const hasRole = (role) => {
  const userStore = useUserStore()
  if (!userStore.userInfo) {
    if (import.meta.env.DEV) {
      console.warn('hasRole: 用户未登录')
    }
    return false
  }
  
  // 如果 userStore.hasRole 存在，使用它
  if (userStore.hasRole && typeof userStore.hasRole === 'function') {
    const result = userStore.hasRole(role)
    // 只在失败时输出调试信息（减少日志）
    if (import.meta.env.DEV && !result) {
      console.log('hasRole 检查:', {
        role,
        result,
        roles: userStore.roles,
        rolesArray: Array.isArray(userStore.roles) ? [...userStore.roles] : []
      })
    }
    return result
  }
  
  // 备用检查逻辑
  const roles = userStore.roles || []
  if (!Array.isArray(roles) || roles.length === 0) {
    if (import.meta.env.DEV) {
      console.warn('hasRole: 角色列表为空', { roles, userInfo: userStore.userInfo })
    }
    return false
  }
  
  // 支持多种角色格式：SUPPORT, ROLE_SUPPORT
  const hasRole = roles.includes(role) || 
                  roles.includes(`ROLE_${role}`) ||
                  roles.some(r => r && r.replace('ROLE_', '') === role)
  
  // 只在失败时输出调试信息（减少日志）
  if (import.meta.env.DEV && !hasRole) {
    console.log('hasRole 备用检查:', {
      role,
      hasRole,
      roles: [...roles]
    })
  }
  
  return hasRole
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

