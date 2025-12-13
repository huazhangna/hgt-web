#!/bin/bash

# 简化部署脚本 - hgt-web 项目
# 使用方法: ./deploy-simple.sh
#
# 配置选项:
# - CLEAN_DIST: 是否清理本地 dist 目录 (true/false)
# - CLEAN_BACKUP: 是否清理服务器旧备份 (true/false)  
# - KEEP_BACKUP_COUNT: 保留备份数量 (默认3个)
# - VITE_API_TARGET: 后端API地址 (默认: http://39.104.58.220:8080)
#                    用于开发环境代理配置（vite.config.js）
#                    注意: 生产环境通过Nginx代理，构建时不需要此配置
#
# 示例:
#   ./deploy-simple.sh                                                    # 标准部署（构建+上传+部署）
#   CLEAN_DIST="true" ./deploy-simple.sh                                  # 清理本地 dist 目录
#   CLEAN_BACKUP="true" ./deploy-simple.sh                                # 清理服务器旧备份
#   QUICK_DEPLOY="true" ./deploy-simple.sh                                # 快速部署（仅上传，不停机）
#   VITE_API_TARGET="http://127.0.0.1:8080" ./deploy-simple.sh           # 开发环境使用本地后端

set -e  # 遇到错误立即退出

# 配置信息
PROJECT_NAME="hgt-web"
REMOTE_HOST="39.104.58.220"
REMOTE_USER="root"
REMOTE_DIR="/var/www/hgt-web"
LOCAL_DIST_DIR="dist"

# 清理选项
CLEAN_DIST="false"        # 是否清理本地 dist 目录 (true/false)
CLEAN_BACKUP="false"      # 是否清理服务器备份 (true/false)
KEEP_BACKUP_COUNT="3"     # 保留备份数量

# 部署选项
QUICK_DEPLOY="false"       # 快速部署模式 (true/false) - 直接上传，不停机部署
FIX_GIT_CACHE="false"      # 修复Git缓存问题 (true/false)

# 环境变量配置
# VITE_API_TARGET: 后端API地址，用于开发环境代理配置
# 默认使用测试服务器，可通过环境变量覆盖
VITE_API_TARGET="${VITE_API_TARGET:-http://39.104.58.220:8080}"

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 日志函数
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 快速部署函数
quick_deploy() {
    log_info "使用快速部署模式..."
    
    # 确保有dist目录
    if [ ! -d "$LOCAL_DIST_DIR" ]; then
        log_error "dist 目录不存在，请先运行 npm run build"
        exit 1
    fi
    
    # 直接上传文件
    log_info "直接上传文件到服务器..."
    scp -o StrictHostKeyChecking=no -r "$LOCAL_DIST_DIR"/* "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/current/"
    log_success "文件上传完成"
    
    # 验证部署
    check_deployment
}

# 修复Git缓存问题
fix_git_cache() {
    if [ "$FIX_GIT_CACHE" = "true" ]; then
        log_info "修复Git缓存问题..."
        git update-ref HEAD HEAD~0 2>/dev/null || true
        log_success "Git缓存修复完成"
    fi
}

# 主部署流程
main() {
    log_info "开始部署 hgt-web 项目..."
    log_info "=========================================="
    log_info "部署配置信息:"
    log_info "  项目名称: $PROJECT_NAME"
    log_info "  远程服务器: $REMOTE_USER@$REMOTE_HOST"
    log_info "  部署目录: $REMOTE_DIR"
    log_info "  后端API地址: $VITE_API_TARGET"
    log_info "  清理选项: CLEAN_DIST=$CLEAN_DIST, CLEAN_BACKUP=$CLEAN_BACKUP"
    log_info "=========================================="
    
    # 修复Git缓存（如果需要）
    fix_git_cache
    
    # 检查是否是快速部署模式
    if [ "$QUICK_DEPLOY" = "true" ]; then
        quick_deploy
        return
    fi
    
    # 1. 构建项目
    log_info "构建项目..."
    log_info "VITE_API_TARGET: $VITE_API_TARGET (仅用于开发环境，生产环境通过Nginx代理)"
    if [ -d "$LOCAL_DIST_DIR" ]; then
        rm -rf "$LOCAL_DIST_DIR"
    fi
    # 构建项目（生产环境通过Nginx代理到后端，构建时不需要指定API地址）
    npm run build
    log_success "项目构建完成"
    
    # 2. 创建部署包
    log_info "创建部署包..."
    PACKAGE_NAME="${PROJECT_NAME}-$(date +%Y%m%d-%H%M%S).tar.gz"
    cd "$LOCAL_DIST_DIR"
    tar -czf "../$PACKAGE_NAME" .
    cd ..
    log_success "部署包创建完成: $PACKAGE_NAME"
    
    # 3. 上传到服务器
    log_info "上传到服务器..."
    ssh "$REMOTE_USER@$REMOTE_HOST" "mkdir -p $REMOTE_DIR"
    scp -o StrictHostKeyChecking=no "$PACKAGE_NAME" "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/"
    log_success "文件上传完成"
    
    # 4. 在服务器上部署
    log_info "在服务器上部署..."
    ssh "$REMOTE_USER@$REMOTE_HOST" "
        cd $REMOTE_DIR &&
        if [ -d 'current' ]; then
            # 创建带时间戳的备份
            BACKUP_NAME="backup-$(date +%Y%m%d-%H%M%S)"
            mv current "$BACKUP_NAME"
            echo "已备份当前版本: $BACKUP_NAME"
            
            # 清理旧备份（如果启用）
            if [ "$CLEAN_BACKUP" = "true" ]; then
                # 按修改时间排序，保留最新的几个备份
                ls -dt backup-* | tail -n +$((KEEP_BACKUP_COUNT + 1)) | xargs -r rm -rf
                echo "已清理旧备份，保留最新的 $KEEP_BACKUP_COUNT 个备份"
            fi
        fi &&
        
        # 解压文件到当前目录，忽略macOS扩展属性警告
        tar -xzf $PACKAGE_NAME 2>/dev/null || tar -xzf $PACKAGE_NAME --warning=no-unknown-keyword &&
        
        # 重新创建current目录并移动文件
        rm -rf current &&
        mkdir -p current &&
        
        # 移动文件到current目录，显示详细信息
        echo \"正在移动文件到current目录...\" &&
        [ -d assets ] && mv assets current/ && echo \"已移动 assets 目录\" &&
        [ -f favicon.ico ] && mv favicon.ico current/ && echo \"已移动 favicon.ico\" &&
        [ -f index.html ] && mv index.html current/ && echo \"已移动 index.html\" &&
        echo \"文件移动完成\" &&
        
        # 清理部署包和临时文件
        rm -f $PACKAGE_NAME &&
        rm -f ._* &&
        
        # 设置正确的权限
        chown -R root:root current &&
        chmod -R 755 current
    "
    log_success "部署完成"
    
    # 5. 配置 Nginx
    log_info "配置 Nginx..."
    ssh "$REMOTE_USER@$REMOTE_HOST" "
        # 检查并安装 Nginx
        if ! command -v nginx &> /dev/null; then
            apt-get update
            apt-get install -y nginx
        fi
        
        # 创建 Nginx 配置 (使用conf.d目录)
        cat > /etc/nginx/conf.d/hgt-web.conf << 'NGINX_EOF'
server {
    listen 80;
    server_name 39.104.58.220;
    
    root /var/www/hgt-web/current;
    index index.html;
    
    # API代理到后端服务
    location /api/ {
        proxy_pass http://127.0.0.1:8080/api/v1/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        
        # 支持CORS
        add_header Access-Control-Allow-Origin *;
        add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS';
        add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization';
        
        # 处理OPTIONS预检请求
        if (\$request_method = 'OPTIONS') {
            add_header Access-Control-Allow-Origin *;
            add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS';
            add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization';
            add_header Access-Control-Max-Age 1728000;
            add_header Content-Type 'text/plain; charset=utf-8';
            add_header Content-Length 0;
            return 204;
        }
    }
    
    # WebSocket代理到后端服务
    location /ws/ {
        proxy_pass http://127.0.0.1:8080/ws/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection \"upgrade\";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        
        # WebSocket超时设置
        proxy_read_timeout 86400;
        proxy_send_timeout 86400;
        
        # 支持CORS
        add_header Access-Control-Allow-Origin *;
        add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS';
        add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization';
    }
    
    # index.html 不缓存，确保总是获取最新版本
    location = /index.html {
        add_header Cache-Control 'no-cache, no-store, must-revalidate, max-age=0';
        add_header Pragma 'no-cache';
        add_header Expires '0';
        # 添加 ETag 支持，基于文件修改时间
        etag on;
        # 禁用 CDN 缓存（如果 CDN 支持此头）
        add_header X-Cache-Control 'no-cache' always;
    }
    
    # 静态资源缓存（必须在根location之前，避免重定向循环）
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control 'public, immutable';
        access_log off;
    }
    
    # 处理 Vue Router 的 history 模式（必须在最后）
    location / {
        try_files \$uri \$uri/ /index.html;
    }
    
    # 安全头
    add_header X-Frame-Options 'SAMEORIGIN';
    add_header X-Content-Type-Options 'nosniff';
    add_header X-XSS-Protection '1; mode=block';
}
NGINX_EOF
        
        # 测试配置
        nginx -t
        
        # 重启 Nginx
        systemctl restart nginx
    "
    log_success "Nginx 配置完成"
    
    # 6. 验证部署
    log_info "验证部署..."
    ssh "$REMOTE_USER@$REMOTE_HOST" "
        echo '=== 验证文件结构 ==='
        ls -la $REMOTE_DIR/current/
        echo ''
        echo '=== 验证assets目录 ==='
        ls -la $REMOTE_DIR/current/assets/ | head -5
        echo ''
        echo '=== 测试HTTP访问 ==='
        curl -I http://39.104.58.220/ 2>/dev/null | head -3 || echo 'HTTP测试失败'
    "
    log_success "部署验证完成"
    
    # 7. 清理本地文件
    rm -f "$PACKAGE_NAME"
    log_success "本地打包文件清理完成"
    
    # 清理本地 dist 目录（可选）
    if [ "$CLEAN_DIST" = "true" ] && [ -d "$LOCAL_DIST_DIR" ]; then
        rm -rf "$LOCAL_DIST_DIR"
        log_success "本地 dist 目录清理完成"
    fi
    
    # 8. 清理服务器上的打包文件
    log_info "清理服务器上的打包文件..."
    ssh "$REMOTE_USER@$REMOTE_HOST" "
        cd $REMOTE_DIR &&
        # 删除所有 .tar.gz 文件
        find . -name '*.tar.gz' -type f -delete &&
        # 删除 macOS 特有的隐藏文件
        find . -name '._*' -type f -delete &&
        # 删除 .DS_Store 文件
        find . -name '.DS_Store' -type f -delete &&
        echo '服务器打包文件清理完成'
    "
    log_success "服务器清理完成"
    
    # 9. 显示清理后的空间使用情况
    log_info "清理后的空间使用情况:"
    ssh "$REMOTE_USER@$REMOTE_HOST" "du -sh $REMOTE_DIR"
    
    log_success "🎉 部署完成！"
    log_info "访问地址: http://$REMOTE_HOST"
}

# 运行主函数
main
