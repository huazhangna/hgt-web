import axios from 'axios'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import { RefreshTokenAPI } from '@/apis/user'

// 创建axios实例
const httpInstance = axios.create({
    baseURL: '/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json;charset=UTF-8'
    }
})

// 刷新 token 的标志，防止并发刷新
let isRefreshing = false
// 存储待重试的请求
let failedQueue = []

// 处理队列中的请求
const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error)
        } else {
            prom.resolve(token)
        }
    })
    failedQueue = []
}

// 检查是否是页面首次加载（不包含刷新）
const isFirstLoadAfterClose = () => {
    // 检查performance.navigation.type
    const navigation = window.performance?.navigation
    if (navigation) {
        // type为1表示页面刷新，type为0表示首次加载或从历史记录加载
        // 但我们更关心的是完全关闭后重新打开
        return navigation.type === 0 || navigation.type === 2
    }
    
    // 备选方案：使用sessionStorage标记
    const isFirstLoad = !sessionStorage.getItem('pageLoaded')
    if (isFirstLoad) {
        sessionStorage.setItem('pageLoaded', 'true')
    }
    return isFirstLoad
}

// 判断是否是刷新操作
const isPageRefresh = () => {
    // 使用performance API检测页面加载类型
    const performance = window.performance
    if (performance && performance.navigation) {
        // type: 0 - 正常加载, 1 - 刷新, 2 - 后退/前进
        return performance.navigation.type === 1
    }
    
    // 备选方案：检查document.referrer
    if (document.referrer && document.referrer !== '') {
        // 如果有referrer且当前URL包含referrer，可能是刷新
        try {
            const referrerUrl = new URL(document.referrer)
            const currentUrl = new URL(window.location.href)
            return referrerUrl.pathname === currentUrl.pathname
        } catch (e) {
            return false
        }
    }
    
    return false
}

// 判断当前页面是否是首页
const isHomePage = () => {
    const currentPath = window.location.pathname
    return currentPath === '/' || 
           currentPath === '/home' || 
           currentPath.includes('/home') ||
           currentPath === '/index' ||
           currentPath === '/index.html' ||
           currentPath === '/login' ||
           currentPath.includes('/login')
}

// 静默处理401错误（不显示消息，不跳转）
const handleSilent401 = () => {
    const userStore = useUserStore()
    // 静默清除用户信息，不显示任何消息
    userStore.clearInfo()
    
    // 设置timer标记，用于其他逻辑判断
  //  localStorage.setItem('timer', 'true')
    
    // 如果当前在需要登录的页面，可以静默重定向到登录页
    if (!isHomePage() && !isPageRefresh()) {
        // 延迟重定向，避免影响页面加载
        setTimeout(() => {
            window.location.replace('/home')
        }, 100)
    }
}

// 请求拦截器
httpInstance.interceptors.request.use(
    (config) => {
        const userStore = useUserStore()
        const token = userStore.getToken()
        
        // 调试日志：检查Token是否存在
        if (import.meta.env.DEV) {
            console.log('[HTTP请求拦截器]', {
                url: config.url,
                hasToken: !!token,
                tokenLength: token ? token.length : 0,
                userInfo: !!userStore.userInfo,
                tokenPreview: token ? token.substring(0, 20) + '...' : 'null'
            })
        }
        
        
        // 添加页面加载类型标记
        if (!config._pageLoadTypeSet) {
            config._isFirstLoadAfterClose = isFirstLoadAfterClose()
            config._isPageRefresh = isPageRefresh()
            config._pageLoadTypeSet = true
        }
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        } else {
            // 如果没有Token，记录警告（可能是新标签页persist还未恢复）
            if (import.meta.env.DEV) {
                console.warn('[HTTP请求拦截器] 没有Token，请求可能失败:', config.url)
            }
        }
        
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type']
        }
        
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// 响应拦截器
httpInstance.interceptors.response.use(
    (response) => {
        // 如果响应类型是blob，直接返回（不进行JSON解析）
        if (response.config.responseType === 'blob' || response.data instanceof Blob) {
            return response
        }
        
        const isFirstLoad = response.config._isFirstLoadAfterClose === true
        const isRefresh = response.config._isPageRefresh === true
        
        if (response.status === 200) {
            if (Array.isArray(response.data)) {
                return response.data
            }
            if (response.data?.code === 200) {
                return response.data
            }
            if (response.data?.code !== undefined && response.data?.code !== 200) {
                const businessCode = response.data?.code || 500
                const errorMessage = response.data?.message || '请求失败'
                
                if (response.data?.code == 400) {
                    if (!isFirstLoad || isRefresh) {
                        ElMessage.error(errorMessage)
                    }
                    return
                }
                
                const error = new Error(errorMessage)
                error.response = {
                    status: businessCode,
                    statusText: response.statusText || 'Error',
                    data: response.data,
                    headers: response.headers || {},
                    config: response.config
                }
                error.config = response.config
                error.isAxiosError = true
                error.request = response.request || null
                return Promise.reject(error)
            }
            return response.data
        } else {
            let errorMessage = '网络错误，请稍后重试'
            const { data } = response?.data || {}
            switch (response.status) {
                case 401:
                    // 首次加载且不是刷新操作，静默处理
                    if (isFirstLoad && !isRefresh) {
                        handleSilent401()
                        errorMessage = '' // 清空错误消息，不显示
                    } else {
                        errorMessage = data?.message || '登录已过期，请重新登录'
                    }
                    break
                // 其他状态码处理保持不变...
                default:
                    errorMessage = data?.message || `服务器错误 (${response.status})`
                    break
            }

            const error = new Error(errorMessage)
            error.response = response
            return Promise.reject(error)
        }
    },
    async (error) => {
        const originalRequest = error.config
        
        if (!originalRequest) {
            return Promise.reject(error)
        }
        
        const isFirstLoad = originalRequest._isFirstLoadAfterClose === true
        const isRefresh = originalRequest._isPageRefresh === true
        
        // 检查是否是401错误
        const is401Error = error.response?.status === 401 || 
                          error.response?.data?.code === 401 ||
                          (error.response?.data && !error.response?.data?.code && error.response?.status === 401)
        
        // 如果是 401 错误
        if (is401Error && !originalRequest?._retry) {
            const userStore = useUserStore()
            const refreshToken = userStore.getRefreshToken()
            
            // 如果是首次加载且不是刷新操作，静默处理
            if (isFirstLoad && !isRefresh) {
                console.log('首次加载页面发现token过期，静默退出')
                handleSilent401()
                return Promise.reject(new Error('登录已过期'))
            }
            
            // 清空用户信息
            userStore.userInfo = null
            userStore.clearInfo()
            
            // 设置timer标记
            localStorage.setItem('timer', 'true')
            
            // 判断当前是否是首页
            const currentIsHomePage = isHomePage()
            
            // 如果不是首页，跳转到首页或登录页
            if (!currentIsHomePage) {
                console.log('非首次加载发现token过期，跳转到首页')
                setTimeout(() => {
                    window.location.href = '/home'
                }, 100)
            }
            
            // 如果没有 refresh_token，直接清空信息并拒绝请求
            if (!refreshToken) {
                const errorMessage = error.response?.data?.message || '登录已过期，请重新登录'
                userStore.clearInfo()
                if (!isFirstLoad || isRefresh) {
                    ElMessage.error(errorMessage)
                }
                return Promise.reject(new Error(errorMessage))
            }
            
            // 如果正在刷新，将请求加入队列
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject })
                }).then(token => {
                    originalRequest.headers.Authorization = `Bearer ${token}`
                    return httpInstance(originalRequest)
                }).catch(err => {
                    return Promise.reject(err)
                })
            }
            
            // 标记正在刷新
            originalRequest._retry = true
            isRefreshing = true
            
            try {
                // 尝试刷新 token
                const response = await RefreshTokenAPI(refreshToken)
                if (response.code === 200 && response.data) {
                    const { access_token, refresh_token } = response.data
                    
                    const currentLoginEntryType = userStore.getLoginEntryType()
                    userStore.setTokens(access_token, refresh_token || refreshToken)
                    
                    if (currentLoginEntryType) {
                        userStore.setLoginEntryType(currentLoginEntryType)
                    }
                    
                    originalRequest.headers.Authorization = `Bearer ${access_token}`
                    processQueue(null, access_token)
                    isRefreshing = false
                    
                    return httpInstance(originalRequest)
                } else {
                    throw new Error(response.message || 'Token刷新失败')
                }
            } catch (refreshError) {
                processQueue(refreshError, null)
                isRefreshing = false
                userStore.clearInfo()
                
                const errorMessage = refreshError.response?.data?.message || 
                                    refreshError.message || 
                                    'Token刷新失败，请重新登录'
                if (!isFirstLoad || isRefresh) {
                    ElMessage.error(errorMessage)
                }
                return Promise.reject(refreshError)
            }
        }
        
        // 其他错误处理逻辑保持不变...
        let errorMessage = '网络错误，请稍后重试'
        if (error.response) {
            const { status, data } = error.response
            const message = data?.message || data?.msg || error.message || null
            
            switch (status) {
                case 401:
                    // 首次加载且不是刷新操作，静默处理
                    if (isFirstLoad && !isRefresh) {
                        handleSilent401()
                        errorMessage = ''
                    } else {
                        errorMessage = message || '登录已过期，请重新登录'
                    }
                    break
                // 其他状态码处理...
                default:
                    errorMessage = message || `请求失败 (${status})`
                    break
            }
        }
        
        // 显示错误提示（静默情况下不显示）
        if (errorMessage && !(isFirstLoad && !isRefresh && error.response?.status === 401)) {
            if (error.response?.status === 401) {
                ElMessage.error(errorMessage || '登录已过期，请重新登录')
            } else if (error.response?.status !== 403) {
                ElMessage.error({message: errorMessage || '请求失败，请稍后重试'})
            }
        }

        const errorObj = new Error(errorMessage)
        errorObj.response = error.response
        errorObj.config = error.config
        
        return Promise.reject(errorObj)
    }
)

const http = {
    get(url, params = {}, config = {}) {
        return httpInstance.get(url, { params, ...config })
    },
    post(url, data = {}, config = {}) {
        return httpInstance.post(url, data, config)
    },
    put(url, data = {}, config = {}) {
        return httpInstance.put(url, data, config)
    },
    delete(url, params = {}, config = {}) {
        return httpInstance.delete(url, { params, ...config })
    },
    getInstance() {
        return httpInstance
    }
}

export default http