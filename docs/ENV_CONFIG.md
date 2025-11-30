# 环境变量配置说明

## 概述

项目使用环境变量统一管理不同环境的配置，支持开发、测试、生产等多种环境。

**重要说明：**
- **开发环境**：需要配置后端 IP 地址（通过 `VITE_API_TARGET`）
- **生产/测试环境**：前后端部署在同一台服务器上，使用相对路径，**无需配置 IP**

## 环境变量文件

### `.env.development` - 开发环境
开发环境默认配置，使用本地后端服务器。

### `.env.production` - 生产环境
生产环境配置，前后端同机部署，使用相对路径，无需配置 IP。

### `.env.test` - 测试环境
测试环境配置，前后端同机部署，使用相对路径，无需配置 IP。

### `.env.local` - 本地覆盖（可选）
本地自定义配置，会覆盖 `.env.development` 或 `.env.production`。
**注意：此文件不会被提交到 Git，用于个人本地配置。**

### `.env.example` - 配置示例
环境变量配置示例文件，可作为参考。

## 环境变量说明

| 变量名 | 说明 | 默认值 | 使用环境 | 示例 |
|--------|------|--------|----------|------|
| `VITE_API_TARGET` | API 代理目标地址 | `http://127.0.0.1:8080` | **仅开发环境** | `http://39.104.58.220:8080` |

**注意：** 生产环境和测试环境前后端部署在同一台服务器上，使用相对路径，无需配置任何 IP 地址。

## 使用方式

### 开发环境

#### 方式一：使用默认配置（本地后端）
```bash
npm run dev
```
使用 `.env.development` 中的配置，默认连接 `http://127.0.0.1:8080`

#### 方式二：使用远程后端
```bash
# 临时指定（单次使用）
VITE_API_TARGET=http://39.104.58.220:8080 npm run dev

# 或创建 .env.local 文件
echo "VITE_API_TARGET=http://39.104.58.220:8080" > .env.local
npm run dev
```

#### 方式三：修改 `.env.development`
直接编辑 `.env.development` 文件，修改 `VITE_API_TARGET` 的值。

### 生产环境

生产环境构建时，前后端部署在同一台服务器上，使用相对路径：

```bash
npm run build
```

构建后的代码会使用相对路径访问后端（如 `/api`、`/ws/chat`），无需配置 IP 地址。

### 测试环境

测试环境构建时，前后端部署在同一台服务器上，使用相对路径：

```bash
npm run build --mode test
```

构建后的代码会使用相对路径访问后端，无需配置 IP 地址。

## 配置优先级

环境变量的加载优先级（从高到低）：

1. **命令行环境变量** - `VITE_API_TARGET=xxx npm run dev`
2. **`.env.local`** - 本地覆盖文件（不会被 Git 提交）
3. **`.env.[mode].local`** - 模式特定的本地文件
4. **`.env.[mode]`** - 模式文件（如 `.env.development`）
5. **默认值** - 代码中的默认值

## 配置位置说明

### 开发环境配置

- **Vite 代理配置** (`vite.config.js`)
  - `/api` 代理 → `VITE_API_TARGET`
  - `/ws` 代理 → `VITE_API_TARGET`
  
- **应用配置** (`src/config/index.js`)
  - 开发环境：通过 Vite 代理，使用相对路径
  - 生产环境：使用 `VITE_SERVER_IP` 和 `VITE_SERVER_PORT`

### 生产环境配置

- **应用配置** (`src/config/index.js`)
  - API 地址：`http://${VITE_SERVER_IP}:${VITE_SERVER_PORT}`
  - WebSocket 地址：`ws://${VITE_SERVER_IP}:${VITE_SERVER_PORT}/ws/chat`

## 常见场景

### 场景1：本地开发，后端在本地
```bash
# 使用默认配置即可
npm run dev
```

### 场景2：本地开发，后端在远程服务器
```bash
# 方式1：临时指定
VITE_API_TARGET=http://39.104.58.220:8080 npm run dev

# 方式2：创建 .env.local
cat > .env.local << EOF
VITE_API_TARGET=http://39.104.58.220:8080
EOF
npm run dev
```

### 场景3：生产/测试环境部署
生产环境和测试环境前后端部署在同一台服务器上，使用相对路径，无需配置：

```bash
# 生产环境构建
npm run build

# 测试环境构建（如果配置了）
npm run build --mode test
```

构建后的静态文件部署到服务器后，会自动使用相对路径访问后端。

## 注意事项

1. **环境变量必须以 `VITE_` 开头**，才能在 Vite 项目中使用
2. **`.env.local` 文件不会被提交到 Git**，适合存放个人配置
3. **修改环境变量后需要重启开发服务器**才能生效
4. **生产环境配置在构建时确定**，构建后无法通过环境变量修改

## 故障排查

### 问题：开发环境无法连接到后端

1. 检查后端服务是否启动：`curl http://127.0.0.1:8080/api/v1/public/health`
2. 检查 `VITE_API_TARGET` 是否正确
3. 查看浏览器控制台的网络请求，确认代理是否生效

### 问题：生产环境连接错误

1. 确认前后端是否部署在同一台服务器上
2. 检查前端静态文件是否正确部署
3. 检查后端服务是否正常运行
4. 检查 Nginx 或其他 Web 服务器配置是否正确代理了 `/api` 和 `/ws` 路径

### 问题：环境变量不生效

1. 确认变量名以 `VITE_` 开头
2. 重启开发服务器
3. 检查 `.env.local` 是否覆盖了配置
4. 清除浏览器缓存
