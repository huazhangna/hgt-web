import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('userInfo', () => {
    const userInfo = ref(null)
    const permissions = ref([])  // 用户权限列表
    const roles = ref([])        // 用户角色列表
    
    const setInfo = (data) => {
        if (!data) {
            if (import.meta.env.DEV) {
                console.warn('setInfo: 数据为空')
            }
            return
        }
        
        // 合并用户信息（保留原有信息）
        // 如果 userInfo.value 是 null，先初始化为空对象
        if (userInfo.value === null) {
            userInfo.value = {}
        }
        userInfo.value = { ...userInfo.value, ...data }
        
        // 从用户信息中提取权限和角色
        // 支持两种数据结构：
        // 1. { user: {...}, roles: [...], permissions: [...] } - 后端返回的格式
        // 2. { ..., roles: [...], permissions: [...] } - 合并后的格式
        if (data?.permissions !== undefined) {
            permissions.value = Array.isArray(data.permissions) ? data.permissions : []
        } else if (data?.user?.permissions !== undefined) {
            permissions.value = Array.isArray(data.user.permissions) ? data.user.permissions : []
        }
        
        // 处理角色数据
        if (data?.roles !== undefined) {
            roles.value = Array.isArray(data.roles) ? data.roles : []
        } else if (data?.user?.roles !== undefined) {
            roles.value = Array.isArray(data.user.roles) ? data.user.roles : []
        }
        
        // 如果用户信息中有role字段（单个角色）
        if (data?.role && !roles.value.includes(data.role)) {
            roles.value.push(data.role)
        }
        
        // 如果用户信息中有userType，根据userType判断角色（兼容旧逻辑）
        if (data?.userType === 'admin' && !roles.value.includes('ADMIN')) {
            roles.value.push('ADMIN')
        }
        
        // 只在开发环境且角色列表变化时输出（减少日志）
        if (import.meta.env.DEV && roles.value.length > 0) {
            console.log('setInfo: 角色列表已更新', {
                roles: [...roles.value],
                count: roles.value.length
            })
        }
    }
    
    const getToken = () => {
        return userInfo.value?.token || ''
    }
    
    const clearInfo = () => {
        userInfo.value = null
        permissions.value = []
        roles.value = []
    }
    
    /**
     * 检查用户是否有指定角色
     * @param {string} role - 角色名称
     * @returns {boolean}
     */
    const hasRole = (role) => {
        if (!role) {
            if (import.meta.env.DEV) {
                console.warn('hasRole: 角色参数为空')
            }
            return false
        }
        
        const rolesArray = roles.value || []
        if (!Array.isArray(rolesArray) || rolesArray.length === 0) {
            // 如果没有角色列表，尝试从userType判断
            if (userInfo.value?.userType === 'admin' && role === 'ADMIN') {
                if (import.meta.env.DEV) {
                    console.log('hasRole: 通过userType判断为管理员')
                }
                return true
            }
            if (import.meta.env.DEV) {
                console.warn('hasRole: 角色列表为空', {
                    role,
                    rolesArray,
                    userInfo: userInfo.value
                })
            }
            return false
        }
        
        // 支持多种角色格式：SUPPORT, ROLE_SUPPORT
        const hasRole = rolesArray.includes(role) || 
                        rolesArray.includes(`ROLE_${role}`) ||
                        rolesArray.some(r => r && String(r).replace('ROLE_', '') === role)
        
        // 只在需要时输出调试信息（减少日志）
        if (import.meta.env.DEV && !hasRole) {
            console.log('hasRole 检查结果:', {
                role,
                hasRole,
                rolesArray: [...rolesArray],
                checks: {
                    direct: rolesArray.includes(role),
                    withPrefix: rolesArray.includes(`ROLE_${role}`),
                    some: rolesArray.some(r => r && String(r).replace('ROLE_', '') === role)
                }
            })
        }
        
        return hasRole
    }
    
    /**
     * 检查用户是否有指定权限
     * @param {string} permission - 权限名称
     * @returns {boolean}
     */
    const hasPermission = (permission) => {
        if (!permission || permissions.value.length === 0) return false
        return permissions.value.includes(permission)
    }
    
    /**
     * 检查用户是否有任一权限
     * @param {string[]} permissionList - 权限列表
     * @returns {boolean}
     */
    const hasAnyPermission = (permissionList) => {
        if (!permissionList || permissionList.length === 0) return false
        return permissionList.some(p => permissions.value.includes(p))
    }
    
    /**
     * 检查用户是否有所有权限
     * @param {string[]} permissionList - 权限列表
     * @returns {boolean}
     */
    const hasAllPermissions = (permissionList) => {
        if (!permissionList || permissionList.length === 0) return false
        return permissionList.every(p => permissions.value.includes(p))
    }
    
    /**
     * 设置权限列表
     * @param {string[]} perms - 权限列表
     */
    const setPermissions = (perms) => {
        permissions.value = Array.isArray(perms) ? perms : []
    }
    
    /**
     * 设置角色列表
     * @param {string[]} roleList - 角色列表
     */
    const setRoles = (roleList) => {
        roles.value = Array.isArray(roleList) ? roleList : []
    }
    
    /**
     * 检查是否是管理员
     * @returns {boolean}
     */
    const isAdmin = computed(() => {
        return hasRole('ADMIN')
    })
    
    return {
        userInfo,
        permissions,
        roles,
        setInfo,
        getToken,
        clearInfo,
        hasRole,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        setPermissions,
        setRoles,
        isAdmin
    }
}, {
    persist: {
        key: 'hgt-user-cache'
    }
})