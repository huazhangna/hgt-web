// composables/useFirstLoad.js - 完整修复版
import { ref, onMounted } from 'vue'

export function useFirstLoad() {
  console.log('🚀 useFirstLoad 开始')
  
  const isFirstLoad = ref(false)
  const loadType = ref('unknown')
  const isLoading = ref(true)

  const getNavigationType = () => {
    console.log('🔍 检测加载类型...')
    
    try {
      const navigationEntries = performance.getEntriesByType('navigation')
      console.log('Navigation entries:', navigationEntries)
      
      if (navigationEntries.length > 0) {
        const entry = navigationEntries[0]
        console.log('Navigation entry type:', entry.type)
        
        const validTypes = ['navigate', 'reload', 'back_forward', 'prerender']
        if (validTypes.includes(entry.type)) {
          return entry.type
        }
      }
    } catch (error) {
      console.warn('Performance API error:', error)
    }

    // 降级方案：检测每次新打开
    const sessionStarted = sessionStorage.getItem('sessionStarted')
    const pageClosed = sessionStorage.getItem('pageClosed')
    
    if (!sessionStarted) {
      console.log('🔍 新会话检测：sessionStarted 不存在')
      return 'navigate'
    }
    
    if (pageClosed === 'true') {
      console.log('🔍 新会话检测：pageClosed 为 true')
      return 'navigate'
    }
    
    return 'reload'
  }

  const checkIsFirstLoad = (type) => {
    console.log('🔍 检查是否首次加载，类型:', type)
    
    if (type !== 'navigate') {
      console.log('❌ 不是 navigate 类型')
      return false
    }
    
    const sessionStarted = sessionStorage.getItem('sessionStarted')
    console.log('sessionStarted:', sessionStarted)
    
    // 关键：如果 sessionStarted 不存在，就是新会话
    if (!sessionStarted) {
      console.log('✅ 新会话，是首次加载')
      return true
    }
    
    console.log('❌ 已有会话，不是首次加载')
    return false
  }

  const executeFirstLoadLogic = () => {
    console.log('🎉🎉🎉 检测到网站每次新打开！')
    
    const timestamp = Date.now()
    
    // 关键：设置会话标记
    sessionStorage.setItem('sessionStarted', 'true')
    sessionStorage.setItem('sessionStartTime', timestamp.toString())
    
    // 保存首次加载信息
    const firstLoadInfo = {
      timestamp,
      url: window.location.href,
      path: window.location.pathname,
      referrer: document.referrer
    }
    
    localStorage.setItem('firstLoadInfo', JSON.stringify(firstLoadInfo))
    
    // 触发事件
    window.dispatchEvent(new CustomEvent('app:firstLoad', {
      detail: firstLoadInfo
    }))
  }

  const setupCloseListener = () => {
    // 监听页面关闭
    window.addEventListener('beforeunload', () => {
      console.log('📝 页面关闭，设置 pageClosed 标记')
      sessionStorage.setItem('pageClosed', 'true')
    })
  }

  const init = () => {
    console.log('🔄 初始化检测...')
    
    const type = getNavigationType()
    loadType.value = type
    
    const firstLoad = checkIsFirstLoad(type)
    isFirstLoad.value = firstLoad
    
    if (firstLoad) {
      executeFirstLoadLogic()
    }
    
    isLoading.value = false
    
    console.log('✅ 检测完成:', {
      isFirstLoad: isFirstLoad.value,
      loadType: loadType.value
    })
  }

  onMounted(() => {
    console.log('🏠 useFirstLoad onMounted')
    
    // 设置页面关闭监听
    setupCloseListener()
    
    // 延迟执行检测
    setTimeout(init, 100)
  })

  console.log('🏁 useFirstLoad 返回')
  
  return {
    isFirstLoad,
    loadType,
    isLoading,
    resetFirstLoad: () => {
      console.log('🔄 重置首次加载状态')
      sessionStorage.removeItem('sessionStarted')
      sessionStorage.removeItem('pageClosed')
      isFirstLoad.value = false
    }
  }
}

export default useFirstLoad