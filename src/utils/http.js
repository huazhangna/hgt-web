import axios from 'axios'
import router from '@/router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

// 创建axios实例
const httpInstance = axios.create({
    baseURL: '/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json;charset=UTF-8'
    }
})

// 请求拦截器
httpInstance.interceptors.request.use(
    (config) => {
        const userStore = useUserStore()
        const token = userStore.getToken()
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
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
                    // const userStore = useUserStore()
                    // userStore.clearInfo()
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
            ElMessage.error(errorMessage)
            // 抛出错误，可以在具体的请求中捕获处理
            return Promise.reject(new Error(errorMessage))
        }
    },
    (error) => {
        let errorMessage = '网络错误，请稍后重试'
        if (error.response) {
            const { status, data } = error.response
            switch (status) {
                case 400:
                    errorMessage = data?.message || '请求参数错误'
                    break
                case 401:
                    errorMessage = data?.message || '登录已过期，请重新登录'
                    // const userStore = useUserStore()
                    // userStore.clearInfo()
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
        } else if (error.request) {
            // 请求已发出但没有收到响应
            if (error.code === 'ECONNABORTED') {
                errorMessage = '请求超时，请稍后重试'
            } else {
                errorMessage = '网络连接失败，请检查网络设置'
            }
        } else {
            // 请求配置错误
            errorMessage = error.message || '请求配置错误'
        }

        // 显示错误提示
        ElMessage.error(errorMessage)

        // 抛出错误，可以在具体的请求中捕获处理
        return Promise.reject(new Error(errorMessage))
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
