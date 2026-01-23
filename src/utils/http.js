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

// 添加页面加载状态标志
let isFirstLoad = true

// 判断当前页面是否是首页
const isHomePage = () => {
    // 获取当前URL路径
    const currentPath = window.location.pathname
    // 判断是否是首页路径，根据你的路由配置调整
    return currentPath === '/' || 
           currentPath === '/home' || 
           currentPath.includes('/home') ||
           currentPath === '/index' ||
           currentPath === '/index.html'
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
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        } else {
            // 如果没有Token，记录警告（可能是新标签页persist还未恢复）
            if (import.meta.env.DEV) {
                console.warn('[HTTP请求拦截器] 没有Token，请求可能失败:', config.url)
            }
        }
        
        // 如果是初次加载页面，添加标志
        if (isFirstLoad) {
            config._isFirstLoad = true
            isFirstLoad = false // 设置为false，后续请求不再标记
        }
        
        // 如果数据是 FormData，移除手动设置的 Content-Type
        // 让浏览器自动设置正确的 Content-Type（包括 boundary）
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type']
        }
        
        return config
    },
    (error) => {
        // 请求发送失败
        ElMessage.error('网络请求失败，请检查网络连接')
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
        
        // 判断是否是初次加载的请求
        const isFirstLoadRequest = response.config._isFirstLoad === true
        
        // 如果HTTP状态码是200，处理响应数据
        if (response.status === 200) {
            // 如果响应数据是数组（如字典接口直接返回数组），直接返回
            if (Array.isArray(response.data)) {
                return response.data
            }
            // 如果返回的是标准格式 { code: 200, data: [...] }
            if (response.data?.code === 200) {
                return response.data
            }
            // 如果返回的是错误格式 { code: xxx, message: '...' }
            if (response.data?.code !== undefined && response.data?.code !== 200) {
                // HTTP状态码是200，但业务码不是200，应该作为错误抛出
                // 这样会进入错误处理流程，可以统一处理401等错误
                const businessCode = response.data?.code || 500
                const errorMessage = response.data?.message || '请求失败'
                if(response.data?.code==400){
                    // 如果是初次加载且遇到400错误，可以选择不显示消息
                    if (!isFirstLoadRequest) {
                        ElMessage.error(errorMessage)
                    }
                    return
                }
                
                const error = new Error(errorMessage)
                // 创建完整的错误响应对象，确保错误拦截器能正确处理
                // 注意：这里将业务码设置为 status，这样错误拦截器可以根据 status 判断错误类型
                error.response = {
                    status: businessCode,  // 使用业务码作为 status，这样错误拦截器可以根据它判断错误类型
                    statusText: response.statusText || 'Error',
                    data: response.data,  // 包含完整的响应数据 { code, message, timestamp }
                    headers: response.headers || {},
                    config: response.config
                }
                error.config = response.config
                // 确保错误对象能被错误拦截器正确识别
                error.isAxiosError = true
                // 确保错误对象能被正确处理
                error.request = response.request || null
                return Promise.reject(error)
            }
            // 其他情况，直接返回原始数据
            return response.data
        } else {
            // HTTP状态码不是200，直接作为错误处理
            let errorMessage = '网络错误，请稍后重试'
            const { data } = response?.data || {}
            switch (response.status) {
                case 400:
                    errorMessage = data?.message || '请求参数错误'
                    break
                case 401:
                    // 如果是初次加载，特殊处理
                    if (isFirstLoadRequest) {
                        errorMessage = data?.message || '登录已过期，请重新登录'
                        // 初次加载遇到401，可以选择不显示错误消息，或者显示更友好的提示
                        console.log('初次加载页面发现token过期')
                    } else {
                        errorMessage = data?.message || '登录已过期，请重新登录'
                    }
                    break
                case 403:
                    errorMessage = data?.message || '没有权限访问该资源'
                    break
                case 404:
                    errorMessage = data?.message || '请求的资源不存在'
                    break
                case 405:
                    errorMessage = data?.message || '请求方法不被允许'
                    break
                case 408:
                    errorMessage = '请求超时，请检查网络连接'
                    break
                case 500:
                    errorMessage = data?.message || '服务器内部错误'
                    break
                case 502:
                    errorMessage = '网关错误'
                    break
                case 503:
                    errorMessage = '服务不可用'
                    break
                case 504:
                    errorMessage = '网关超时'
                    break
                default:
                    errorMessage = data?.message || `服务器错误 (${status})`
                    break
            }

            // 抛出错误，可以在具体的请求中捕获处理
            return Promise.reject(new Error(errorMessage))
        }
    },
    async (error) => {
        const originalRequest = error.config
        
        // 判断是否是初次加载的请求
        const isFirstLoadRequest = originalRequest?._isFirstLoad === true
        
        // 检查是否是401错误（可能是HTTP状态码401，也可能是业务码401）
        const is401Error = error.response?.status === 401 || 
                          error.response?.data?.code === 401 ||
                          (error.response?.data && !error.response?.data?.code && error.response?.status === 401)
        
        // 如果是 401 错误，尝试刷新 token
        if (is401Error && !originalRequest?._retry) {
            
            const userStore = useUserStore()
            const refreshToken = userStore.getRefreshToken()
            
            // 清空用户信息
            userStore.userInfo = null
            userStore.clearInfo()
            
            // 判断当前是否是首页
            const currentIsHomePage = isHomePage()
            
            // 如果是初次加载且不是首页，才需要跳转到首页
            if (isFirstLoadRequest && !currentIsHomePage) {
                console.log('初次打开页面发现token过期，当前不是首页，跳转到首页')
                setTimeout(() => {
                    window.location.href = '/home'
                    sessionStorage.setItem('timer', true)
                }, 100)
            } else if (!isFirstLoadRequest) {
                // 非初次加载的正常流程，需要跳转
                setTimeout(() => {
                    window.location.href = '/home'
                    sessionStorage.setItem('timer', true)
                }, 100)
            } else {
                // 初次加载且已经是首页，不需要跳转
                console.log('初次打开页面发现token过期，当前已经是首页，不跳转')
            }
            
            // 如果没有 refresh_token，直接清空信息并拒绝请求
            if (!refreshToken) {
                const errorMessage = error.response?.data?.message || '登录已过期，请重新登录'
                userStore.clearInfo()
                // 如果是初次加载，可以选择不显示错误消息
                if (!isFirstLoadRequest) {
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
                    
                    // 保留当前的loginEntryType（如果存在）
                    const currentLoginEntryType = userStore.getLoginEntryType()
                    
                    // 更新 tokens
                    userStore.setTokens(access_token, refresh_token || refreshToken)
                    
                    // 如果之前有loginEntryType，保留它（作为fallback）
                    if (currentLoginEntryType) {
                        userStore.setLoginEntryType(currentLoginEntryType)
                    }
                    
                    // 更新原请求的 token
                    originalRequest.headers.Authorization = `Bearer ${access_token}`
                    
                    // 处理队列中的请求
                    processQueue(null, access_token)
                    isRefreshing = false
                    
                    // 重试原请求
                    return httpInstance(originalRequest)
                } else {
                    throw new Error(response.message || 'Token刷新失败')
                }
            } catch (refreshError) {
                // 刷新失败，清空用户信息
                processQueue(refreshError, null)
                isRefreshing = false
                userStore.clearInfo()
                
                const errorMessage = refreshError.response?.data?.message || 
                                    refreshError.message || 
                                    'Token刷新失败，请重新登录'
                // 如果是初次加载，可以选择不显示错误消息
                if (!isFirstLoadRequest) {
                    ElMessage.error(errorMessage)
                }
                return Promise.reject(refreshError)
            }
        }
        
        let errorMessage = '网络错误，请稍后重试'
        if (error.response) {
            const { status, data } = error.response
            // 优先使用 data.message，如果没有则使用 data.msg，最后使用默认消息
            const message = data?.message || data?.msg || error.message || null
            
            switch (status) {
                case 400:
                    errorMessage = message || '请求参数错误'
                    break
                case 401:
                    // 初次加载的特殊处理
                    if (isFirstLoadRequest) {
                        errorMessage = '登录已过期，请重新登录'
                    } else {
                        errorMessage = message || '登录已过期，请重新登录'
                    }
                    // 401错误已经在上面统一处理了（尝试刷新token，失败后清空）
                    // 这里不需要再次清空，避免重复处理
                    break
                case 403:
                    errorMessage = '没有权限访问该资源'
                    break
                case 404:
                    errorMessage ='请求的资源不存在'
                    break
                case 405:
                    errorMessage = '请求方法不被允许'
                    break
                case 408:
                    errorMessage = '请求超时，请检查网络连接'
                    break
                case 500:
                    errorMessage = '服务器内部错误，请稍后重试'
                    break
                case 502:
                    errorMessage = '网关错误，请稍后重试'
                    break
                case 503:
                    errorMessage = '服务不可用，请稍后重试'
                    break
                case 504:
                    errorMessage = '网关超时，请稍后重试'
                    break
                default:
                    break
            }
        } else if (error.request) {
            // 请求已发出但没有收到响应（网络错误）
            // 网络错误不应该清空用户信息，用户可能只是网络暂时断开
            if (error.code === 'ECONNABORTED') {
                errorMessage = '请求超时，请稍后重试'
            } else {
                errorMessage = '网络连接失败，请检查网络设置'
            }
        } else {
            // 请求配置错误，优先使用 error.message
            // 配置错误不应该清空用户信息
            errorMessage = error.message || '请求配置错误'
        }
        
        // 只有在401（未授权/登录过期）时才清空用户信息
        const userStore = useUserStore()
        const is401Error2 = error.response?.status === 401 || error.response?.data?.code === 401
        
        if (is401Error2) {
            // 401错误已经在上面处理过了（尝试刷新token），这里不需要再次清空
            // 但如果走到这里说明token刷新失败或没有refresh_token，需要清空
            // 检查是否已经尝试过刷新（通过_retry标志）
            if (!originalRequest?._retry) {
                userStore.clearInfo()
                localStorage.setItem('timer', true)
                return
            }
        }
        
        // 显示错误提示
        // 如果是初次加载，可以静默处理或不显示错误消息
        if (!isFirstLoadRequest) {
            if (error.response?.status === 401) {
                ElMessage.error(errorMessage || '登录已过期，请重新登录')
            } else if (error.response?.status !== 403) {
                // 403错误不显示，其他错误显示
                ElMessage.error({message: errorMessage || '请求失败，请稍后重试'})
            }
        }

        // 创建一个包含完整错误信息的 Error 对象
        const errorObj = new Error(errorMessage)
        errorObj.response = error.response
        errorObj.config = error.config
        
        // 抛出错误，可以在具体的请求中捕获处理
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