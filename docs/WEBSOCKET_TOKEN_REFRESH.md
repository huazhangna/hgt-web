# WebSocket Token自动刷新机制

## 概述

前端WebSocket客户端已实现JWT token自动刷新机制，确保在token过期前自动刷新，避免连接中断。

## 功能特性

### 1. Token过期检测
- 自动解析JWT token，读取过期时间
- 在token过期前5分钟自动刷新
- 连接前检查token有效性

### 2. 自动刷新机制
- 检测到token过期时，自动调用刷新接口
- 刷新成功后自动重连WebSocket
- 防止并发刷新（使用标志位控制）

### 3. 错误处理优化
- 区分token过期错误和其他错误
- Token过期时自动刷新并重连
- 刷新失败时提示用户重新登录

### 4. 定时监控
- 连接成功后启动token过期监控
- 每5分钟检查一次token状态
- 在token过期前5分钟自动刷新

## 实现细节

### Token工具类 (`utils/token.js`)

提供以下功能：
- `parseJWT(token)` - 解析JWT token
- `isTokenExpired(token, bufferSeconds)` - 检查token是否过期
- `isTokenExpiringSoon(token, thresholdSeconds)` - 检查token是否即将过期
- `getTokenRemainingSeconds(token)` - 获取token剩余有效时间（秒）
- `getTokenExpiration(token)` - 获取token过期时间

### WebSocket客户端优化 (`utils/stompClient.js`)

#### 新增方法

1. **`refreshTokenAndReconnect()`**
   - 刷新token并重新连接WebSocket
   - 防止并发刷新
   - 刷新失败时提示用户

2. **`checkAndRefreshTokenIfNeeded()`**
   - 检查token状态
   - 需要时自动刷新

3. **`startTokenExpirationMonitor()`**
   - 启动token过期监控
   - 在过期前自动刷新
   - 定期检查token状态

4. **`stopTokenExpirationMonitor()`**
   - 停止token过期监控
   - 清理定时器

#### 改进的方法

1. **`connect(userId, token)`**
   - 连接前检查token是否过期
   - 过期时先刷新再连接

2. **`handleConnect()`**
   - 连接成功后启动token监控

3. **`disconnect()`**
   - 断开时停止token监控

4. **`attemptReconnect()`**
   - 重连前检查token状态
   - 过期时先刷新再重连

5. **`forceReconnect()`**
   - 强制重连前检查token状态

#### 错误处理改进

- **STOMP错误**：检测token相关错误，自动刷新
- **WebSocket错误**：检测401认证错误，自动刷新
- **连接关闭**：区分正常关闭和异常关闭

## 使用示例

### 基本使用

```javascript
import stompClient from '@/utils/stompClient'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const userId = userStore.userInfo?.id
const token = userStore.getToken()

// 连接WebSocket（会自动检查token并刷新）
stompClient.connect(userId, token)
```

### 监听连接事件

```javascript
// 连接成功回调
stompClient.setOnConnectCallback(() => {
  console.log('WebSocket连接成功')
})

// 连接失败回调
stompClient.setOnErrorCallback((error) => {
  console.error('WebSocket连接失败', error)
})

// 重连失败回调
stompClient.setOnReconnectFailedCallback(() => {
  console.warn('WebSocket重连失败，请检查网络或重新登录')
})
```

### 手动刷新token并重连

```javascript
// 如果需要手动刷新token
await stompClient.refreshTokenAndReconnect()
```

## 配置参数

### Token过期缓冲时间

默认在token过期前5分钟（300秒）自动刷新，可通过以下方式调整：

```javascript
// 在stompClient实例中修改
stompClient.tokenExpirationBuffer = 600 // 改为10分钟
```

### 监控检查间隔

默认每5分钟检查一次token状态，可通过以下方式调整：

```javascript
// 在startTokenExpirationMonitor方法中修改检查间隔
this.tokenRefreshInterval = setInterval(() => {
  // ...
}, 10 * 60 * 1000) // 改为10分钟检查一次
```

## 工作流程

```
1. 用户连接WebSocket
   ↓
2. 检查token是否过期
   ├─ 已过期 → 刷新token → 重新连接
   └─ 未过期 → 直接连接
   ↓
3. 连接成功
   ↓
4. 启动token过期监控
   ├─ 设置定时器（在过期前5分钟刷新）
   └─ 设置定期检查（每5分钟检查一次）
   ↓
5. 检测到token即将过期
   ↓
6. 自动刷新token
   ↓
7. 刷新成功后重新连接WebSocket
   ↓
8. 继续监控新token
```

## 错误处理

### Token过期错误

当检测到token过期时：
1. 自动调用刷新接口
2. 刷新成功后更新token并重连
3. 刷新失败时提示用户重新登录

### 网络错误

当网络错误导致连接失败时：
1. 尝试重连（最多5次）
2. 重连前检查token状态
3. Token过期时先刷新再重连

### 认证错误

当收到401认证错误时：
1. 自动刷新token
2. 刷新成功后重连
3. 刷新失败时提示用户

## 注意事项

1. **刷新token需要refresh_token**：确保用户store中有refresh_token
2. **防止并发刷新**：使用`isRefreshingToken`标志防止并发刷新
3. **清理定时器**：断开连接时记得清理定时器，避免内存泄漏
4. **错误提示**：刷新失败时会提示用户重新登录

## 与后端配合

后端已优化错误日志级别：
- Token过期错误：WARN级别（用户行为问题）
- Token格式错误：WARN级别
- 系统错误：ERROR级别

前端自动刷新机制与后端配合，确保：
- Token过期时自动刷新，用户无感知
- 减少ERROR级别日志，提高日志质量
- 提升用户体验，避免频繁重新登录

## 测试建议

1. **测试token过期场景**：
   - 等待token过期，观察是否自动刷新
   - 手动修改token过期时间，测试自动刷新

2. **测试网络错误场景**：
   - 断开网络，观察重连机制
   - 恢复网络后观察是否自动重连

3. **测试并发刷新**：
   - 快速多次触发连接，观察是否只刷新一次

4. **测试刷新失败场景**：
   - 使用无效的refresh_token，观察错误处理

## 更新日志

### 2025-12-02
- ✅ 实现token自动刷新机制
- ✅ 添加token过期检测工具类
- ✅ 优化WebSocket错误处理
- ✅ 添加token过期监控
- ✅ 改进重连逻辑

