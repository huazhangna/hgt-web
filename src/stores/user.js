import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('userInfo', () => {
    const userInfo = ref(null)
    const permissions = ref([])  // 用户权限列表
    const roles = ref([])        // 用户角色列表
    const refreshToken = ref('') // refresh_token 用于刷新 access_token
    
    const setInfo = (data) => {
        if (!data) {
            if (import.meta.env.DEV) {
                console.warn('setInfo: 数据为空')
            }
            return
        }
        
        // 提取权限和角色（在合并之前，避免被覆盖）
        // 支持两种数据结构：
        // 1. { user: {...}, roles: [...], permissions: [...] } - 后端返回的格式
        // 2. { ..., roles: [...], permissions: [...] } - 合并后的格式
        let newPermissions = undefined
        let newRoles = undefined
        
        if (data?.permissions !== undefined) {
            newPermissions = Array.isArray(data.permissions) ? data.permissions : []
        } else if (data?.user?.permissions !== undefined) {
            newPermissions = Array.isArray(data.user.permissions) ? data.user.permissions : []
        }
        
        if (data?.roles !== undefined) {
            newRoles = Array.isArray(data.roles) ? data.roles : []
        } else if (data?.user?.roles !== undefined) {
            newRoles = Array.isArray(data.user.roles) ? data.user.roles : []
        }
        
        // 合并用户信息（保留原有信息）
        // 如果 userInfo.value 是 null，先初始化为空对象
        if (userInfo.value === null) {
            userInfo.value = {}
        }
        
        // 如果 data 中有 user 字段，提取 user 字段的内容进行合并
        // 避免将 user 对象本身合并到 userInfo 中
        const userData = data.user ? { ...data.user } : { ...data }
        // 移除 roles 和 permissions，它们应该单独处理
        delete userData.roles
        delete userData.permissions
        
        userInfo.value = { ...userInfo.value, ...userData }
        
        // 更新权限和角色（只有在明确提供时才更新）
        if (newPermissions !== undefined) {
            permissions.value = newPermissions
        }
        
        if (newRoles !== undefined) {
            roles.value = [...newRoles] // 创建新数组，避免引用问题
        }
        
        // 如果用户信息中有role字段（单个角色），添加到角色列表
        if (data?.role && !roles.value.includes(data.role)) {
            roles.value.push(data.role)
        }
        
        // 注意：userType不能判断角色，角色必须基于后端返回的roles列表
        // 已移除基于userType的角色判断逻辑
        
        // 保存 refresh_token（如果提供）
        if (data?.refresh_token) {
            refreshToken.value = data.refresh_token
        } else if (data?.refreshToken) {
            refreshToken.value = data.refreshToken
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
    
    /**
     * 获取 refresh_token
     * @returns {string}
     */
    const getRefreshToken = () => {
        return refreshToken.value || ''
    }
    
    /**
     * 设置 tokens（access_token 和 refresh_token）
     * @param {string} accessToken - access_token
     * @param {string} refreshTokenValue - refresh_token
     */
    const setTokens = (accessToken, refreshTokenValue) => {
        if (userInfo.value === null) {
            userInfo.value = {}
        }
        userInfo.value.token = accessToken
        if (refreshTokenValue) {
            refreshToken.value = refreshTokenValue
        }
    }
    
    const clearInfo = () => {
        userInfo.value = null
        permissions.value = []
        roles.value = []
        refreshToken.value = ''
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
            // 注意：userType不能判断角色，角色必须基于后端返回的roles列表
            // 已移除基于userType的角色判断逻辑
            if (import.meta.env.DEV) {
                console.warn('hasRole: 角色列表为空', {
                    role,
                    rolesArray,
                    userInfo: userInfo.value
                })
            }
            return false
        }
        
        // 支持多种角色格式：SUPPORT, ROLE_SUPPORT, ADMIN, ROLE_ADMIN
        // 同时支持大小写不敏感的比较
        const normalizedRole = role.toUpperCase()
        const hasRole = rolesArray.some(r => {
            if (!r) return false
            const normalizedR = String(r).toUpperCase()
            const rWithoutPrefix = normalizedR.replace(/^ROLE_/, '')
            const roleWithoutPrefix = normalizedRole.replace(/^ROLE_/, '')
            return normalizedR === normalizedRole || 
                   normalizedR === `ROLE_${normalizedRole}` ||
                   rWithoutPrefix === roleWithoutPrefix ||
                   normalizedR === `ROLE_${roleWithoutPrefix}`
        })
        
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
        const rolesArray = roles.value || []
        if (!Array.isArray(rolesArray) || rolesArray.length === 0) {
            // 注意：userType不能判断角色，角色必须基于后端返回的roles列表
            return false
        }
        // 支持多种角色格式：ADMIN, ROLE_ADMIN
        return rolesArray.includes('ADMIN') || 
               rolesArray.includes('ROLE_ADMIN') ||
               rolesArray.some(r => r && String(r).replace('ROLE_', '') === 'ADMIN')
    })
    
    return {
        userInfo,
        permissions,
        roles,
        refreshToken,
        setInfo,
        getToken,
        getRefreshToken,
        setTokens,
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