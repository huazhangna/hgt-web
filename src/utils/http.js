import axios from 'axios'
import router from '@/router'
import { useUserStore } from '@/stores/user'

// 创建axios实例
const httpInstance = axios.create({
    baseURL: 'http://39.104.58.220:8080/api/v1/',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json;charset=UTF-8'
    }
})

// 请求拦截器
httpInstance.interceptors.request.use(
    (config) => {
       
        const userStore = useUserStore()
         const token =  userStore.getToken()
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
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
        // 2xx范围内的状态码都会触发该函数
        return response.data
    },
    (error) => {
        // 超出2xx范围的状态码都会触发该函数
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    // token过期或无效
                    
                    break
                case 403:
                    // 无权限
                    
                    break
                case 404:
                    // 资源不存在
                    
                    break
                case 500:
                    // 服务器错误
                    
                    break
                default:
                    break
            }
        }
        return Promise.reject(error)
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
    }
}

export default http
