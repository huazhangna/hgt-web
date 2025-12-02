# 前端密码认证部署脚本使用说明

## 简介

`deploy_frontend_with_password.sh` 是一个支持用户名密码认证的前端部署脚本，适用于没有配置SSH密钥认证的环境。

## 前置要求

### 1. 安装 sshpass

脚本使用 `sshpass` 工具来处理密码认证，需要先安装：

**macOS:**
```bash
brew install hudochenkov/sshpass/sshpass
```

**Ubuntu/Debian:**
```bash
sudo apt-get install sshpass
```

**CentOS/RHEL:**
```bash
sudo yum install sshpass
# 或
sudo dnf install sshpass
```

### 2. 本地环境要求

- **Node.js**: 16+ （脚本会自动检测）
- **包管理器**: npm 或 yarn
- **sshpass**: 用于密码认证

## 使用方法

### 方法1：命令行参数提供密码

```bash
cd hgt-web

bash scripts/deploy_frontend_with_password.sh \
  --host 39.104.58.220 \
  --user root \
  --password your_password \
  --remote-dir /var/www/hgt-web \
  --backend-url http://127.0.0.1:8080
```

### 方法2：交互式输入密码（推荐）

```bash
cd hgt-web

bash scripts/deploy_frontend_with_password.sh \
  --host 39.104.58.220 \
  --user root \
  --remote-dir /var/www/hgt-web
# 提示输入密码时，输入服务器密码
```

### 方法3：完整参数示例

```bash
bash scripts/deploy_frontend_with_password.sh \
  --host 192.168.1.100 \
  --user deploy \
  --password "MySecurePassword123!" \
  --project-dir /path/to/hgt-web \
  --remote-dir /var/www/hgt-web \
  --nginx-config /etc/nginx/conf.d/hgt-web.conf \
  --backend-url http://127.0.0.1:8080 \
  --domain zhichang35plus.com \
  --keep-backup 5
```

## 参数说明

| 参数 | 必需 | 默认值 | 说明 |
|------|------|--------|------|
| `--host` | ✅ | - | 服务器IP地址或主机名 |
| `--user` | ❌ | `root` | SSH用户名 |
| `--password` | ❌ | - | SSH密码（不提供则交互式输入） |
| `--project-dir` | ❌ | 脚本所在目录的父目录 | 项目目录 |
| `--remote-dir` | ❌ | `/var/www/hgt-web` | 远程部署目录 |
| `--nginx-config` | ❌ | `/etc/nginx/conf.d/hgt-web.conf` | Nginx配置文件路径 |
| `--backend-url` | ❌ | `http://127.0.0.1:8080` | 后端API地址 |
| `--domain` | ❌ | - | 网站域名 |
| `--skip-build` | ❌ | `false` | 跳过构建步骤 |
| `--skip-deploy` | ❌ | `false` | 跳过部署步骤（仅构建） |
| `--clean-dist` | ❌ | `false` | 清理本地dist目录 |
| `--keep-backup` | ❌ | `3` | 保留备份数量 |

## 功能特性

### ✅ 完整部署流程

1. **本地环境检查**：检查Node.js版本、包管理器
2. **依赖安装**：智能检测，避免重复安装
3. **项目构建**：执行 `npm run build` 或 `yarn build`
4. **远程环境检查**：自动检测操作系统并安装Nginx
5. **文件上传**：创建tar.gz包并上传到服务器
6. **版本管理**：自动备份当前版本，支持回滚
7. **Nginx配置**：自动配置Nginx反向代理
8. **部署验证**：检查文件、测试HTTP访问

### 🔒 密码安全

- 密码不会显示在终端
- 密码不会记录到日志文件
- 支持交互式输入（更安全）
- 支持命令行参数（方便自动化）

## 使用示例

### 示例1：基本部署

```bash
cd hgt-web

# 构建并部署
bash scripts/deploy_frontend_with_password.sh \
  --host 39.104.58.220 \
  --user root
# 提示输入密码时，输入服务器密码
```

### 示例2：跳过构建（使用已有dist）

```bash
bash scripts/deploy_frontend_with_password.sh \
  --host 39.104.58.220 \
  --user root \
  --password "your_password" \
  --skip-build
```

### 示例3：仅构建不部署

```bash
bash scripts/deploy_frontend_with_password.sh \
  --host 39.104.58.220 \
  --user root \
  --password "your_password" \
  --skip-deploy
```

### 示例4：回滚到上一版本

```bash
bash scripts/deploy_frontend_with_password.sh \
  --host 39.104.58.220 \
  --user root \
  --password "your_password" \
  rollback
```

### 示例5：CI/CD集成

```yaml
# GitHub Actions 示例
- name: Deploy frontend
  env:
    DEPLOY_PASSWORD: ${{ secrets.DEPLOY_PASSWORD }}
  run: |
    cd hgt-web
    bash scripts/deploy_frontend_with_password.sh \
      --host ${{ secrets.DEPLOY_HOST }} \
      --user ${{ secrets.DEPLOY_USER }} \
      --password "$DEPLOY_PASSWORD" \
      --backend-url ${{ secrets.BACKEND_URL }}
```

## 与密钥认证脚本的区别

| 特性 | 密钥认证脚本 | 密码认证脚本 |
|------|------------|------------|
| 认证方式 | SSH密钥 | 用户名密码 |
| 前置要求 | SSH密钥配置 | sshpass工具 |
| 安全性 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| 便利性 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| 适用场景 | 生产环境 | 临时部署、CI/CD |

## 常见问题

### Q1: sshpass 安装失败

**macOS:**
```bash
# 如果brew安装失败，使用源码编译
wget http://sourceforge.net/projects/sshpass/files/sshpass/1.09/sshpass-1.09.tar.gz
tar xzf sshpass-1.09.tar.gz
cd sshpass-1.09
./configure
make
sudo make install
```

### Q2: 密码包含特殊字符

如果密码包含特殊字符（如 `$`, `!`, `"` 等），建议使用交互式输入，或者使用单引号包裹密码：

```bash
--password 'My$ecure!Pass"word'
```

### Q3: SSH连接失败

检查：
1. 服务器IP地址是否正确
2. 用户名是否正确
3. 密码是否正确
4. 服务器是否允许密码认证（`/etc/ssh/sshd_config` 中 `PasswordAuthentication yes`）
5. 网络连通性：`ping <host>`

### Q4: Node.js版本问题

脚本会自动检测Node.js版本，需要16+。如果版本过低：

```bash
# macOS
brew upgrade node

# Linux (使用nvm)
nvm install 20
nvm use 20
```

### Q5: 构建失败

检查：
1. `package.json` 是否存在
2. 依赖是否安装：`npm install` 或 `yarn install`
3. 构建命令是否正确：`npm run build` 或 `yarn build`
4. 查看构建错误信息

### Q6: Nginx配置失败

检查：
1. Nginx是否已安装：`nginx -v`
2. 配置文件路径是否正确
3. 端口80是否被占用：`netstat -tlnp | grep :80`
4. 查看Nginx错误日志：`tail -f /var/log/nginx/error.log`

## 部署流程说明

### 1. 本地构建阶段

```
检查Node.js版本
  ↓
检查包管理器（npm/yarn）
  ↓
安装依赖（如果node_modules不存在或已更新）
  ↓
构建项目（npm run build / yarn build）
  ↓
创建部署包（tar.gz）
```

### 2. 远程部署阶段

```
测试SSH连接
  ↓
检查并安装Nginx（如果需要）
  ↓
上传部署包到服务器
  ↓
备份当前版本
  ↓
解压新版本到current目录
  ↓
设置文件权限
  ↓
配置Nginx
  ↓
重新加载Nginx
  ↓
验证部署
```

## 安全建议

1. **生产环境**：建议使用SSH密钥认证（`deploy_frontend.sh`）
2. **临时部署**：可以使用密码认证脚本
3. **CI/CD**：使用环境变量存储密码，不要硬编码
4. **密码管理**：使用密码管理器，避免在命令行历史中暴露密码

## 故障排查

### 查看详细日志

脚本会输出详细的日志信息，包括：
- 每个步骤的耗时
- SSH连接状态
- 文件上传进度
- Nginx配置结果
- HTTP访问测试结果

### 手动测试SSH连接

```bash
sshpass -p 'your_password' ssh -o StrictHostKeyChecking=no root@39.104.58.220 "echo '连接成功'"
```

### 检查服务器配置

```bash
# 检查SSH服务是否允许密码认证
ssh root@server "grep PasswordAuthentication /etc/ssh/sshd_config"

# 检查Nginx状态
ssh root@server "systemctl status nginx"

# 检查部署目录
ssh root@server "ls -la /var/www/hgt-web/current"
```

## 更新日志

### 2025-12-02
- ✅ 初始版本发布
- ✅ 支持密码认证
- ✅ 支持交互式密码输入
- ✅ 完整的部署流程（与原脚本一致）
- ✅ 自动Nginx配置
- ✅ 版本备份和回滚功能

