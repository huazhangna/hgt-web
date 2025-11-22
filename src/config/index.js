// 简化的IP配置
const SERVER_IP = '39.104.58.220';
// const SERVER_IP = '127.0.0.1';
const SERVER_PORT = '8080';

// 判断是否为开发环境
const isDevelopment = import.meta.env.DEV || import.meta.env.MODE === 'development';

// WebSocket配置 - 开发环境使用相对路径（通过Vite代理），生产环境使用完整URL
export const wsConfig = {
  baseUrl: isDevelopment ? '' : `http://${SERVER_IP}`, // 开发环境使用相对路径
  path: '/ws/chat',
  // 开发环境使用相对路径（通过Vite代理），生产环境使用完整URL
  fullUrl: isDevelopment ? '/ws/chat' : `http://${SERVER_IP}/ws/chat`,
  reconnectInterval: 3000,
  heartbeatInterval: 30000
};

// API配置
export const apiConfig = {
  baseUrl: `http://${SERVER_IP}:${SERVER_PORT}`,
  timeout: 10000
};

// 配置管理工具
export const configManager = {
  // 打印配置信息
  printConfig: () => {
    console.log('=== 简化配置信息 ===');
    console.log('服务器IP:', SERVER_IP);
    console.log('服务器端口:', SERVER_PORT);
    console.log('API基础URL:', apiConfig.baseUrl);
    console.log('WebSocket完整URL:', wsConfig.fullUrl);
    console.log('重连间隔:', wsConfig.reconnectInterval);
    console.log('心跳间隔:', wsConfig.heartbeatInterval);
    console.log('==================');
  }
};