/**
 * 前端日志工具
 * 统一管理前端日志输出，支持开发/生产环境控制
 */

const isDev = import.meta.env.DEV || import.meta.env.MODE === 'development'

/**
 * 日志级别枚举
 */
export const LogLevel = {
  DEBUG: 'debug',
  INFO: 'info',
  WARN: 'warn',
  ERROR: 'error'
}

/**
 * 日志配置
 */
const config = {
  // 是否启用日志（开发环境默认启用，生产环境可通过环境变量控制）
  enabled: isDev || import.meta.env.VITE_ENABLE_LOG === 'true',
  // 是否显示时间戳
  showTimestamp: true,
  // 是否显示日志级别
  showLevel: true,
  // 日志级别过滤（只显示该级别及以上的日志）
  level: isDev ? LogLevel.DEBUG : LogLevel.ERROR
}

/**
 * 获取时间戳
 */
const getTimestamp = () => {
  return new Date().toLocaleTimeString('zh-CN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3
  })
}

/**
 * 格式化日志前缀
 */
const formatPrefix = (level, tag = '') => {
  const parts = []
  
  if (config.showTimestamp) {
    parts.push(`[${getTimestamp()}]`)
  }
  
  if (config.showLevel) {
    const levelEmoji = {
      [LogLevel.DEBUG]: '🔍',
      [LogLevel.INFO]: 'ℹ️',
      [LogLevel.WARN]: '⚠️',
      [LogLevel.ERROR]: '❌'
    }
    parts.push(`${levelEmoji[level] || ''} [${level.toUpperCase()}]`)
  }
  
  if (tag) {
    parts.push(`[${tag}]`)
  }
  
  return parts.join(' ')
}

/**
 * 检查是否应该输出日志
 */
const shouldLog = (level) => {
  if (!config.enabled) {
    return false
  }
  
  const levels = [LogLevel.DEBUG, LogLevel.INFO, LogLevel.WARN, LogLevel.ERROR]
  const currentLevelIndex = levels.indexOf(level)
  const configLevelIndex = levels.indexOf(config.level)
  
  return currentLevelIndex >= configLevelIndex
}

/**
 * 日志工具类
 */
export const logger = {
  /**
   * 调试日志
   */
  debug: (...args) => {
    if (shouldLog(LogLevel.DEBUG)) {
      const [tag, ...rest] = args.length > 1 && typeof args[0] === 'string' 
        ? args 
        : ['', ...args]
      console.debug(formatPrefix(LogLevel.DEBUG, tag), ...rest)
    }
  },
  
  /**
   * 信息日志
   */
  info: (...args) => {
    if (shouldLog(LogLevel.INFO)) {
      const [tag, ...rest] = args.length > 1 && typeof args[0] === 'string' 
        ? args 
        : ['', ...args]
      // console.info(formatPrefix(LogLevel.INFO, tag), ...rest)
    }
  },
  
  /**
   * 警告日志
   */
  warn: (...args) => {
    if (shouldLog(LogLevel.WARN)) {
      const [tag, ...rest] = args.length > 1 && typeof args[0] === 'string' 
        ? args 
        : ['', ...args]
      console.warn(formatPrefix(LogLevel.WARN, tag), ...rest)
    }
  },
  
  /**
   * 错误日志
   */
  error: (...args) => {
    if (shouldLog(LogLevel.ERROR)) {
      const [tag, ...rest] = args.length > 1 && typeof args[0] === 'string' 
        ? args 
        : ['', ...args]
      console.error(formatPrefix(LogLevel.ERROR, tag), ...rest)
    }
  },
  
  /**
   * 分组日志（用于组织相关日志）
   */
  group: (label, collapsed = false) => {
    if (config.enabled) {
      if (collapsed) {
        console.groupCollapsed(label)
      } else {
        console.group(label)
      }
    }
  },
  
  /**
   * 结束分组
   */
  groupEnd: () => {
    if (config.enabled) {
      console.groupEnd()
    }
  },
  
  /**
   * 表格日志
   */
  table: (data) => {
    if (config.enabled) {
      console.table(data)
    }
  },
  
  /**
   * 设置日志配置
   */
  setConfig: (newConfig) => {
    Object.assign(config, newConfig)
  },
  
  /**
   * 获取日志配置
   */
  getConfig: () => {
    return { ...config }
  }
}

// 开发环境：在控制台显示日志工具使用提示
if (isDev) {
  console.log(
    '%c📝 日志工具已启用',
    'color: #409eff; font-weight: bold; font-size: 14px;'
  )
  console.log('使用方式：')
  console.log('  import { logger } from "@/utils/logger"')
  console.log('  logger.info("标签", "消息内容")')
  console.log('  logger.debug("标签", "调试信息")')
  console.log('  logger.warn("标签", "警告信息")')
  console.log('  logger.error("标签", "错误信息")')
}

export default logger

