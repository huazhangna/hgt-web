# 前端部署脚本使用指南

## 📋 概述

`deploy_frontend.sh` 是一个完整的前端项目部署脚本，支持：
- ✅ 自动检测和安装环境（Node.js、npm/yarn、Nginx）
- ✅ 自动安装项目依赖
- ✅ 构建项目
- ✅ 部署到远程服务器
- ✅ 自动配置Nginx
- ✅ 版本备份和回滚
- ✅ 部署验证

## 🚀 快速开始

### 基本用法

```bash
# 从项目根目录执行
bash scripts/deploy_frontend.sh --host <服务器IP>

# 完整示例
bash scripts/deploy_frontend.sh \
  --host 124.71.237.232 \
  --user root \
  --remote-dir /var/www/hgt-web \
  --backend-url http://127.0.0.1:8080
```

### 常用选项

```bash
# 仅构建，不部署
bash scripts/deploy_frontend.sh --host <IP> --skip-deploy

# 跳过构建，直接部署（使用已有的dist目录）
bash scripts/deploy_frontend.sh --host <IP> --skip-build

# 清理本地dist目录
bash scripts/deploy_frontend.sh --host <IP> --clean-dist

# 回滚到上一个版本
bash scripts/deploy_frontend.sh --host <IP> rollback
```

## 📖 参数说明

| 参数 | 说明 | 默认值 | 必需 |
|------|------|--------|------|
| `--host` | 服务器IP地址 | - | ✅ |
| `--user` | SSH用户名 | `root` | ❌ |
| `--project-dir` | 项目目录 | 脚本所在目录的父目录 | ❌ |
| `--remote-dir` | 远程部署目录 | `/var/www/hgt-web` | ❌ |
| `--nginx-config` | Nginx配置文件路径 | `/etc/nginx/conf.d/hgt-web.conf` | ❌ |
| `--backend-url` | 后端API地址 | `http://127.0.0.1:8080` | ❌ |
| `--skip-build` | 跳过构建步骤 | `false` | ❌ |
| `--skip-deploy` | 跳过部署步骤 | `false` | ❌ |
| `--clean-dist` | 清理本地dist目录 | `false` | ❌ |
| `--keep-backup` | 保留备份数量 | `3` | ❌ |

## 🔧 环境要求

### 本地环境

- **Node.js**: 16+ （脚本会自动检测）
- **包管理器**: npm 或 yarn
- **SSH**: 能够SSH连接到服务器

### 服务器环境

脚本会自动检测并安装：
- **Nginx**: 自动安装和配置
- **操作系统**: 支持 CentOS/RHEL、Ubuntu/Debian、openEuler 等

## 📝 部署流程

脚本执行以下步骤：

1. **检查本地环境**
   - 检查 Node.js 版本
   - 检测包管理器（npm/yarn）
   - 检查 Git 信息（可选）

2. **安装依赖**
   - 使用 `yarn install` 或 `npm install`
   - 优先使用锁文件（yarn.lock/package-lock.json）

3. **构建项目**
   - 执行 `yarn build` 或 `npm run build`
   - 检查构建结果

4. **检查远程环境**
   - 测试 SSH 连接
   - 检查并安装 Nginx

5. **部署到服务器**
   - 创建部署包（tar.gz）
   - 上传到服务器
   - 备份当前版本
   - 解压新版本
   - 设置权限

6. **配置Nginx**
   - 创建/更新 Nginx 配置
   - 配置 API 代理
   - 配置 WebSocket 代理
   - 配置静态资源缓存
   - 重新加载 Nginx

7. **验证部署**
   - 检查文件结构
   - 测试 HTTP 访问

## 🔄 回滚操作

### 自动回滚

```bash
bash scripts/deploy_frontend.sh --host <IP> rollback
```

### 手动回滚

```bash
# SSH登录服务器
ssh root@<服务器IP>

# 进入部署目录
cd /var/www/hgt-web

# 查看备份列表
ls -dt backup-*

# 回滚到指定备份
mv backup-20241129-120000 current

# 重新加载Nginx
systemctl reload nginx
```

## 🛠️ 故障排查

### 1. SSH连接失败

```bash
# 检查SSH连接
ssh -v root@<服务器IP>

# 检查防火墙
# CentOS/RHEL
firewall-cmd --list-ports

# Ubuntu/Debian
ufw status
```

### 2. 构建失败

```bash
# 检查Node.js版本
node -v  # 需要 16+

# 清理并重新安装依赖
rm -rf node_modules package-lock.json
npm install

# 或使用yarn
rm -rf node_modules yarn.lock
yarn install
```

### 3. Nginx配置错误

```bash
# 检查Nginx配置
ssh root@<服务器IP> "nginx -t"

# 查看Nginx错误日志
ssh root@<服务器IP> "tail -f /var/log/nginx/hgt-web-error.log"
```

### 4. 文件权限问题

```bash
# 检查文件权限
ssh root@<服务器IP> "ls -la /var/www/hgt-web/current"

# 修复权限
ssh root@<服务器IP> "chown -R root:root /var/www/hgt-web/current && chmod -R 755 /var/www/hgt-web/current"
```

## 📊 部署目录结构

```
/var/www/hgt-web/
├── current/              # 当前部署版本
├── backup-20241129-120000/  # 备份版本1
├── backup-20241129-110000/  # 备份版本2
└── backup-20241129-100000/  # 备份版本3
```

## 🔐 安全建议

1. **使用SSH密钥认证**（推荐）
   ```bash
   ssh-copy-id root@<服务器IP>
   ```

2. **配置防火墙**
   ```bash
   # 仅开放必要端口
   firewall-cmd --permanent --add-port=80/tcp
   firewall-cmd --permanent --add-port=443/tcp
   firewall-cmd --reload
   ```

3. **定期更新系统**
   ```bash
   # CentOS/RHEL
   yum update -y
   
   # Ubuntu/Debian
   apt update && apt upgrade -y
   ```

## 📚 相关文档

- [后端部署文档](../../recruit-sys/docs/HUAWEI_CLOUD_DEPLOYMENT.md)
- [快速部署指南](../../recruit-sys/docs/QUICK_DEPLOY.md)
- [部署检查清单](../../recruit-sys/docs/DEPLOYMENT_CHECKLIST.md)

## 💡 最佳实践

1. **部署前检查**
   - 确保代码已提交到Git
   - 检查构建是否成功
   - 测试本地运行

2. **部署后验证**
   - 检查网站是否正常访问
   - 检查浏览器控制台是否有错误
   - 测试API接口是否正常
   - 测试WebSocket连接

3. **监控和维护**
   - 定期查看Nginx日志
   - 定期清理旧备份
   - 定期更新依赖

## 🆘 获取帮助

```bash
# 查看帮助信息
bash scripts/deploy_frontend.sh --help
```

---

**注意**: 首次部署前，请确保服务器已配置好SSH访问和必要的网络权限。

