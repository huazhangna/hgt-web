#!/bin/bash

# 简化部署脚本 - hgt-web 项目
# 使用方法: ./deploy-simple.sh
#
# 配置选项:
# - CLEAN_DIST: 是否清理本地 dist 目录 (true/false)
# - CLEAN_BACKUP: 是否清理服务器旧备份 (true/false)  
# - KEEP_BACKUP_COUNT: 保留备份数量 (默认3个)
#
# 示例:
#   CLEAN_DIST="true" ./deploy-simple.sh    # 清理本地 dist 目录
#   CLEAN_BACKUP="true" ./deploy-simple.sh  # 清理服务器旧备份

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

# 主部署流程
main() {
    log_info "开始部署 hgt-web 项目..."
    
    # 1. 构建项目
    log_info "构建项目..."
    if [ -d "$LOCAL_DIST_DIR" ]; then
        rm -rf "$LOCAL_DIST_DIR"
    fi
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
        tar -xzf $PACKAGE_NAME &&
        mkdir -p current &&
        mv * current/ 2>/dev/null || true &&
        rm -f $PACKAGE_NAME &&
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
        
        # 创建 Nginx 配置
        cat > /etc/nginx/sites-available/hgt-web << 'NGINX_EOF'
server {
    listen 80;
    server_name _;
    
    root $REMOTE_DIR/current;
    index index.html;
    
    # 处理 Vue Router 的 history 模式
    location / {
        try_files \$uri \$uri/ /index.html;
    }
    
    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control 'public, immutable';
    }
}
NGINX_EOF
        
        # 启用站点配置
        ln -sf /etc/nginx/sites-available/hgt-web /etc/nginx/sites-enabled/
        
        # 测试配置
        nginx -t
        
        # 重启 Nginx
        systemctl restart nginx
    "
    log_success "Nginx 配置完成"
    
    # 6. 清理本地文件
    rm -f "$PACKAGE_NAME"
    log_success "本地打包文件清理完成"
    
    # 清理本地 dist 目录（可选）
    if [ "$CLEAN_DIST" = "true" ] && [ -d "$LOCAL_DIST_DIR" ]; then
        rm -rf "$LOCAL_DIST_DIR"
        log_success "本地 dist 目录清理完成"
    fi
    
    # 7. 清理服务器上的打包文件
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
    
    # 8. 显示清理后的空间使用情况
    log_info "清理后的空间使用情况:"
    ssh "$REMOTE_USER@$REMOTE_HOST" "du -sh $REMOTE_DIR"
    
    log_success "🎉 部署完成！"
    log_info "访问地址: http://$REMOTE_HOST"
}

# 运行主函数
main
