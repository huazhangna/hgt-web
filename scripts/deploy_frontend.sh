#!/bin/bash

# 前端项目部署脚本
# 功能：自动安装环境、构建项目、部署到服务器
# 使用方法: 
#   bash scripts/deploy_frontend.sh \
#     --host <服务器IP> \
#     --user root \
#     --project-dir <项目目录> \
#     --remote-dir /var/www/hgt-web \
#     --nginx-config /etc/nginx/conf.d/hgt-web.conf

set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log_info() { echo -e "${GREEN}[INFO]${NC} $*"; }
log_warn() { echo -e "${YELLOW}[WARN]${NC} $*"; }
log_error() { echo -e "${RED}[ERROR]${NC} $*"; }
log_step() { echo -e "${BLUE}[STEP]${NC} $*"; }

# 默认配置
HOST=""
USER="root"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REMOTE_DIR="/var/www/hgt-web"
NGINX_CONFIG="/etc/nginx/conf.d/hgt-web.conf"
BACKEND_URL="http://127.0.0.1:8080"
DOMAIN=""
SKIP_BUILD=false
SKIP_DEPLOY=false
CLEAN_DIST=false
KEEP_BACKUP_COUNT=3
CONFIGURE_NGINX=false  # 默认不修改nginx配置

# 解析参数
while [[ $# -gt 0 ]]; do
    case "$1" in
        --host) HOST="$2"; shift 2;;
        --user) USER="$2"; shift 2;;
        --project-dir) PROJECT_DIR="$2"; shift 2;;
        --remote-dir) REMOTE_DIR="$2"; shift 2;;
        --nginx-config) NGINX_CONFIG="$2"; shift 2;;
        --backend-url) BACKEND_URL="$2"; shift 2;;
        --domain) DOMAIN="$2"; shift 2;;
        --skip-build) SKIP_BUILD=true; shift;;
        --skip-deploy) SKIP_DEPLOY=true; shift;;
        --clean-dist) CLEAN_DIST=true; shift;;
        --keep-backup) KEEP_BACKUP_COUNT="$2"; shift 2;;
        --configure-nginx) CONFIGURE_NGINX=true; shift;;
        -h|--help)
            echo "前端部署脚本"
            echo ""
            echo "用法: $0 [选项]"
            echo ""
            echo "选项:"
            echo "  --host <IP>              服务器IP地址（必需）"
            echo "  --user <用户>            SSH用户名（默认: root）"
            echo "  --project-dir <目录>      项目目录（默认: 脚本所在目录的父目录）"
            echo "  --remote-dir <目录>       远程部署目录（默认: /var/www/hgt-web）"
            echo "  --nginx-config <文件>     Nginx配置文件路径（默认: /etc/nginx/conf.d/hgt-web.conf）"
            echo "  --backend-url <URL>       后端API地址（默认: http://127.0.0.1:8080）"
            echo "  --domain <域名>           网站域名（例如: zhichang35plus.com）"
            echo "  --skip-build              跳过构建步骤"
            echo "  --skip-deploy             跳过部署步骤（仅构建）"
            echo "  --clean-dist              清理本地dist目录"
            echo "  --keep-backup <数量>      保留备份数量（默认: 3）"
            echo "  --configure-nginx         配置Nginx（默认: 不配置）"
            echo "  -h, --help                显示帮助信息"
            exit 0
            ;;
        *) log_error "未知参数: $1"; exit 1;;
    esac
done

# 检查必需参数
if [[ -z "$HOST" ]]; then
    log_error "必须指定服务器IP地址 (--host)"
    exit 1
fi

# 进入项目目录
cd "$PROJECT_DIR"

# 检查项目文件
if [[ ! -f "package.json" ]]; then
    log_error "未找到 package.json，请确认项目目录正确: $PROJECT_DIR"
    exit 1
fi

PROJECT_NAME=$(grep -E '"name"' package.json | head -1 | sed 's/.*"name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/' || echo "frontend")
LOCAL_DIST_DIR="dist"

log_info "=========================================="
log_info "前端项目部署"
log_info "=========================================="
log_info "项目名称: $PROJECT_NAME"
log_info "项目目录: $PROJECT_DIR"
log_info "远程服务器: $USER@$HOST"
log_info "远程目录: $REMOTE_DIR"
log_info "后端地址: $BACKEND_URL"
log_info "=========================================="

# 初始化部署信息变量
init_deploy_info() {
    # 生成部署版本号（格式：YYYYMMDDHHMMSS + 3位随机数，确保唯一性）
    local timestamp=$(date +%Y%m%d%H%M%S)
    local random_suffix=$(printf "%03d" $((RANDOM % 1000)))
    DEPLOY_VERSION="${timestamp}${random_suffix}"
    
    # 生成构建编号（使用Git提交哈希短版本）
    BUILD_NUMBER=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
    
    # 获取Git信息
    GIT_COMMIT=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
    GIT_BRANCH=$(git branch --show-current 2>/dev/null || echo "unknown")
    
    # 初始化耗时变量
    ENV_CHECK_DURATION=0
    INSTALL_DURATION=0
    BUILD_DURATION=0
    UPLOAD_DURATION=0
    VERIFY_DURATION=0
    VERIFY_STATUS="UNKNOWN"
    
    # 初始化包名（如果部署失败可能不存在）
    PACKAGE_NAME="${PROJECT_NAME}-$(date +%Y%m%d-%H%M%S).tar.gz"
}

# 1. 检查本地环境
check_local_env() {
    local env_check_start=$(date +%s)
    log_step "1. 检查本地环境..."
    
    # 检查Node.js
    if ! command -v node >/dev/null 2>&1; then
        log_error "未安装 Node.js，请先安装 Node.js 16+"
        log_info "安装方法:"
        log_info "  macOS: brew install node"
        log_info "  Linux: 参考 https://nodejs.org/"
        exit 1
    fi
    
    NODE_VERSION=$(node -v | sed 's/v//')
    NODE_MAJOR=$(echo "$NODE_VERSION" | cut -d'.' -f1)
    if [[ "$NODE_MAJOR" -lt 16 ]]; then
        log_error "Node.js 版本过低 ($NODE_VERSION)，需要 16+"
        exit 1
    fi
    
    # 检查是否有版本警告（某些包可能需要更高版本）
    if [[ "$NODE_MAJOR" -lt 20 ]]; then
        log_warn "⚠️  Node.js 版本: $NODE_VERSION (建议使用 20+ 以获得最佳兼容性)"
    else
        log_info "✅ Node.js 版本: $NODE_VERSION"
    fi
    
    # 检查包管理器
    if command -v yarn >/dev/null 2>&1; then
        PKG_MGR="yarn"
        log_info "✅ 使用 Yarn 作为包管理器"
    elif command -v npm >/dev/null 2>&1; then
        PKG_MGR="npm"
        log_info "✅ 使用 npm 作为包管理器"
    else
        log_error "未找到 npm 或 yarn"
        exit 1
    fi
    
    # 检查Git（可选）
    if command -v git >/dev/null 2>&1; then
        GIT_COMMIT=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
        GIT_BRANCH=$(git branch --show-current 2>/dev/null || echo "unknown")
        log_info "✅ Git 信息: $GIT_BRANCH ($GIT_COMMIT)"
    fi
    
    local env_check_end=$(date +%s)
    ENV_CHECK_DURATION=$((env_check_end - env_check_start))
}

# 2. 安装依赖（智能检测，避免重复安装）
install_dependencies() {
    local install_start=$(date +%s)
    log_step "2. 检查并安装项目依赖..."
    
    # 检查 node_modules 是否存在且不为空
    if [[ -d "node_modules" ]] && [[ -n "$(ls -A node_modules 2>/dev/null)" ]]; then
        # 检查锁文件是否存在
        LOCK_FILE=""
        if [[ "$PKG_MGR" == "yarn" ]] && [[ -f "yarn.lock" ]]; then
            LOCK_FILE="yarn.lock"
        elif [[ "$PKG_MGR" == "npm" ]] && [[ -f "package-lock.json" ]]; then
            LOCK_FILE="package-lock.json"
        fi
        
        # 如果锁文件存在，检查是否需要更新
        if [[ -n "$LOCK_FILE" ]]; then
            # 比较 package.json 和锁文件的修改时间
            if [[ "package.json" -nt "$LOCK_FILE" ]]; then
                log_info "检测到 package.json 已更新，需要重新安装依赖"
            else
                log_info "✅ 依赖已安装且未变化，跳过安装步骤"
                log_info "   如需强制重新安装，请删除 node_modules 目录"
                return 0
            fi
        else
            log_info "✅ node_modules 已存在，跳过安装步骤"
            log_info "   如需强制重新安装，请删除 node_modules 目录"
            return 0
        fi
    fi
    
    # 执行依赖安装
    log_info "开始安装依赖..."
    
    if [[ "$PKG_MGR" == "yarn" ]]; then
        if [[ ! -f "yarn.lock" ]]; then
            log_warn "未找到 yarn.lock，将使用 yarn install"
            yarn install
        else
            # 尝试使用 frozen-lockfile，失败则回退到普通安装
            if ! yarn install --frozen-lockfile 2>/dev/null; then
                log_warn "yarn.lock 可能已过期，使用 yarn install 更新"
                yarn install
            else
                log_info "✅ 使用 yarn install --frozen-lockfile 安装完成"
            fi
        fi
    else
        # npm 安装逻辑
        if [[ -f "package-lock.json" ]]; then
            # 尝试使用 npm ci（更快且更可靠）
            if npm ci 2>/dev/null; then
                log_info "✅ 使用 npm ci 安装完成"
            else
                log_warn "npm ci 失败（package-lock.json 可能不同步），使用 npm install 更新"
                log_info "正在更新 package-lock.json 并安装依赖..."
                npm install
            fi
        else
            log_info "未找到 package-lock.json，使用 npm install"
            npm install
        fi
    fi
    
    # 验证安装结果
    if [[ ! -d "node_modules" ]] || [[ -z "$(ls -A node_modules 2>/dev/null)" ]]; then
        log_error "依赖安装失败，node_modules 目录为空"
        exit 1
    fi
    
    log_info "✅ 依赖安装完成"
    
    local install_end=$(date +%s)
    INSTALL_DURATION=$((install_end - install_start))
}

# 3. 构建项目
build_project() {
    if [[ "$SKIP_BUILD" == "true" ]]; then
        log_warn "跳过构建步骤"
        BUILD_DURATION=0
        return
    fi
    
    local build_start=$(date +%s)
    log_step "3. 构建项目..."
    
    # 清理旧的构建产物
    if [[ "$CLEAN_DIST" == "true" ]] && [[ -d "$LOCAL_DIST_DIR" ]]; then
        log_info "清理旧的构建产物..."
        rm -rf "$LOCAL_DIST_DIR"
    fi
    
    # 执行构建
    if [[ "$PKG_MGR" == "yarn" ]]; then
        yarn build
    else
        npm run build
    fi
    
    # 检查构建结果
    if [[ ! -d "$LOCAL_DIST_DIR" ]] || [[ -z "$(ls -A "$LOCAL_DIST_DIR" 2>/dev/null)" ]]; then
        log_error "构建失败，dist 目录为空或不存在"
        exit 1
    fi
    
    DIST_SIZE=$(du -sh "$LOCAL_DIST_DIR" | cut -f1)
    log_info "✅ 构建完成，大小: $DIST_SIZE"
    
    local build_end=$(date +%s)
    BUILD_DURATION=$((build_end - build_start))
}

# 4. 检查远程服务器环境
check_remote_env() {
    if [[ "$SKIP_DEPLOY" == "true" ]]; then
        return
    fi
    
    log_step "4. 检查远程服务器环境..."
    
    # 测试SSH连接
    if ! ssh -o ConnectTimeout=5 -o StrictHostKeyChecking=no "$USER@$HOST" "echo 'SSH连接成功'" >/dev/null 2>&1; then
        log_error "SSH连接失败，请检查："
        log_error "  1. 服务器IP: $HOST"
        log_error "  2. 用户名: $USER"
        log_error "  3. SSH服务是否运行"
        exit 1
    fi
    log_info "✅ SSH连接成功"
    
    # 检查并安装Nginx
    ssh -o StrictHostKeyChecking=no "$USER@$HOST" bash <<'EOS'
set -euo pipefail

# 检测操作系统（使用健壮的检测方法）
detect_os() {
    OS=""
    OS_FAMILY=""
    
    # 方法1: 检查 /etc/os-release（现代Linux系统标准文件）
    if [[ -f /etc/os-release ]]; then
        source /etc/os-release
        OS_ID="${ID:-}"
        OS_ID_LIKE="${ID_LIKE:-}"
        PRETTY_NAME="${PRETTY_NAME:-未知系统}"
        
        # 判断系统类型
        # 华为云 EulerOS 系列（优先检查，因为可能有多种ID变体）
        if [[ "$OS_ID" == "openeuler" ]] || \
           [[ "$OS_ID" == "euleros" ]] || \
           [[ "$OS_ID" == "HuaweiCloudEulerOS" ]] || \
           [[ "$OS_ID" == "huaweicloud-euleros" ]] || \
           [[ "$OS_ID" == "kylin" ]] || \
           echo "$OS_ID" | grep -qi "euler"; then
            # 华为云常用系统，通常兼容CentOS，使用yum/dnf
            OS="centos"
            OS_FAMILY="redhat"
        elif [[ "$OS_ID" == "centos" ]] || [[ "$OS_ID" == "rhel" ]] || [[ "$OS_ID" == "rocky" ]] || [[ "$OS_ID" == "almalinux" ]] || [[ "$OS_ID" == "fedora" ]]; then
            OS="centos"
            OS_FAMILY="redhat"
        elif [[ "$OS_ID" == "ubuntu" ]] || [[ "$OS_ID" == "debian" ]]; then
            OS="debian"
            OS_FAMILY="debian"
        elif [[ -n "$OS_ID_LIKE" ]]; then
            # 根据ID_LIKE判断（EulerOS通常ID_LIKE包含rhel或openeuler）
            if echo "$OS_ID_LIKE" | grep -qi "rhel\|centos\|fedora\|openeuler\|euler"; then
                OS="centos"
                OS_FAMILY="redhat"
            elif echo "$OS_ID_LIKE" | grep -qi "debian\|ubuntu"; then
                OS="debian"
                OS_FAMILY="debian"
            fi
        fi
    fi
    
    # 方法2: 检查 /etc/lsb-release（某些系统使用）
    if [[ -z "$OS" ]] && [[ -f /etc/lsb-release ]]; then
        source /etc/lsb-release
        DISTRIB_ID="${DISTRIB_ID:-}"
        if echo "$DISTRIB_ID" | grep -qi "HuaweiCloudEulerOS\|EulerOS\|euler"; then
            OS="centos"
            OS_FAMILY="redhat"
        elif echo "$DISTRIB_ID" | grep -qi "Ubuntu\|Debian"; then
            OS="debian"
            OS_FAMILY="debian"
        fi
    fi
    
    # 方法3: 检查传统文件（兼容旧系统）
    if [[ -z "$OS" ]]; then
        if [[ -f /etc/redhat-release ]]; then
            OS="centos"
            OS_FAMILY="redhat"
        elif [[ -f /etc/debian_version ]]; then
            OS="debian"
            OS_FAMILY="debian"
        fi
    fi
    
    # 方法4: 通过包管理器推断（最后的手段）
    if [[ -z "$OS" ]]; then
        if command -v yum >/dev/null 2>&1 || command -v dnf >/dev/null 2>&1; then
            OS="centos"
            OS_FAMILY="redhat"
        elif command -v apt >/dev/null 2>&1 || command -v apt-get >/dev/null 2>&1; then
            OS="debian"
            OS_FAMILY="debian"
        fi
    fi
    
    if [[ -z "$OS" ]]; then
        echo "❌ 无法识别操作系统类型"
        echo "系统信息:"
        [[ -f /etc/os-release ]] && cat /etc/os-release | grep -E "^(ID|ID_LIKE|PRETTY_NAME|NAME)=" || echo "  /etc/os-release 不存在"
        [[ -f /etc/redhat-release ]] && echo "  /etc/redhat-release: $(cat /etc/redhat-release)" || echo "  /etc/redhat-release 不存在"
        [[ -f /etc/lsb-release ]] && cat /etc/lsb-release | grep -E "^(DISTRIB_ID|DISTRIB_DESCRIPTION)=" || echo "  /etc/lsb-release 不存在"
        return 1
    fi
    
    # 显示检测到的系统信息
    if [[ -f /etc/os-release ]]; then
        source /etc/os-release
        echo "系统: ${PRETTY_NAME:-$OS_ID} (ID: $OS_ID, 识别为: $OS)"
    fi
    
    return 0
}

# 执行操作系统检测
if ! detect_os; then
    echo "❌ 操作系统检测失败，无法自动安装Nginx"
    echo "请手动安装Nginx后重试"
    exit 1
fi

echo "检测到系统类型: $OS ($OS_FAMILY)"

# 检查Nginx
if ! command -v nginx >/dev/null 2>&1; then
    echo "安装Nginx..."
    
    if [[ "$OS" == "centos" ]]; then
        # CentOS/RHEL系列
        if command -v dnf >/dev/null 2>&1; then
            dnf install -y nginx || {
                echo "❌ dnf安装失败，尝试yum..."
                yum install -y nginx || {
                    echo "❌ Nginx安装失败"
                    exit 1
                }
            }
        else
            yum install -y nginx || {
                echo "❌ Nginx安装失败"
                exit 1
            }
        fi
    elif [[ "$OS" == "debian" ]]; then
        # Debian/Ubuntu系列
        apt-get update || {
            echo "❌ apt-get update失败"
            exit 1
        }
        apt-get install -y nginx || {
            echo "❌ Nginx安装失败"
            exit 1
        }
    else
        echo "❌ 不支持的操作系统类型: $OS"
        exit 1
    fi
    
    # 启用Nginx（如果未启用）
    systemctl enable nginx || true
    
    # 只有在Nginx未运行时才启动
    if ! systemctl is-active --quiet nginx; then
        systemctl start nginx || {
            echo "⚠️  Nginx启动失败，但可能已安装"
            echo "检查端口占用情况..."
            netstat -tlnp | grep :80 || ss -tlnp | grep :80 || true
        }
    fi
    echo "✅ Nginx安装完成"
else
    echo "✅ Nginx已安装"
fi

# 检查Nginx状态
if systemctl is-active --quiet nginx; then
    echo "✅ Nginx运行中"
else
    echo "⚠️  Nginx未运行，尝试启动..."
    # 检查端口是否被占用
    if netstat -tlnp | grep :80 >/dev/null 2>&1 || ss -tlnp | grep :80 >/dev/null 2>&1; then
        echo "⚠️  端口80已被占用，Nginx可能已在运行或端口被其他服务占用"
        echo "端口占用情况:"
        netstat -tlnp | grep :80 || ss -tlnp | grep :80 || true
    else
        systemctl start nginx || {
            echo "⚠️  Nginx启动失败，请检查配置"
            systemctl status nginx --no-pager | head -10 || true
        }
    fi
fi
EOS
    log_info "✅ 远程环境检查完成"
}

# 5. 部署到服务器
deploy_to_server() {
    if [[ "$SKIP_DEPLOY" == "true" ]]; then
        log_warn "跳过部署步骤"
        UPLOAD_DURATION=0
        return
    fi
    
    local upload_start=$(date +%s)
    log_step "5. 部署到服务器..."
    
    # 创建部署包
    PACKAGE_NAME="${PROJECT_NAME}-$(date +%Y%m%d-%H%M%S).tar.gz"
    log_info "创建部署包: $PACKAGE_NAME"
    cd "$LOCAL_DIST_DIR"
    tar -czf "../$PACKAGE_NAME" .
    cd ..
    log_info "✅ 部署包创建完成"
    
    # 上传到服务器
    log_info "上传到服务器..."
    ssh -o StrictHostKeyChecking=no "$USER@$HOST" "mkdir -p $REMOTE_DIR"
    scp -o StrictHostKeyChecking=no "$PACKAGE_NAME" "$USER@$HOST:$REMOTE_DIR/"
    log_info "✅ 文件上传完成"
    
    local upload_end=$(date +%s)
    UPLOAD_DURATION=$((upload_end - upload_start))
    
    # 在服务器上部署
    log_info "在服务器上部署..."
    ssh -o StrictHostKeyChecking=no "$USER@$HOST" bash -se <<EOS $KEEP_BACKUP_COUNT "$REMOTE_DIR" "$PACKAGE_NAME"
set -euo pipefail
KEEP_BACKUP_COUNT="\$1"; shift
REMOTE_DIR="\$1"; shift
PACKAGE_NAME="\$1"; shift

cd "\$REMOTE_DIR"

# 备份当前版本
if [[ -d "current" ]]; then
    BACKUP_NAME="backup-\$(date +%Y%m%d-%H%M%S)"
    mv current "\$BACKUP_NAME"
    echo "✅ 已备份当前版本: \$BACKUP_NAME"
    
    # 清理旧备份
    BACKUP_COUNT=\$(ls -dt backup-* 2>/dev/null | wc -l)
    if [[ \$BACKUP_COUNT -gt \$KEEP_BACKUP_COUNT ]]; then
        ls -dt backup-* | tail -n +\$((KEEP_BACKUP_COUNT + 1)) | xargs -r rm -rf
        echo "✅ 已清理旧备份，保留最新的 \$KEEP_BACKUP_COUNT 个"
    fi
fi

# 解压新版本
mkdir -p current
tar -xzf "\$PACKAGE_NAME" -C current/
rm -f "\$PACKAGE_NAME"

# 设置权限（确保 Nginx 可以读取）
chown -R root:root current
chmod -R 755 current

# 确保所有文件可读
find current -type f -exec chmod 644 {} \;
find current -type d -exec chmod 755 {} \;

# 如果启用了 SELinux，设置上下文
if command -v getenforce >/dev/null 2>&1 && [[ "\$(getenforce)" == "Enforcing" ]]; then
    if command -v chcon >/dev/null 2>&1; then
        chcon -R -t httpd_sys_content_t current 2>/dev/null || echo "⚠️  SELinux 上下文设置失败（可能需要 policycoreutils-python）"
    fi
fi

echo "✅ 部署完成"
EOS
    log_info "✅ 服务器部署完成"
    
    # 清理本地打包文件
    rm -f "$PACKAGE_NAME"
}

# 6. 配置Nginx
configure_nginx() {
    if [[ "$SKIP_DEPLOY" == "true" ]]; then
        return
    fi
    
    # 默认不配置nginx，除非明确指定 --configure-nginx
    if [[ "$CONFIGURE_NGINX" != "true" ]]; then
        log_info "⏭️  跳过Nginx配置（默认不修改服务器配置，使用 --configure-nginx 启用）"
        return
    fi
    
    log_step "6. 配置Nginx..."
    
    # 获取服务器域名（优先使用 --domain 参数，否则使用 HOST）
    if [[ -n "$DOMAIN" ]]; then
        # 如果提供了域名，同时支持域名和IP访问
        SERVER_NAME="$DOMAIN $HOST"
    elif [[ "$HOST" =~ ^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
        # 是IP地址，只使用IP
        SERVER_NAME="$HOST"
    else
        # 可能是域名
        SERVER_NAME="$HOST"
    fi
    
    # 转义变量中的特殊字符，用于sed替换
    ESCAPED_REMOTE_DIR=$(echo "$REMOTE_DIR" | sed 's/[[\.*^$()+?{|]/\\&/g')
    ESCAPED_BACKEND_URL=$(echo "$BACKEND_URL" | sed 's/[[\.*^$()+?{|]/\\&/g')
    
    ssh -o StrictHostKeyChecking=no "$USER@$HOST" bash <<EOS
set -euo pipefail

REMOTE_DIR="$REMOTE_DIR"
NGINX_CONFIG="$NGINX_CONFIG"
SERVER_NAME="$SERVER_NAME"
BACKEND_URL="$BACKEND_URL"

# 创建Nginx配置目录（如果不存在）
mkdir -p "\$(dirname "\$NGINX_CONFIG")"

# 检查SSL证书是否存在
SSL_CERT="/etc/nginx/ssl/pem.pem"
SSL_KEY="/etc/nginx/ssl/key.key"
ENABLE_SSL=false

if [[ -f "\$SSL_CERT" ]] && [[ -f "\$SSL_KEY" ]]; then
    ENABLE_SSL=true
    echo "✅ 检测到SSL证书，将启用HTTPS"
else
    echo "⚠️  未检测到SSL证书，将仅使用HTTP"
    echo "   证书路径: \$SSL_CERT, \$SSL_KEY"
fi

# 创建Nginx配置
if [[ "\$ENABLE_SSL" == "true" ]]; then
    # 启用HTTPS配置
    cat > "\$NGINX_CONFIG" << 'NGINX_EOF'
# HTTP 服务器 - 重定向到 HTTPS
server {
    listen 80;
    server_name SERVER_NAME_PLACEHOLDER www.zhichang35plus.com zhichang35plus.com;
    
    # HTTP 重定向到 HTTPS（使用\$host保持原始请求域名）
    return 301 https://\$host\$request_uri;
}

# HTTPS 服务器
server {
    listen 443 ssl http2;
    server_name SERVER_NAME_PLACEHOLDER www.zhichang35plus.com zhichang35plus.com;
    
    # SSL 证书配置
    ssl_certificate /etc/nginx/ssl/pem.pem;
    ssl_certificate_key /etc/nginx/ssl/key.key;
    
    # SSL 安全配置
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers 'ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384:ECDHE-ECDSA-CHACHA20-POLY1305:ECDHE-RSA-CHACHA20-POLY1305:DHE-RSA-AES128-GCM-SHA256:DHE-RSA-AES256-GCM-SHA384';
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;
    ssl_session_tickets off;
    ssl_stapling on;
    ssl_stapling_verify on;
    
    root REMOTE_DIR_PLACEHOLDER/current;
    index index.html;
    
    # 日志配置
    access_log /var/log/nginx/hgt-web-access.log;
    error_log /var/log/nginx/hgt-web-error.log;
    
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
    
    # 微信回调接口 - 精确匹配（必须放在 location /api/ 之前）
    location = /api/auth/portal {
        # ✅ 修正：代理到后端实际路径
        proxy_pass BACKEND_URL_PLACEHOLDER/api/v1/auth/portal;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        
        # 微信验证超时设置（微信服务器可能较慢）
        proxy_connect_timeout 5s;
        proxy_read_timeout 10s;
        proxy_send_timeout 10s;
    }
    
    # API代理到后端服务
    location /api/ {
        # ✅ 如果请求已经包含 /v1/，直接代理（避免重复 rewrite）
        location ~ ^/api/v1/ {
            proxy_pass BACKEND_URL_PLACEHOLDER;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
            
            # 超时设置
            proxy_connect_timeout 60s;
            proxy_send_timeout 60s;
            proxy_read_timeout 60s;
            
            # 支持CORS
            add_header Access-Control-Allow-Origin * always;
            add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
            add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
            
            # 处理OPTIONS预检请求
            if (\$request_method = 'OPTIONS') {
                add_header Access-Control-Allow-Origin * always;
                add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
                add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
                add_header Access-Control-Max-Age 1728000;
                add_header Content-Type 'text/plain; charset=utf-8';
                add_header Content-Length 0;
                return 204;
            }
        }
        
        # ✅ 对于其他 /api/ 路径，添加 /v1/ 前缀
        rewrite ^/api/(.*)$ /api/v1/\$1 break;
        proxy_pass BACKEND_URL_PLACEHOLDER;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        
        # 超时设置
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
        
        # 支持CORS
        add_header Access-Control-Allow-Origin * always;
        add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
        add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
        
        # 处理OPTIONS预检请求
        if (\$request_method = 'OPTIONS') {
            add_header Access-Control-Allow-Origin * always;
            add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
            add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
            add_header Access-Control-Max-Age 1728000;
            add_header Content-Type 'text/plain; charset=utf-8';
            add_header Content-Length 0;
            return 204;
        }
    }
    
    # WebSocket代理到后端服务
    location /ws/ {
        proxy_pass BACKEND_URL_PLACEHOLDER/ws/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        
        # WebSocket超时设置
        proxy_read_timeout 86400;
        proxy_send_timeout 86400;
        
        # 支持CORS
        add_header Access-Control-Allow-Origin * always;
        add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
        add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
    }
    
    # 处理 Vue Router 的 history 模式（必须在最后）
    location / {
        try_files \$uri \$uri/ /index.html;
    }
    
    # 安全头
    add_header X-Frame-Options 'SAMEORIGIN' always;
    add_header X-Content-Type-Options 'nosniff' always;
    add_header X-XSS-Protection '1; mode=block' always;
    add_header Strict-Transport-Security 'max-age=31536000; includeSubDomains' always;
}
NGINX_EOF
else
    # 仅HTTP配置
    cat > "\$NGINX_CONFIG" << 'NGINX_EOF'
server {
    listen 80;
    server_name SERVER_NAME_PLACEHOLDER www.zhichang35plus.com zhichang35plus.com;
    
    root REMOTE_DIR_PLACEHOLDER/current;
    index index.html;
    
    # 日志配置
    access_log /var/log/nginx/hgt-web-access.log;
    error_log /var/log/nginx/hgt-web-error.log;
    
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
    
    # 微信回调接口 - 精确匹配（必须放在 location /api/ 之前）
    location = /api/auth/portal {
        # ✅ 修正：代理到后端实际路径
        proxy_pass BACKEND_URL_PLACEHOLDER/api/v1/auth/portal;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        
        # 微信验证超时设置（微信服务器可能较慢）
        proxy_connect_timeout 5s;
        proxy_read_timeout 10s;
        proxy_send_timeout 10s;
    }
    
    # API代理到后端服务
    location /api/ {
        # ✅ 如果请求已经包含 /v1/，直接代理（避免重复 rewrite）
        location ~ ^/api/v1/ {
            proxy_pass BACKEND_URL_PLACEHOLDER;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
            
            # 超时设置
            proxy_connect_timeout 60s;
            proxy_send_timeout 60s;
            proxy_read_timeout 60s;
            
            # 支持CORS
            add_header Access-Control-Allow-Origin * always;
            add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
            add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
            
            # 处理OPTIONS预检请求
            if (\$request_method = 'OPTIONS') {
                add_header Access-Control-Allow-Origin * always;
                add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
                add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
                add_header Access-Control-Max-Age 1728000;
                add_header Content-Type 'text/plain; charset=utf-8';
                add_header Content-Length 0;
                return 204;
            }
        }
        
        # ✅ 对于其他 /api/ 路径，添加 /v1/ 前缀
        rewrite ^/api/(.*)$ /api/v1/\$1 break;
        proxy_pass BACKEND_URL_PLACEHOLDER;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        
        # 超时设置
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
        
        # 支持CORS
        add_header Access-Control-Allow-Origin * always;
        add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
        add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
        
        # 处理OPTIONS预检请求
        if (\$request_method = 'OPTIONS') {
            add_header Access-Control-Allow-Origin * always;
            add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
            add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
            add_header Access-Control-Max-Age 1728000;
            add_header Content-Type 'text/plain; charset=utf-8';
            add_header Content-Length 0;
            return 204;
        }
    }
    
    # WebSocket代理到后端服务
    location /ws/ {
        proxy_pass BACKEND_URL_PLACEHOLDER/ws/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        
        # WebSocket超时设置
        proxy_read_timeout 86400;
        proxy_send_timeout 86400;
        
        # 支持CORS
        add_header Access-Control-Allow-Origin * always;
        add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS' always;
        add_header Access-Control-Allow-Headers 'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization' always;
    }
    
    # 处理 Vue Router 的 history 模式（必须在最后）
    location / {
        try_files \$uri \$uri/ /index.html;
    }
    
    # 安全头
    add_header X-Frame-Options 'SAMEORIGIN' always;
    add_header X-Content-Type-Options 'nosniff' always;
    add_header X-XSS-Protection '1; mode=block' always;
}
NGINX_EOF
fi

# 替换占位符（使用不同的分隔符避免路径中的/冲突）
sed -i "s|SERVER_NAME_PLACEHOLDER|\$SERVER_NAME|g" "\$NGINX_CONFIG"
sed -i "s|REMOTE_DIR_PLACEHOLDER|\$REMOTE_DIR|g" "\$NGINX_CONFIG"
sed -i "s|BACKEND_URL_PLACEHOLDER|\$BACKEND_URL|g" "\$NGINX_CONFIG"

# 测试配置
if nginx -t; then
    echo "✅ Nginx配置验证通过"
    
    # 检查Nginx是否在运行
    if systemctl is-active --quiet nginx; then
        # 如果正在运行，尝试重新加载配置
        if systemctl reload nginx; then
            echo "✅ Nginx配置已重新加载"
        else
            echo "⚠️  Nginx重新加载失败，尝试重启..."
            systemctl restart nginx || {
                echo "❌ Nginx重启失败"
                echo "=== Nginx状态 ==="
                systemctl status nginx --no-pager || true
                echo "=== Nginx错误日志 ==="
                tail -20 /var/log/nginx/error.log 2>/dev/null || true
                exit 1
            }
            echo "✅ Nginx已重启"
        fi
    else
        # 如果未运行，启动Nginx
        echo "启动Nginx服务..."
        if systemctl start nginx; then
            echo "✅ Nginx已启动"
            # 确保开机自启
            systemctl enable nginx || true
        else
            echo "❌ Nginx启动失败"
            echo "=== Nginx状态 ==="
            systemctl status nginx --no-pager || true
            echo "=== Nginx错误日志 ==="
            tail -20 /var/log/nginx/error.log 2>/dev/null || true
            echo "=== 检查端口占用 ==="
            netstat -tlnp | grep :80 || ss -tlnp | grep :80 || true
            exit 1
        fi
    fi
else
    echo "❌ Nginx配置错误，请检查配置"
    nginx -t
    exit 1
fi
EOS
    log_info "✅ Nginx配置完成"
}

# 7. 验证部署
verify_deployment() {
    if [[ "$SKIP_DEPLOY" == "true" ]]; then
        VERIFY_DURATION=0
        VERIFY_STATUS="SKIPPED"
        return
    fi
    
    local verify_start=$(date +%s)
    log_step "7. 验证部署..."
    
    # 检查文件
    ssh -o StrictHostKeyChecking=no "$USER@$HOST" bash <<EOS
echo "=== 文件结构 ==="
ls -la "$REMOTE_DIR/current/" | head -10
echo ""
echo "=== 文件大小 ==="
du -sh "$REMOTE_DIR/current/"
echo ""
echo "=== Nginx状态 ==="
systemctl status nginx --no-pager | head -5
EOS
    
    # 测试HTTP/HTTPS访问
    log_info "测试前端访问..."
    
    # 首先尝试HTTPS访问（生产环境通常使用HTTPS）
    HTTPS_CODE=$(curl -s -o /dev/null -w "%{http_code}" "https://www.zhichang35plus.com/" 2>/dev/null || echo "000")
    if [[ "$HTTPS_CODE" == "200" ]] || [[ "$HTTPS_CODE" == "304" ]]; then
        log_info "✅ HTTPS访问正常 (状态码: $HTTPS_CODE)"
        VERIFY_STATUS="SUCCESS"
    else
        # 如果HTTPS失败，尝试HTTP访问
        log_info "HTTPS访问失败，尝试HTTP访问..."
        HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "http://$HOST/" 2>/dev/null || echo "000")
        
        # HTTP返回200/304表示成功，301/302表示重定向到HTTPS（也是正常的）
        if [[ "$HTTP_CODE" == "200" ]] || [[ "$HTTP_CODE" == "304" ]] || [[ "$HTTP_CODE" == "301" ]] || [[ "$HTTP_CODE" == "302" ]]; then
            log_info "✅ HTTP访问正常 (状态码: $HTTP_CODE)"
            if [[ "$HTTP_CODE" == "301" ]] || [[ "$HTTP_CODE" == "302" ]]; then
                log_info "   注意: HTTP重定向到HTTPS，这是正常的安全配置"
            fi
            VERIFY_STATUS="SUCCESS"
        else
            log_warn "⚠️  HTTP/HTTPS访问异常 (HTTP: $HTTP_CODE, HTTPS: $HTTPS_CODE)"
            VERIFY_STATUS="FAILED"
        fi
    fi
    
    log_info "✅ 部署验证完成"
    
    local verify_end=$(date +%s)
    VERIFY_DURATION=$((verify_end - verify_start))
}

# 8. 回滚功能
rollback() {
    log_step "回滚到上一个版本..."
    
    ssh -o StrictHostKeyChecking=no "$USER@$HOST" bash <<EOS
set -euo pipefail

cd "$REMOTE_DIR"

# 查找最新的备份
LATEST_BACKUP=\$(ls -dt backup-* 2>/dev/null | head -1)

if [[ -z "\$LATEST_BACKUP" ]]; then
    echo "❌ 未找到备份，无法回滚"
    exit 1
fi

echo "找到备份: \$LATEST_BACKUP"

# 备份当前版本
if [[ -d "current" ]]; then
    CURRENT_BACKUP="backup-before-rollback-\$(date +%Y%m%d-%H%M%S)"
    mv current "\$CURRENT_BACKUP"
    echo "✅ 已备份当前版本: \$CURRENT_BACKUP"
fi

# 恢复备份
mv "\$LATEST_BACKUP" current
echo "✅ 已回滚到: \$LATEST_BACKUP"

# 重新加载Nginx
systemctl reload nginx || systemctl restart nginx
echo "✅ Nginx已重新加载"
EOS
    
    log_info "✅ 回滚完成"
}

# 记录部署信息到数据库
record_deploy_info() {
    local status="$1"  # SUCCESS, FAILED, ROLLBACK
    local error_msg="${2:-}"
    
    # 计算部署耗时
    local deploy_end_time=$(date +%s)
    local deploy_duration=$((deploy_end_time - DEPLOY_START_TIME))
    
    # 获取dist目录大小（通过SSH）
    local dist_size=$(ssh -o StrictHostKeyChecking=no "$USER@$HOST" "du -sb '$REMOTE_DIR/current' 2>/dev/null | cut -f1 || echo '0'")
    
    # 获取完整Git提交哈希
    local git_commit_full=$(git rev-parse HEAD 2>/dev/null || echo "unknown")
    
    # 获取Node.js版本
    local node_version=$(node -v 2>/dev/null || echo "unknown")
    
    # 获取构建包大小（本地，如果文件存在）
    local package_size=0
    if [[ -n "${PACKAGE_NAME:-}" ]] && [[ -f "$PACKAGE_NAME" ]]; then
        package_size=$(stat -f%z "$PACKAGE_NAME" 2>/dev/null || stat -c%s "$PACKAGE_NAME" 2>/dev/null || echo "0")
    fi
    
    # 转义JSON字符串值（处理特殊字符）
    escape_json_string() {
        echo "$1" | sed 's/\\/\\\\/g' | sed 's/"/\\"/g' | sed 's/\$/\\$/g' | sed 's/`/\\`/g' | sed 's/\n/\\n/g' | sed 's/\r/\\r/g' | sed 's/\t/\\t/g'
    }
    
    # 构建部署日志JSON（确保所有值都是数字或字符串）
    local deploy_log_json=$(cat <<EOF
{
  "steps": [
    {"step": "环境检查", "duration": ${ENV_CHECK_DURATION:-0}, "status": "SUCCESS"},
    {"step": "安装依赖", "duration": ${INSTALL_DURATION:-0}, "status": "SUCCESS"},
    {"step": "构建项目", "duration": ${BUILD_DURATION:-0}, "status": "SUCCESS"},
    {"step": "上传文件", "duration": ${UPLOAD_DURATION:-0}, "status": "SUCCESS"},
    {"step": "部署验证", "duration": ${VERIFY_DURATION:-0}, "status": "${VERIFY_STATUS:-UNKNOWN}"}
  ]
}
EOF
)
    
    # 验证 deploy_log_json 是否为有效的JSON（如果系统有jq工具）
    if command -v jq >/dev/null 2>&1; then
        if ! echo "$deploy_log_json" | jq . >/dev/null 2>&1; then
            log_warn "⚠️  deploy_log_json 不是有效的JSON，使用默认值"
            deploy_log_json='{"steps":[]}'
        fi
    fi
    
    # 获取本机IP地址和主机名
    local local_machine_ip=""
    local local_machine_hostname=""
    
    # 优先获取公网IP地址
    log_info "正在获取公网IP地址..."
    if command -v curl >/dev/null 2>&1; then
        # 尝试多个公网IP查询服务
        local_machine_ip=$(curl -s --max-time 5 ifconfig.me 2>/dev/null | tr -d '\r\n' || echo "")
        if [ -z "$local_machine_ip" ] || [[ ! "$local_machine_ip" =~ ^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$ ]]; then
            local_machine_ip=$(curl -s --max-time 5 ipinfo.io/ip 2>/dev/null | tr -d '\r\n' || echo "")
        fi
        if [ -z "$local_machine_ip" ] || [[ ! "$local_machine_ip" =~ ^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$ ]]; then
            local_machine_ip=$(curl -s --max-time 5 icanhazip.com 2>/dev/null | tr -d '\r\n' || echo "")
        fi
        if [ -z "$local_machine_ip" ] || [[ ! "$local_machine_ip" =~ ^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$ ]]; then
            local_machine_ip=$(curl -s --max-time 5 api.ipify.org 2>/dev/null | tr -d '\r\n' || echo "")
        fi
    fi
    
    # 如果公网IP获取失败，回退到内网IP
    if [ -z "$local_machine_ip" ] || [[ ! "$local_machine_ip" =~ ^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$ ]]; then
        log_warn "⚠️  公网IP获取失败，尝试获取内网IP..."
        if command -v ip >/dev/null 2>&1; then
            # Linux系统
            local_machine_ip=$(ip route get 8.8.8.8 2>/dev/null | grep -oP 'src \K\S+' | head -1 || echo "")
        elif command -v ifconfig >/dev/null 2>&1; then
            # macOS/Unix系统
            local_machine_ip=$(ifconfig | grep -Eo 'inet (addr:)?([0-9]*\.){3}[0-9]*' | grep -Eo '([0-9]*\.){3}[0-9]*' | grep -v '127.0.0.1' | head -1 || echo "")
        fi
        
        # 如果获取失败，尝试其他方法
        if [ -z "$local_machine_ip" ]; then
            # 尝试通过hostname -I获取（Linux）
            local_machine_ip=$(hostname -I 2>/dev/null | awk '{print $1}' || echo "")
        fi
        if [ -z "$local_machine_ip" ]; then
            # 尝试通过hostname获取（macOS）
            local_machine_ip=$(hostname 2>/dev/null | xargs getent hosts 2>/dev/null | awk '{print $1}' | head -1 || echo "")
        fi
    fi
    
    if [ -z "$local_machine_ip" ] || [[ ! "$local_machine_ip" =~ ^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$ ]]; then
        log_warn "⚠️  无法获取IP地址，使用unknown"
        local_machine_ip="unknown"
    else
        log_info "✅ 获取到IP地址: $local_machine_ip"
    fi
    
    # 获取本机主机名
    local_machine_hostname=$(hostname 2>/dev/null || echo "unknown")
    
    # 获取本机操作系统信息
    local local_machine_os="unknown"
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS系统
        local os_name=$(sw_vers -productName 2>/dev/null || echo "macOS")
        local os_version=$(sw_vers -productVersion 2>/dev/null || echo "")
        local kernel_name=$(uname -s 2>/dev/null || echo "Darwin")
        if [ -n "$os_version" ]; then
            local_machine_os="$os_name $os_version ($kernel_name)"
        else
            local_machine_os="$os_name ($kernel_name)"
        fi
    elif [[ "$OSTYPE" == "linux-gnu"* ]] || [[ "$OSTYPE" == "linux"* ]]; then
        # Linux系统
        if [ -f /etc/os-release ]; then
            local os_pretty_name=$(grep PRETTY_NAME /etc/os-release 2>/dev/null | cut -d'"' -f2 || echo "")
            local kernel_name=$(uname -s 2>/dev/null || echo "Linux")
            if [ -n "$os_pretty_name" ]; then
                local_machine_os="$os_pretty_name ($kernel_name)"
            else
                local_machine_os="Linux ($kernel_name)"
            fi
        else
            local kernel_name=$(uname -s 2>/dev/null || echo "Linux")
            local kernel_release=$(uname -r 2>/dev/null || echo "")
            if [ -n "$kernel_release" ]; then
                local_machine_os="Linux $kernel_release ($kernel_name)"
            else
                local_machine_os="Linux ($kernel_name)"
            fi
        fi
    elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "win32" ]]; then
        # Windows系统（Git Bash）
        local_machine_os="Windows ($(uname -s 2>/dev/null || echo "Windows"))"
    else
        # 其他系统
        local_machine_os="$(uname -s 2>/dev/null || echo "Unknown") $(uname -r 2>/dev/null || echo "")"
    fi
    
    log_info "✅ 获取到操作系统信息: $local_machine_os"
    
    # 获取时间字符串（后端期望格式：yyyy-MM-dd HH:mm:ss，使用服务器本地时间）
    # 注意：使用服务器本地时间而不是UTC时间，避免时区转换问题
    # Unix时间戳是UTC的，在服务器上格式化会使用服务器时区
    local deploy_start_time_str=$(ssh -o StrictHostKeyChecking=no "$USER@$HOST" "date -d @$DEPLOY_START_TIME '+%Y-%m-%d %H:%M:%S' 2>/dev/null" || ssh -o StrictHostKeyChecking=no "$USER@$HOST" "date '+%Y-%m-%d %H:%M:%S'")
    local deploy_end_time_str=$(ssh -o StrictHostKeyChecking=no "$USER@$HOST" "date '+%Y-%m-%d %H:%M:%S'")
    local health_check_time_str=$(ssh -o StrictHostKeyChecking=no "$USER@$HOST" "date '+%Y-%m-%d %H:%M:%S'")
    
    # 清理时间字符串（移除可能的换行符和特殊字符）
    # 注意：在字符类中，- 必须放在开头或结尾以避免被解释为范围操作符
    deploy_start_time_str=$(echo "$deploy_start_time_str" | tr -d '\r\n' | sed 's/[^-0-9: ]//g')
    deploy_end_time_str=$(echo "$deploy_end_time_str" | tr -d '\r\n' | sed 's/[^-0-9: ]//g')
    health_check_time_str=$(echo "$health_check_time_str" | tr -d '\r\n' | sed 's/[^-0-9: ]//g')
    
    # 转义所有字符串变量
    local escaped_deploy_version=$(escape_json_string "$DEPLOY_VERSION")
    local escaped_build_number=$(escape_json_string "$BUILD_NUMBER")
    local escaped_git_commit=$(escape_json_string "$GIT_COMMIT")
    local escaped_git_commit_full=$(escape_json_string "$git_commit_full")
    local escaped_git_branch=$(escape_json_string "$GIT_BRANCH")
    local escaped_jar_file_name=$(escape_json_string "${PACKAGE_NAME:-frontend-deploy.tar.gz}")
    local escaped_node_version=$(escape_json_string "$node_version")
    local escaped_deploy_user=$(escape_json_string "$USER")
    local escaped_deploy_host=$(escape_json_string "$HOST")
    local escaped_local_machine_ip=$(escape_json_string "$local_machine_ip")
    local escaped_local_machine_hostname=$(escape_json_string "$local_machine_hostname")
    local escaped_local_machine_os=$(escape_json_string "$local_machine_os")
    local escaped_deploy_type=$(escape_json_string "FRONTEND")
    local escaped_deploy_status=$(escape_json_string "$status")
    local escaped_health_check_status=$(escape_json_string "${VERIFY_STATUS:-UNKNOWN}")
    local escaped_deploy_start_time=$(escape_json_string "$deploy_start_time_str")
    local escaped_deploy_end_time=$(escape_json_string "$deploy_end_time_str")
    local escaped_health_check_time=$(escape_json_string "$health_check_time_str")
    local escaped_error_msg=$(echo "$error_msg" | sed 's/\\/\\\\/g' | sed 's/"/\\"/g' | tr '\n' ' ' | head -c 1000)
    
    # 验证并清理 deploy_log_json（确保是有效的JSON）
    if command -v jq >/dev/null 2>&1; then
        if ! echo "$deploy_log_json" | jq . >/dev/null 2>&1; then
            log_warn "⚠️  deploy_log_json 不是有效的JSON，使用默认值"
            deploy_log_json='{"steps":[]}'
        else
            # 使用jq压缩JSON，移除多余空格和换行
            deploy_log_json=$(echo "$deploy_log_json" | jq -c . 2>/dev/null || echo "$deploy_log_json")
        fi
    else
        # 如果没有jq，至少移除多余的空白字符
        deploy_log_json=$(echo "$deploy_log_json" | tr -d '\n\r' | sed 's/[[:space:]]\+/ /g')
    fi
    
    # 构建请求体（前端部署类型，使用已转义的变量）
    local request_body=$(cat <<EOF
{
  "deployVersion": "$escaped_deploy_version",
  "buildNumber": "$escaped_build_number",
  "gitCommit": "$escaped_git_commit",
  "gitCommitFull": "$escaped_git_commit_full",
  "gitBranch": "$escaped_git_branch",
  "jarFileName": "$escaped_jar_file_name",
  "jarFileSize": $package_size,
  "springProfile": "frontend",
  "javaVersion": "$escaped_node_version",
  "deployUser": "$escaped_deploy_user",
  "deployHost": "$escaped_deploy_host",
  "localMachineIp": "$escaped_local_machine_ip",
  "localMachineHostname": "$escaped_local_machine_hostname",
  "localMachineOs": "$escaped_local_machine_os",
  "deployType": "$escaped_deploy_type",
  "deployStatus": "$escaped_deploy_status",
  "deployStartTime": "$escaped_deploy_start_time",
  "deployEndTime": "$escaped_deploy_end_time",
  "deployDuration": $deploy_duration,
  "healthCheckStatus": "$escaped_health_check_status",
  "healthCheckTime": "$escaped_health_check_time",
  "deployLog": $deploy_log_json,
  "errorMessage": "$escaped_error_msg",
  "remark": "前端自动部署记录"
}
EOF
)
    
    # 验证最终JSON格式（如果系统有jq工具）
    if command -v jq >/dev/null 2>&1; then
        if ! echo "$request_body" | jq . >/dev/null 2>&1; then
            log_error "❌ 构建的JSON格式无效，无法发送部署记录"
            log_error "JSON内容预览: $(echo "$request_body" | head -c 500)"
            return 1
        fi
        # 使用jq重新格式化JSON，确保格式正确
        request_body=$(echo "$request_body" | jq -c . 2>/dev/null || echo "$request_body")
    fi
    
    # ✅ 使用127.0.0.1:8080调用API记录部署信息（在远程服务器上执行，避免301重定向）
    local api_url="http://127.0.0.1:8080/api/v1/admin/deploy/record/internal"
    
    # 尝试调用API（最多重试5次，每次间隔10秒，因为服务可能还在启动中）
    local retry_count=0
    local max_retries=5
    local retry_delay=10
    
    log_info "尝试记录部署信息到数据库: $api_url (在远程服务器上执行)"
    
    # 调试：输出请求体（仅在第一次尝试时）
    if [ $retry_count -eq 0 ]; then
        log_info "请求体预览（前500字符）: $(echo "$request_body" | head -c 500)"
        # 验证JSON格式（如果有jq工具）
        if command -v jq >/dev/null 2>&1; then
            if ! echo "$request_body" | jq . >/dev/null 2>&1; then
                log_warn "⚠️  请求体JSON格式验证失败"
                log_warn "JSON验证错误: $(echo "$request_body" | jq . 2>&1 | head -5)"
            else
                log_info "✅ 请求体JSON格式验证通过"
            fi
        fi
    fi
    
    while [ $retry_count -lt $max_retries ]; do
        # ✅ 在远程服务器上执行curl命令（通过SSH），使用127.0.0.1避免301重定向
        # 使用base64编码传递JSON请求体，避免bash解析问题
        local request_body_encoded=$(echo -n "$request_body" | base64 -w 0 2>/dev/null || echo -n "$request_body" | base64 | tr -d '\n')
        
        local curl_result=$(ssh -o StrictHostKeyChecking=no "$USER@$HOST" bash -se <<'EOS' "$api_url" "$request_body_encoded"
set -euo pipefail
api_url="$1"
request_body_encoded="$2"

# 解码JSON请求体（兼容Linux和macOS的base64命令）
request_body=$(echo -n "$request_body_encoded" | base64 -d 2>/dev/null || echo -n "$request_body_encoded" | base64 -D 2>/dev/null || echo "$request_body_encoded")

# 使用临时文件分别存储响应体和HTTP状态码
temp_output=$(mktemp)
temp_http_code_file=$(mktemp)
temp_stderr=$(mktemp)

# 执行curl：响应体写入文件，HTTP状态码写入另一个文件
curl -s -X POST "$api_url" \
  -H "Content-Type: application/json" \
  -d "$request_body" \
  -w "%{http_code}" \
  -o "$temp_output" \
  > "$temp_http_code_file" \
  2>"$temp_stderr"
curl_exit=$?

# 读取HTTP状态码和响应体
if [ -f "$temp_http_code_file" ]; then
  http_code=$(cat "$temp_http_code_file" | tr -d '\r\n' || echo "")
else
  http_code=""
fi
if [ -f "$temp_output" ]; then
  response_body=$(cat "$temp_output" || echo "")
else
  response_body=""
fi

# 清理临时文件
rm -f "$temp_output" "$temp_http_code_file" "$temp_stderr"

# 输出结果（格式：curl_exit|http_code|response_body）
echo "${curl_exit}|${http_code}|${response_body}"
EOS
)
        
        # 解析SSH执行结果
        local curl_exit=$(echo "$curl_result" | cut -d'|' -f1)
        local http_code=$(echo "$curl_result" | cut -d'|' -f2)
        local response_body=$(echo "$curl_result" | cut -d'|' -f3-)
        
        # 检查是否成功（curl退出码为0且HTTP状态码为2xx）
        if [ "$curl_exit" = "0" ] && [[ "$http_code" =~ ^2[0-9][0-9]$ ]]; then
            # 检查响应内容，确认业务逻辑是否成功
            if echo "$response_body" | grep -q '"code":200'; then
                log_info "✅ 部署记录已保存到数据库 (HTTP $http_code)"
                return 0
            elif echo "$response_body" | grep -q '"code":500'; then
                # HTTP 200但业务逻辑失败（如唯一约束冲突），不重试
                local error_msg=$(echo "$response_body" | grep -o '"message":"[^"]*' | sed 's/"message":"//' | head -c 150)
                log_warn "⚠️  部署记录创建失败: $error_msg"
                log_warn "   响应内容: $(echo "$response_body" | head -c 200)"
                return 1
            else
                # HTTP 200但无法确定业务状态，认为成功
                log_info "✅ 部署记录已保存到数据库 (HTTP $http_code)"
                return 0
            fi
        else
            retry_count=$((retry_count + 1))
            if [ $retry_count -lt $max_retries ]; then
                log_warn "部署记录API调用失败 (退出码: ${curl_exit:-N/A}, HTTP: ${http_code:-N/A})，${retry_count}/${max_retries}，${retry_delay}秒后重试..."
                if [ -n "$response_body" ]; then
                    log_warn "响应内容: $(echo "$response_body" | head -c 200)"
                fi
                sleep $retry_delay
            else
                # 最后一次重试失败，记录详细错误
                log_warn "⚠️  部署记录API调用失败，已重试${max_retries}次，跳过记录"
                log_warn "   最后错误: 退出码=${curl_exit:-N/A}, HTTP=${http_code:-N/A}"
                if [ -n "$response_body" ]; then
                    log_warn "   响应内容: $(echo "$response_body" | head -c 200)"
                fi
            fi
        fi
    done
    
    log_warn "⚠️  部署记录API调用失败，已重试${max_retries}次，跳过记录"
    log_warn "   最后错误: 退出码=$curl_exit, HTTP=${http_code:-N/A}"
    if [ -n "${response_body:-}" ]; then
        log_warn "   响应内容: $(echo "$response_body" | head -c 200)"
    fi
    return 1
}

# 主函数
main() {
    # 检查是否有回滚参数
    if [[ "${1:-}" == "rollback" ]]; then
        ROLLBACK_START_TIME=$(date +%s)
        rollback
        ROLLBACK_END_TIME=$(date +%s)
        ROLLBACK_DURATION=$((ROLLBACK_END_TIME - ROLLBACK_START_TIME))
        
        # 记录回滚信息
        DEPLOY_VERSION="rollback-$(date +%Y%m%d%H%M%S)"
        BUILD_NUMBER="rollback"
        GIT_COMMIT=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
        GIT_BRANCH=$(git branch --show-current 2>/dev/null || echo "unknown")
        DEPLOY_START_TIME=$ROLLBACK_START_TIME
        VERIFY_STATUS="SUCCESS"
        record_deploy_info "ROLLBACK" "前端回滚操作"
        return
    fi
    
    # 记录开始时间
    DEPLOY_START_TIME=$(date +%s)
    DEPLOY_START=$DEPLOY_START_TIME
    
    # 初始化部署信息
    init_deploy_info
    
    # 执行部署流程
    local deploy_failed=false
    local error_message=""
    
    # 使用set -e捕获错误，但通过||处理每个步骤
    set +e  # 暂时禁用自动退出
    
    check_local_env || { deploy_failed=true; error_message="本地环境检查失败"; }
    install_dependencies || { deploy_failed=true; error_message="依赖安装失败"; }
    build_project || { deploy_failed=true; error_message="项目构建失败"; }
    check_remote_env || { deploy_failed=true; error_message="远程环境检查失败"; }
    deploy_to_server || { deploy_failed=true; error_message="服务器部署失败"; }
    configure_nginx || { deploy_failed=true; error_message="Nginx配置失败"; }
    verify_deployment || { deploy_failed=true; error_message="部署验证失败"; }
    
    set -e  # 恢复自动退出
    
    # 计算部署耗时
    DEPLOY_END=$(date +%s)
    DEPLOY_DURATION=$((DEPLOY_END - DEPLOY_START))
    
    # 记录部署信息
    if [[ "$deploy_failed" == "true" ]]; then
        record_deploy_info "FAILED" "$error_message"
        log_error ""
        log_error "=========================================="
        log_error "❌ 部署失败！"
        log_error "=========================================="
        log_error "错误信息: $error_message"
        exit 1
    else
        record_deploy_info "SUCCESS" ""
        log_info ""
        log_info "=========================================="
        log_info "🎉 部署完成！"
        log_info "=========================================="
        log_info "访问地址: http://$HOST"
        log_info "后端API: $BACKEND_URL"
        log_info "部署目录: $REMOTE_DIR/current"
        log_info "部署耗时: ${DEPLOY_DURATION}秒"
        log_info ""
        log_info "📋 后续操作:"
        log_info "  1. 检查网站是否正常访问"
        log_info "  2. 检查浏览器控制台是否有错误"
        log_info "  3. 查看Nginx日志: tail -f /var/log/nginx/hgt-web-error.log"
        log_info ""
        log_info "🔄 回滚操作:"
        log_info "  bash $0 --host $HOST rollback"
        log_info "  或: ssh $USER@$HOST 'cd $REMOTE_DIR && ls -dt backup-* | head -1'"
    fi
}

# 执行主函数（传递所有参数）
main "$@"
