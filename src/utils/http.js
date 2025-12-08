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

// 请求拦截器
httpInstance.interceptors.request.use(
    (config) => {
        const userStore = useUserStore()
        const token = userStore.getToken()
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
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
        if (response.status === 200 || response.data?.code === 200) {
            return response.data
        } else {
            let errorMessage = '网络错误，请稍后重试'
            const { data } = response?.data
            switch (response.data?.code) {
                case 400:
                    errorMessage = data?.message || '请求参数错误'
                    break
                case 401:
                    errorMessage = data?.message || '登录已过期，请重新登录'
                     const userStore = useUserStore()
                     userStore.clearInfo()
                    // router.push('/login')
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

            // 显示错误提示
         //   ElMessage.error(errorMessage)
            // 抛出错误，可以在具体的请求中捕获处理
            return Promise.reject(new Error(errorMessage))
        }
    },
    async (error) => {
        const originalRequest = error.config
        
        // 如果是 401 错误，尝试刷新 token
        if (error.response?.status === 401 && !originalRequest._retry) {
            const userStore = useUserStore()
            userStore.clearInfo()
            const refreshToken = userStore.getRefreshToken()
            
            // 如果没有 refresh_token，直接清空信息并拒绝请求
            if (!refreshToken) {
                const errorMessage = error.response?.data?.message || '登录已过期，请重新登录'
                userStore.clearInfo()
              //  ElMessage.error(errorMessage)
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
                console.log('刷新')
                // 尝试刷新 token
                const response = await RefreshTokenAPI(refreshToken)
                console.log('刷',response)
                if (response.code === 200 && response.data) {
                    const { access_token, refresh_token } = response.data
                    
                    // 更新 tokens
                    userStore.setTokens(access_token, refresh_token || refreshToken)
                    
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
                ElMessage.error(errorMessage)
                return Promise.reject(refreshError)
            }
        }
        
        let errorMessage = '网络错误，请稍后重试'
        if (error.response) {
            const { status, data } = error.response
            // 优先使用 data.message，如果没有则使用 data.msg，最后使用默认消息
            const message = data?.message || data?.msg || null
            
            switch (status) {
                case 400:
                    errorMessage = message || '请求参数错误'
                    break
                case 401:
                    errorMessage = message || '登录已过期，请重新登录'
                    
                    userStore.clearInfo()
                    // router.push('/login')
                    break
                case 403:
                    errorMessage = message || '没有权限访问该资源'
                    break
                case 404:
                    errorMessage = message || '请求的资源不存在'
                    break
                case 405:
                    errorMessage = message || '请求方法不被允许'
                    break
                case 408:
                    errorMessage = message || '请求超时，请检查网络连接'
                    break
                case 500:
                    errorMessage = message || '服务器内部错误'
                    break
                case 502:
                    errorMessage = message || '网关错误'
                    break
                case 503:
                    errorMessage = message || '服务不可用'
                    break
                case 504:
                    errorMessage = message || '网关超时'
                    break
                default:
                    errorMessage = message || `服务器错误 (${status})`
                    break
            }
        } else if (error.request) {
            const userStore = useUserStore()
            userStore.clearInfo()
            userStore.getRefreshToken()
            //userStore.clearInfo()
            // 请求已发出但没有收到响应
            if (error.code === 'ECONNABORTED') {
                errorMessage = '请求超时，请稍后重试'
            } else {
                errorMessage = '网络连接失败，请检查网络设置'
            }
        } else {
            const userStore = useUserStore()
            userStore.clearInfo()
            userStore.getRefreshToken()
            // 请求配置错误，优先使用 error.message
            errorMessage = error.message || '请求配置错误'
        }
        const userStore = useUserStore()
        userStore.clearInfo()
        userStore.getRefreshToken()
        // 显示错误提示
        ElMessage.error(errorMessage || '登录过期请重新登录')

        // 创建一个包含完整错误信息的 Error 对象
        // const errorObj = new Error(errorMessage)
        // errorObj.response = error.response
        // errorObj.config = error.config
        
        // // 抛出错误，可以在具体的请求中捕获处理
        // return Promise.reject(errorObj)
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
