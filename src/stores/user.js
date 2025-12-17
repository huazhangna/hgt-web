import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import * as userAPI from '@/apis/user'
import { LogoutAPI } from '@/apis/user'

export const useUserStore = defineStore('userInfo', () => {
    const userInfo = ref(null)
    const permissions = ref([])  // 用户权限列表
    const roles = ref([])        // 用户角色列表（所有可用角色）
    const currentRole = ref(null) // 当前激活的角色（用于多角色数据隔离）
    const refreshToken = ref('') // refresh_token 用于刷新 access_token
    const loginEntryType = ref('') // 登录入口类型（recruiter/jobseeker/admin/support），作为fallback
    const isSwitching = ref(false) // 角色切换状态标记，用于防止重复请求
    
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
        
        // 确保至少保留 token（如果存在）
        const existingToken = userInfo.value?.token || data?.token
        
        userInfo.value = { ...userInfo.value, ...userData }
        
        // 确保 token 被保留（优先级：新 token > 现有 token）
        if (data?.token) {
            userInfo.value.token = data.token
        } else if (existingToken && !userInfo.value.token) {
            userInfo.value.token = existingToken
        }
        
        // 确保 userInfo 至少包含一些基本信息（id, username, phone 等）
        // 如果 userInfo 是空对象，至少保留 token
        if (Object.keys(userInfo.value).length === 0 && existingToken) {
            userInfo.value = { token: existingToken }
        }
        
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
        
        // 设置当前激活的角色（currentRole）
        // 优先级：data.currentRole > data.user.currentRole > userInfo.value.currentRole
        if (data?.currentRole !== undefined) {
            currentRole.value = data.currentRole
        } else if (data?.user?.currentRole !== undefined) {
            currentRole.value = data.user.currentRole
        } else if (userData?.currentRole !== undefined) {
            currentRole.value = userData.currentRole
        }
        // 如果没有明确提供currentRole，但用户信息中有，则使用
        if (currentRole.value === null && userInfo.value?.currentRole) {
            currentRole.value = userInfo.value.currentRole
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
                currentRole: currentRole.value,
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
    
    /**
     * 清除用户信息（仅清除本地数据，不调用后端）
     */
    const clearInfo = () => {
        userInfo.value = null
        permissions.value = []
        roles.value = []
        currentRole.value = null
        refreshToken.value = ''
        loginEntryType.value = ''
    }
    
    /**
     * 退出登录（调用后端接口并清理用户信息）
     * @returns {Promise<boolean>} 是否退出成功
     */
    const logout = async () => {
        try {
            // 调用后端退出登录接口（使用静态导入，避免动态导入的性能开销）
            try {
                await LogoutAPI()
            } catch (error) {
                // 即使后端调用失败，也继续清理本地数据
                // 这样可以确保用户即使在后端服务异常时也能正常退出
                if (import.meta.env.DEV) {
                    console.warn('退出登录接口调用失败，继续清理本地数据:', error)
                }
            }
            
            // 清理本地用户信息
            clearInfo()
            
            // 清理 localStorage 和 sessionStorage（如果使用了持久化）
            try {
                localStorage.removeItem('hgt-user-cache')
                sessionStorage.clear()
            } catch (e) {
                // 忽略清理存储的错误（某些浏览器可能禁用 localStorage）
                if (import.meta.env.DEV) {
                    console.warn('清理本地存储失败:', e)
                }
            }
            
            if (import.meta.env.DEV) {
                console.log('退出登录成功')
            }
            
            return true
        } catch (error) {
            if (import.meta.env.DEV) {
                console.error('退出登录异常:', error)
            }
            // 即使出错也清理本地数据，确保用户能够退出
            clearInfo()
            return false
        }
    }
    
    /**
     * 获取登录入口类型
     * @returns {string}
     */
    const getLoginEntryType = () => {
        return loginEntryType.value || ''
    }
    
    /**
     * 设置登录入口类型
     * @param {string} entryType - 登录入口类型
     */
    const setLoginEntryType = (entryType) => {
        loginEntryType.value = entryType || ''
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
        return rolesArray.includes('ADMIN')
    })
    
    /**
     * 切换当前角色
     * @param {string} targetRole - 目标角色
     * @returns {Promise<boolean>} 是否切换成功
     */
    const switchRole = async (targetRole) => {
        if (!targetRole) {
            if (import.meta.env.DEV) {
                console.warn('switchRole: 目标角色为空')
            }
            return false
        }
        
        // 检查目标角色是否在可用角色列表中
        const rolesArray = roles.value || []
        if (!rolesArray.includes(targetRole)) {
            if (import.meta.env.DEV) {
                console.warn('switchRole: 目标角色不在可用角色列表中', {
                    targetRole,
                    availableRoles: rolesArray
                })
            }
            return false
        }
        
        // 如果已经是目标角色，直接返回成功
        if (currentRole.value === targetRole) {
            if (import.meta.env.DEV) {
                console.log('switchRole: 已经是目标角色，无需切换', { targetRole })
            }
            return true
        }
        
        // 防止重复请求
        if (isSwitching.value) {
            if (import.meta.env.DEV) {
                console.warn('switchRole: 正在切换中，请勿重复操作')
            }
            return false
        }
        
        isSwitching.value = true
        
        try {
            // 调用后端API切换角色（使用静态导入，避免动态导入的性能开销）
            const response = await userAPI.switchCurrentRole(targetRole)
            
            if (response && response.code === 200) {
                // 更新当前角色
                if (response.data && response.data.currentRole) {
                    currentRole.value = response.data.currentRole
                } else {
                    currentRole.value = targetRole
                }
                
                // 如果响应中包含新的 token，更新 token
                if (response.data && response.data.accessToken) {
                    setTokens(response.data.accessToken, response.data.refreshToken || refreshToken.value)
                    if (import.meta.env.DEV) {
                        console.log('switchRole: Token已更新')
                    }
                }
                
                // 如果响应中包含用户信息，更新用户信息
                if (response.data && response.data.user) {
                    setInfo(response.data)
                } else if (response.data && response.data.availableRoles) {
                    // 更新可用角色列表
                    roles.value = response.data.availableRoles || []
                }
                
                if (import.meta.env.DEV) {
                    console.log('switchRole: 角色切换成功', {
                        targetRole,
                        currentRole: currentRole.value,
                        availableRoles: roles.value
                    })
                }
                return true
            } else {
                if (import.meta.env.DEV) {
                    console.error('switchRole: 角色切换失败', response)
                }
                return false
            }
        } catch (error) {
            if (import.meta.env.DEV) {
                console.error('switchRole: 角色切换异常', error)
            }
            return false
        } finally {
            isSwitching.value = false
        }
    }
    
    /**
     * 设置当前角色（不调用API，仅更新本地状态）
     * @param {string} role - 角色名称
     */
    const setCurrentRole = (role) => {
        currentRole.value = role
    }
    
    /**
     * 检查当前角色是否匹配
     * @param {string} role - 角色名称
     * @returns {boolean}
     */
    const hasCurrentRole = (role) => {
        if (!role || !currentRole.value) {
            return false
        }
        // 支持大小写不敏感的比较
        return currentRole.value.toUpperCase() === role.toUpperCase() ||
               currentRole.value.toUpperCase() === `ROLE_${role.toUpperCase()}` ||
               currentRole.value.replace(/^ROLE_/, '').toUpperCase() === role.toUpperCase()
    }
    
    /**
     * 从服务器重新获取用户信息（包括角色和权限）
     * @returns {Promise<boolean>} 是否获取成功
     */
    const fetchUserInfo = async () => {
        try {
            const { GetUserDetailAPI } = await import('@/apis/user')
            const response = await GetUserDetailAPI()
            
            if (response && response.code === 200 && response.data) {
                // 使用 setInfo 更新用户信息（包括角色和权限）
                setInfo(response.data)
                
                if (import.meta.env.DEV) {
                    console.log('fetchUserInfo: 用户信息已更新', {
                        roles: [...roles.value],
                        currentRole: currentRole.value,
                        permissionsCount: permissions.value.length
                    })
                }
                return true
            } else {
                if (import.meta.env.DEV) {
                    console.warn('fetchUserInfo: 获取用户信息失败', response)
                }
                return false
            }
        } catch (error) {
            if (import.meta.env.DEV) {
                console.error('fetchUserInfo: 获取用户信息异常', error)
            }
            return false
        }
    }
    
    return {
        userInfo,
        permissions,
        roles,
        currentRole,
        refreshToken,
        loginEntryType,
        setInfo,
        getToken,
        getRefreshToken,
        setTokens,
        clearInfo,
        getLoginEntryType,
        setLoginEntryType,
        hasRole,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        setPermissions,
        setRoles,
        isAdmin,
        switchRole,
        setCurrentRole,
        hasCurrentRole,
        fetchUserInfo,
        logout
    }
}, {
    persist: {
        key: 'hgt-user-cache'
    }
})