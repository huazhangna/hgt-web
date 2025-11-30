/**
 * 环境变量配置
 * 
 * 开发环境：
 *   - 使用 .env.development 或 .env.local 中的配置
 *   - API 和 WebSocket 通过 Vite 代理（vite.config.js）
 *   - 需要配置 VITE_API_TARGET 指定后端地址（本地或远程）
 * 
 * 生产/测试环境：
 *   - 前后端部署在同一台服务器上
 *   - 使用相对路径，无需配置 IP
 *   - 直接使用当前域名访问后端
 * 
 * 环境变量（仅开发环境使用）：
 *   - VITE_API_TARGET: 开发环境后端地址（默认: http://127.0.0.1:8080）
 */
// 判断是否为开发环境
const isDevelopment = import.meta.env.DEV || import.meta.env.MODE === 'development';

/**
 * WebSocket 配置
 * 
 * 开发环境：通过 Vite 代理，使用相对路径（/ws/chat）
 * 生产/测试环境：前后端同机，使用相对路径（/ws/chat）
 */
export const wsConfig = {
  baseUrl: '', // 所有环境都使用相对路径
  path: '/ws/chat',
  fullUrl: '/ws/chat', // 所有环境都使用相对路径
  reconnectInterval: 3000,
  heartbeatInterval: 30000
};

/**
 * API 配置
 * 
 * 开发环境：通过 Vite 代理，使用相对路径（/api）
 * 生产/测试环境：前后端同机，使用相对路径（/api）
 */
export const apiConfig = {
  baseUrl: '', // 所有环境都使用相对路径
  timeout: 10000
};

// 配置管理工具
export const configManager = {
  // 打印配置信息
  printConfig: () => {
    console.log('=== 配置信息 ===');
    console.log('环境模式:', import.meta.env.MODE);
    console.log('是否开发环境:', isDevelopment);
    if (isDevelopment) {
      console.log('开发环境后端地址:', process.env.VITE_API_TARGET || 'http://127.0.0.1:8080');
    } else {
      console.log('生产/测试环境: 使用相对路径（前后端同机）');
    }
    console.log('API基础URL:', apiConfig.baseUrl || '(相对路径)');
    console.log('WebSocket完整URL:', wsConfig.fullUrl);
    console.log('重连间隔:', wsConfig.reconnectInterval);
    console.log('心跳间隔:', wsConfig.heartbeatInterval);
    console.log('==================');
  }
};