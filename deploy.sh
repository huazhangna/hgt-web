#!/bin/bash

# 快速部署脚本 - hgt-web 前端项目
# 使用方法: ./deploy.sh [服务器IP] [选项]
#
# 开发环境信息:
#   本机IP: 171.223.116.135
#   本机主机名: Elijah-M.local
#   操作系统: macOS 15.7.3 (Darwin)
#
# 示例:
#   ./deploy.sh 124.71.237.232
#   ./deploy.sh 124.71.237.232 --skip-build
#   ./deploy.sh 124.71.237.232 rollback

set -e

# 获取脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEPLOY_SCRIPT="$SCRIPT_DIR/scripts/deploy_frontend.sh"

# 检查部署脚本是否存在
if [[ ! -f "$DEPLOY_SCRIPT" ]]; then
    echo "❌ 错误: 未找到部署脚本: $DEPLOY_SCRIPT"
    exit 1
fi

# 如果第一个参数是IP地址，则使用它作为host
if [[ -n "${1:-}" ]] && [[ "$1" =~ ^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    HOST="$1"
    shift
    exec bash "$DEPLOY_SCRIPT" --host "$HOST" "$@"
elif [[ "${1:-}" == "rollback" ]]; then
    # 回滚操作需要host参数
    if [[ -z "${HOST:-}" ]]; then
        echo "❌ 错误: 回滚操作需要指定服务器IP"
        echo "用法: ./deploy.sh <服务器IP> rollback"
        exit 1
    fi
    exec bash "$DEPLOY_SCRIPT" --host "${HOST:-}" rollback
else
    # 显示帮助信息
    echo "前端项目快速部署脚本"
    echo ""
    echo "用法:"
    echo "  ./deploy.sh <服务器IP> [选项]"
    echo ""
    echo "示例:"
    echo "  ./deploy.sh 124.71.237.232"
    echo "  ./deploy.sh 124.71.237.232 --skip-build"
    echo "  ./deploy.sh 124.71.237.232 --clean-dist"
    echo "  ./deploy.sh 124.71.237.232 --configure-nginx  # 配置Nginx"
    echo "  ./deploy.sh 124.71.237.232 rollback"
    echo ""
    echo "选项:"
    echo "  --skip-build      跳过构建步骤"
    echo "  --skip-deploy     跳过部署步骤（仅构建）"
    echo "  --clean-dist      清理本地dist目录"
    echo "  --backend-url     后端API地址（默认: http://127.0.0.1:8080）"
    echo "  --configure-nginx 配置Nginx（默认: 不修改服务器配置）"
    echo ""
    echo "详细帮助:"
    echo "  bash scripts/deploy_frontend.sh --help"
    exit 0
fi

