/**
 * Token工具类
 * 用于解析JWT token、检查过期时间、自动刷新等
 */

/**
 * 解析JWT token（不验证签名，仅用于读取信息）
 * @param {string} token - JWT token
 * @returns {object|null} 解析后的payload，失败返回null
 */
export function parseJWT(token) {
  if (!token) return null
  
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    
    const payload = parts[1]
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(decoded)
  } catch (error) {
    console.warn('Token解析失败:', error)
    return null
  }
}

/**
 * 检查token是否过期
 * @param {string} token - JWT token
 * @returns {boolean} true表示已过期或即将过期，false表示有效
 */
export function isTokenExpired(token, bufferSeconds = 300) {
  if (!token) return true
  
  const payload = parseJWT(token)
  if (!payload || !payload.exp) return true
  
  const expirationTime = payload.exp * 1000 // 转换为毫秒
  const currentTime = Date.now()
  const bufferTime = bufferSeconds * 1000 // 缓冲时间（默认5分钟）
  
  // 如果token在bufferSeconds秒内过期，也认为已过期
  return (expirationTime - currentTime) < bufferTime
}

/**
 * 获取token过期时间
 * @param {string} token - JWT token
 * @returns {Date|null} 过期时间，失败返回null
 */
export function getTokenExpiration(token) {
  if (!token) return null
  
  const payload = parseJWT(token)
  if (!payload || !payload.exp) return null
  
  return new Date(payload.exp * 1000)
}

/**
 * 获取token剩余有效时间（毫秒）
 * @param {string} token - JWT token
 * @returns {number} 剩余时间（毫秒），已过期返回0
 */
export function getTokenRemainingTime(token) {
  if (!token) return 0
  
  const payload = parseJWT(token)
  if (!payload || !payload.exp) return 0
  
  const expirationTime = payload.exp * 1000
  const currentTime = Date.now()
  const remaining = expirationTime - currentTime
  
  return remaining > 0 ? remaining : 0
}

/**
 * 获取token剩余有效时间（秒）
 * @param {string} token - JWT token
 * @returns {number} 剩余时间（秒），已过期返回0
 */
export function getTokenRemainingSeconds(token) {
  return Math.floor(getTokenRemainingTime(token) / 1000)
}

/**
 * 检查token是否即将过期（在指定秒数内）
 * @param {string} token - JWT token
 * @param {number} thresholdSeconds - 阈值（秒），默认300秒（5分钟）
 * @returns {boolean} true表示即将过期
 */
export function isTokenExpiringSoon(token, thresholdSeconds = 300) {
  const remaining = getTokenRemainingSeconds(token)
  return remaining > 0 && remaining < thresholdSeconds
}

