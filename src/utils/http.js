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

// 增强的页面刷新检测
let _isFirstLoad = true
let _isPageRefresh = false
let _isManualRefresh = false

// 监听页面卸载事件，标记是否可能是手动刷新
window.addEventListener('beforeunload', (event) => {
    // 检查是否是通过链接跳转或表单提交导致的卸载
    const activeElement = document.activeElement
    const isLinkClick = activeElement && (activeElement.tagName === 'A' || activeElement.closest('A'))
    const isFormSubmit = activeElement && (activeElement.tagName === 'BUTTON' && activeElement.type === 'submit' || activeElement.closest('FORM'))
    
    // 如果不是链接点击或表单提交，可能是手动刷新或关闭标签页
    if (!isLinkClick && !isFormSubmit) {
        sessionStorage.setItem('pageUnloading', 'true')
    }
})

// 页面加载检测函数
const detectPageLoadType = () => {
    console.log('开始检测页面加载类型...')
    
    // 检查是否是手动刷新
    const isUnloading = sessionStorage.getItem('pageUnloading') === 'true'
    const isRedirect = sessionStorage.getItem('isRedirect') === 'true'
    
    if (isUnloading && !isRedirect) {
        _isManualRefresh = true
        console.log('检测到可能是手动刷新操作')
    } else {
        _isManualRefresh = false
        console.log('检测到可能是非手动刷新操作 (如重定向)')
    }
    
    // 清除标记
    sessionStorage.removeItem('pageUnloading')
    sessionStorage.removeItem('isRedirect')
    
    // 方法1: 使用现代的performance API检测导航类型
    if (window.performance && window.performance.getEntriesByType) {
        const navEntries = window.performance.getEntriesByType('navigation')
        if (navEntries && navEntries.length > 0) {
            const navEntry = navEntries[0]
            console.log('performance.navigation检测结果:', {
                type: navEntry.type,
                redirectCount: navEntry.redirectCount
            })
            
            // 根据导航类型判断
            _isFirstLoad = navEntry.type === 'navigate' && navEntry.redirectCount === 0
            _isPageRefresh = navEntry.type === 'reload'
            
            // 如果是重定向，标记为非手动刷新
            // if (navEntry.redirectCount > 0) {
            //     _isManualRefresh = false
            //     console.log('检测到重定向操作')
            // } else if (navEntry.type === 'reload') {
            //     _isManualRefresh = true
            //     console.log('检测到手动刷新操作')
            //     if(sessionStorage.getItem('isOtherDeviceLogin')){
            //         sessionStorage.removeItem('isOtherDeviceLogin')
            //     }
            //     if(sessionStorage.getItem('timer')){
            //         sessionStorage.removeItem('timer')
            //     }
            // }
        }
    } else if (window.performance && window.performance.navigation) {
        // 兼容旧版浏览器
        const nav = window.performance.navigation
        _isFirstLoad = nav.type === 0
        _isPageRefresh = nav.type === 1
        
        console.log('performance.navigation检测结果:', {
            type: nav.type,
            isFirstLoad: _isFirstLoad,
            isPageRefresh: _isPageRefresh
        })
    }
    
    // 方法2: 使用sessionStorage检测
    const pageLoadDetected = sessionStorage.getItem('pageLoadDetected')
    
    if (!pageLoadDetected) {
        // 第一次进入页面
        _isFirstLoad = true
        _isPageRefresh = false
        _isManualRefresh = false
        sessionStorage.setItem('pageLoadDetected', 'true')
        console.log('sessionStorage检测: 初次加载')
        if(sessionStorage.getItem('isOtherDeviceLogin')){
            sessionStorage.removeItem('isOtherDeviceLogin')
        }
        if(sessionStorage.getItem('timer')){
            sessionStorage.removeItem('timer')
        }
    } else {
        // 不是第一次进入，判断是否是刷新
        const lastLoadTime = sessionStorage.getItem('lastLoadTime')
        const currentTime = new Date().getTime()
        
        if (lastLoadTime) {
            const timeDiff = currentTime - parseInt(lastLoadTime)
            // 如果时间差小于5秒，很可能是刷新操作
            if (timeDiff < 5000) {
                _isPageRefresh = true
            } else {
                _isPageRefresh = false
            }
            _isFirstLoad = false
            
            console.log('sessionStorage检测: 可能是刷新操作', {
                timeDiff: timeDiff + 'ms',
                isPageRefresh: _isPageRefresh,
                isManualRefresh: _isManualRefresh
            })
        } else {
            _isFirstLoad = false
            _isPageRefresh = true
            console.log('sessionStorage检测: 刷新操作 (无上次加载时间)')
        }
        
        // 更新最后加载时间
        sessionStorage.setItem('lastLoadTime', currentTime.toString())
    }
}

// 判断页面是否是初次加载
const isFirstLoad = () => {
    return _isFirstLoad
}

// 判断页面是否是刷新操作
const isPageRefresh = () => {
    return _isPageRefresh
}

// 判断是否是手动刷新操作
const isManualRefresh = () => {
    return _isManualRefresh
}

// 初始化页面加载时间记录
const initPageLoadTime = () => {
    // 只有在初次加载时记录时间
    if (isFirstLoad()) {
        const currentTime = new Date().getTime()
        localStorage.setItem('pageFirstLoadTime', currentTime.toString())
        console.log('初次加载，记录时间:', new Date(currentTime).toLocaleString())
        return currentTime
    }
    return null
}

// 检查是否需要因长时间未关闭而跳转
const checkLongTimeNoCloseAndRefresh = () => {
    console.log('开始检查长时间未关闭...')
    
    // 只有在刷新操作时才检查
    if(!sessionStorage.getItem('pageRefresh')){
        if (!isPageRefresh()) {
            console.log('不是刷新操作，跳过检查')
            sessionStorage.setItem('pageRefresh', true)
            return false
        }        
    }

    
    // 获取首次加载时间
    const firstLoadTimeStr = localStorage.getItem('pageFirstLoadTime')

    
    // 如果没有首次加载时间，说明是新标签页，初始化时间
    if (!firstLoadTimeStr) {
        const currentTime = new Date().getTime()
        localStorage.setItem('pageFirstLoadTime', currentTime.toString())
        console.log('新标签页，初始化时间:', new Date(currentTime).toLocaleString())
        return false
    }
    
    const firstLoadTime = parseInt(firstLoadTimeStr)
    const currentTime = new Date().getTime()
    const timeDiff = currentTime - firstLoadTime
    
    console.log('时间检查详情:', {
        firstLoadTime: new Date(firstLoadTime).toLocaleString(),
        currentTime: new Date(currentTime).toLocaleString(),
        timeDiff: timeDiff + 'ms',
        timeDiffMinutes: Math.floor(timeDiff / 60000) + '分' + Math.floor((timeDiff % 60000) / 1000) + '秒'
    })
    
    // 检查是否超过2分钟
    const EXPIRY_TIME =  4 * 60 * 60 * 1000 // 2分钟
    
    if (timeDiff > EXPIRY_TIME) {
        console.log('页面打开超过2分钟，刷新时跳转到首页')
        console.log('触发条件：timeDiff=' + timeDiff + 'ms > ' + EXPIRY_TIME + 'ms')
        
        // 清除时间记录，避免重复触发
        localStorage.removeItem('pageFirstLoadTime')
        sessionStorage.setItem('timer', 'true')
        
        // 跳转到首页
        setTimeout(() => {
            window.location.replace('/')
        }, 100)
        
        return true
    } else {
        console.log('页面打开未超过2分钟，不跳转')
        return false
    }
}

// 执行初始化检测
detectPageLoadType()
// 页面加载时检查长时间未关闭
checkLongTimeNoCloseAndRefresh()



// 判断当前页面是否是首页
const isHomePage = () => {
    const currentPath = window.location.pathname
    const homePaths = ['/', '/home', '/index', '/index.html', '/login']
    return homePaths.some(path => currentPath === path)
    // const result = homePaths.some(path => {
    //     return currentPath === path || 
    //            (path === '/home' && currentPath.startsWith('/home')) ||
    //            (path === '/login' && currentPath.startsWith('/login'))
    // })
    console.log('首页检查:', { 
        currentPath: currentPath, 
        result: result
    })
    return result
}

// 初始化页面加载时间
initPageLoadTime()

// 请求拦截器
httpInstance.interceptors.request.use(
    (config) => {
        const userStore = useUserStore()
        const token = userStore.getToken()
        
        // 检查是否需要因长时间未关闭而跳转
        const shouldRedirect = checkLongTimeNoCloseAndRefresh()
        console.log('请求拦截器 - 是否需要跳转:', shouldRedirect, {
            url: config.url,
            isHomePage: isHomePage()
        })
        
        if (shouldRedirect && !isHomePage()) {
            console.log('请求前检查：需要跳转到首页（长时间未关闭后刷新）')
            
            // 设置一个标记，防止重复跳转
            if (!sessionStorage.getItem('longTimeRedirectDone')) {
                sessionStorage.setItem('longTimeRedirectDone', 'true')
                
                // 延迟跳转，确保日志能打印出来
                setTimeout(() => {
                    console.log('执行跳转到首页')
                    window.location.replace('/')
                }, 100)
                
                // 返回一个被拒绝的promise，阻止原始请求
                return Promise.reject(new Error('长时间未操作，需要重新登录'))
            }
        }
        
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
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
        // 处理blob响应
        if (response.config.responseType === 'blob' || response.data instanceof Blob) {
            return response
        }
        
        // 在响应中也检查一次，确保不会错过
        const shouldRedirect = checkLongTimeNoCloseAndRefresh()
        console.log('响应拦截器 - 是否需要跳转:', shouldRedirect)
        
        if (shouldRedirect && !isHomePage()) {
            console.log('响应拦截器：需要跳转到首页')
            
            if (!sessionStorage.getItem('longTimeRedirectDone')) {
                sessionStorage.setItem('longTimeRedirectDone', 'true')
                
                setTimeout(() => {
                    window.location.replace('/')
                }, 100)
            }
        }
        
        // 原有的响应处理逻辑
        if (response.status === 200) {
            if (Array.isArray(response.data)) {
                return response.data
            }
            if (response.data?.code === 200) {
                return response.data
            }
            if (response.data?.code !== undefined && response.data?.code !== 200) {
                const businessCode = response.data?.code || 500
               // const errorMessage = response.data?.message || '请求失败'
                let errorMessage = '请求失败';
                
                // if (response.data?.code == 400) {
                //     ElMessage.error(errorMessage)
                //     return
                // }
                    switch (businessCode) {
                        case 400:
                            errorMessage = '请求参数错误';
                            break;
                        case 401:
                            errorMessage = response.data?.message || '登录已过期，请重新登录';
                            break;
                        case 403:
                            errorMessage = '没有权限访问该资源';
                            break;
                        case 404:
                            errorMessage = '请求的资源不存在';
                            break;
                        case 500:
                            errorMessage = '服务器内部错误';
                            break;
                        default:
                            errorMessage = '请求失败';
                            break;
                    }
                
                const error = new Error(errorMessage)
                // error.response = {
                //     status: businessCode,
                //     statusText: response.statusText || 'Error',
                //     data: response.data,
                //     headers: response.headers || {},
                //     config: response.config
                // }
               
                // error.config = response.config
                // error.isAxiosError = true
                // error.request = response.request || null
                return Promise.reject(error)
            }
            return response.data
        } else {
            let errorMessage = '网络错误，请稍后重试'
            const { data } = response?.data || {}
            
            switch (response.status) {
                case 401:
                    // 检查是否是初次加载
                    if (isFirstLoad()) {
                        // 初次加载token过期，静默处理
                        const userStore = useUserStore()
                        userStore.clearInfo()
                        console.log('初次加载发现token过期，静默处理')
                        
                        // 设置静默退出标记
                        sessionStorage.setItem('silentLogout', 'true')
                        
                        // 关键修改：不使用setTimeout，直接执行
                        // 不刷新页面，只清除用户信息
                        
                        // 如果不是首页，跳转到首页
                        if (!isHomePage()) {
                            console.log('非首页，跳转到首页')
                            // 使用replace方法，不会在浏览器历史记录中留下当前页面
                            window.location.replace('/')
                        } else {
                            console.log('已在首页，只清除用户信息，不刷新')
                            // 已在首页，只清除用户信息，不执行任何跳转或刷新
                        }
                        
                        const silentError = new Error('登录已过期')
                        silentError.silent = true
                        return Promise.reject(silentError)
                    } else {
                        errorMessage = '登录已过期，请重新登录'
                        
                        // 非初次加载的401，直接跳转到首页
                        const userStore = useUserStore()
                        userStore.clearInfo()
                        
                        if (!isHomePage()) {
                            window.location.replace('/')
                        }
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
                    errorMessage = data?.message || '服务器错误 (' + response.status + ')'
                    break
            }

            // 显示错误消息（401除外，因为已经处理了跳转）
            if (response.status !== 401) {
                ElMessage.error(errorMessage)
            }
            
            const error = new Error(errorMessage)
            error.response = response
            return Promise.reject(error)
        }
    },
    async (error) => {
        const originalRequest = error.config
        
        // 如果没有原始请求配置，直接拒绝
        if (!originalRequest) {
            return Promise.reject(error)
        }
        
        // 检查是否是401错误
        const is401Error = error.response?.status === 401 || 
                          error.response?.data?.code === 401 ||
                          (error.response?.data && !error.response?.data?.code && error.response?.status === 401)
        
        if (is401Error && !originalRequest?._retry) {
            const userStore = useUserStore()
            const refreshToken = userStore.getRefreshToken()
           // console.log('refreshToken',refreshToken, isFirstLoad())
  
            // 检查是否是初次加载
            if (isFirstLoad()) {
                // 初次加载token过期，静默处理
                userStore.clearInfo()
                console.log('初次加载发现token过期，静默处理')
                
                // 设置静默退出标记
                sessionStorage.setItem('silentLogout', 'true')
                
                // 不刷新页面，只清除用户信息
                
                // 如果不是首页，跳转到首页
                if (!isHomePage()) {
                    console.log('非首页，跳转到首页')
                    // 使用replace方法，不会在浏览器历史记录中留下当前页面
                    window.location.replace('/')
                } else {
                    console.log('已在首页，只清除用户信息，不刷新')
                    // 已在首页，只清除用户信息，不执行任何跳转或刷新
                }
                
                const silentError = new Error('登录已过期')
                silentError.silent = true
                window.location.replace('/')
                return Promise.reject(silentError)
            }
            
            // 非初次加载，继续处理
               // 获取后端返回的详细错误信息
            const errorMessage = error.response?.data?.message || '登录已过期';
            const errorCode = error.response?.data?.code;
            
            // 区分401原因
            let isOtherDeviceLogin = false;
            let displayMessage = '登录已过期，请重新登录';
            
            // 根据错误信息判断是否为其他设备登录
            if (errorMessage.includes('其他设备') || errorMessage.includes('被撤销') || 
                errorMessage.includes('重复登录') || errorCode === 40102) {
                userStore.clearInfo()
                isOtherDeviceLogin = true;
                displayMessage = '您已在其他设备登录，当前会话已失效';
               window.location.replace('/')
                sessionStorage.setItem('isOtherDeviceLogin', 'true')
            }
            console.log('isOtherDeviceLogin', isOtherDeviceLogin, displayMessage)
            // 如果有refreshToken，尝试刷新
            if (refreshToken && !isFirstLoad()) {
                originalRequest._retry = true
                
                // 防止并发刷新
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
                
                isRefreshing = true
                
                try {
                    const response = await RefreshTokenAPI(refreshToken)
                    if (response.code === 200 && response.data) {
                        const { access_token, refresh_token } = response.data
                        
                        // 更新token
                        userStore.setTokens(access_token, refresh_token || refreshToken)
                        
                        // 更新请求头
                        originalRequest.headers.Authorization = `Bearer ${access_token}`
                        
                        // 处理队列中的请求
                        processQueue(null, access_token)
                        isRefreshing = false
                        
                        return httpInstance(originalRequest)
                    } else {
                        throw new Error('Token刷新失败')
                    }
                } catch (refreshError) {
                    processQueue(refreshError, null)
                    isRefreshing = false
                    userStore.clearInfo()
                    
                    // 跳转到首页
                    if (!isHomePage()) {
                        setTimeout(() => {
                            window.location.replace('/')
                        }, 100)
                    }
                    
                    return Promise.reject(refreshError)
                }
            } else {
                // 没有refreshToken或初次加载，清除用户信息并跳转
                userStore.clearInfo()
                
                if (!isHomePage()) {
                    setTimeout(() => {
                        window.location.replace('/')
                    }, 100)
                }
                
                return Promise.reject(error)
            }
        }
        
        // 其他错误处理
        let errorMessage = '网络错误，请稍后重试'
        if (error.response) {
            const { status, data } = error.response
            
            switch (status) {
                case 401:
                    errorMessage = '登录已过期，请重新登录'
                    break
                case 403:
                    errorMessage = '没有权限访问该资源'
                    break
                case 404:
                    errorMessage = '请求的资源不存在'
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
                    errorMessage = data?.message || error.message || '请求失败'
                    break
            }
        }
        
        // 显示错误提示（401错误已经在上面的拦截器中处理了跳转）
        if (error.response?.status !== 401) {
            ElMessage.error(errorMessage)
        }
        
        return Promise.reject(error)
    }
)

// 工具函数：重置页面加载时间（可用于用户登录后重置计时）
export const resetPageLoadTime = () => {
    const currentTime = new Date().getTime()
    localStorage.setItem('pageFirstLoadTime', currentTime.toString())
    console.log('重置页面加载时间:', new Date(currentTime).toLocaleString())
}

// 工具函数：清理所有存储标记
export const clearStorageMarks = () => {
    localStorage.removeItem('pageFirstLoadTime')
    sessionStorage.removeItem('pageLoadDetected')
    sessionStorage.removeItem('lastLoadTime')
    sessionStorage.removeItem('longTimeRedirectDone')
    sessionStorage.removeItem('timer')
    sessionStorage.removeItem('isOtherDeviceLogin')
}

// 导出调试函数
export const debugPageStatus = () => {
    const firstLoadTimeStr = localStorage.getItem('pageFirstLoadTime')
    const firstLoadTime = firstLoadTimeStr ? parseInt(firstLoadTimeStr) : null
    
    return {
        isFirstLoad: isFirstLoad(),
        isPageRefresh: isPageRefresh(),
        firstLoadTime: firstLoadTime ? new Date(firstLoadTime).toLocaleString() : null,
        currentTime: new Date().toLocaleString(),
        timeDiff: firstLoadTime ? new Date().getTime() - firstLoadTime : null,
        timeDiffMinutes: firstLoadTime ? Math.floor((new Date().getTime() - firstLoadTime) / 60000) : null,
        shouldRedirect: checkLongTimeNoCloseAndRefresh(),
        isHomePage: isHomePage(),
        pageLoadDetected: sessionStorage.getItem('pageLoadDetected'),
        lastLoadTime: sessionStorage.getItem('lastLoadTime')
    }
}

// 手动测试函数
export const testLongTimeRefresh = () => {
    // 模拟10分钟前的时间
    const tenMinutesAgo = new Date().getTime() - 10 * 60 * 1000
    localStorage.setItem('pageFirstLoadTime', tenMinutesAgo.toString())
    
    // 标记为刷新操作
    sessionStorage.setItem('pageLoadDetected', 'true')
    sessionStorage.setItem('lastLoadTime', new Date().getTime().toString())
    
    console.log('测试设置完成，请刷新页面查看效果')
    console.log('设置的时间:', new Date(tenMinutesAgo).toLocaleString())
    
    // 刷新页面
    location.reload()
}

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