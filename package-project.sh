#!/bin/bash

# 项目打包脚本 - 排除临时文件
# 使用方法: ./package-project.sh [打包类型]
# 打包类型: source (源代码) 或 dist (构建后的文件)，默认为 source

PACKAGE_TYPE=${1:-source}
PROJECT_NAME="hgt-web"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
PACKAGE_NAME="${PROJECT_NAME}_${PACKAGE_TYPE}_${TIMESTAMP}"

# 保存项目根目录
PROJECT_ROOT=$(pwd)

echo "开始打包项目: ${PROJECT_NAME}"
echo "打包类型: ${PACKAGE_TYPE}"

# 创建临时打包目录
TEMP_DIR=$(mktemp -d)
PACKAGE_DIR="${TEMP_DIR}/${PROJECT_NAME}"

mkdir -p "${PACKAGE_DIR}"

if [ "$PACKAGE_TYPE" = "dist" ]; then
    # 只打包构建后的文件
    echo "打包构建后的文件 (dist 目录)..."
    
    if [ ! -d "dist" ]; then
        echo "错误: dist 目录不存在，请先运行 npm run build"
        exit 1
    fi
    
    cp -r dist "${PACKAGE_DIR}/"
    echo "✓ 已复制 dist 目录"
    
else
    # 打包源代码（排除临时文件）
    echo "打包源代码（排除临时文件）..."
    
    # 复制所有文件，但排除不需要的目录和文件
    rsync -av --progress \
        --exclude='node_modules' \
        --exclude='dist' \
        --exclude='dist-ssr' \
        --exclude='coverage' \
        --exclude='logs' \
        --exclude='.DS_Store' \
        --exclude='*.log' \
        --exclude='npm-debug.log*' \
        --exclude='yarn-debug.log*' \
        --exclude='yarn-error.log*' \
        --exclude='pnpm-debug.log*' \
        --exclude='lerna-debug.log*' \
        --exclude='*.local' \
        --exclude='.vscode' \
        --exclude='.idea' \
        --exclude='*.suo' \
        --exclude='*.ntvs*' \
        --exclude='*.njsproj' \
        --exclude='*.sln' \
        --exclude='*.sw?' \
        --exclude='*.tsbuildinfo' \
        --exclude='cypress/videos' \
        --exclude='cypress/screenshots' \
        --exclude='.git' \
        --exclude='package-project.sh' \
        --exclude='*.zip' \
        --exclude='*.tar.gz' \
        ./ "${PACKAGE_DIR}/"
    
    echo "✓ 源代码已复制"
fi

# 创建压缩包
cd "${TEMP_DIR}"
echo "正在创建压缩包..."
zip -r "${PACKAGE_NAME}.zip" "${PROJECT_NAME}" > /dev/null

# 移动到项目根目录
mv "${PACKAGE_NAME}.zip" "${PROJECT_ROOT}/"
cd "${PROJECT_ROOT}"

# 清理临时目录
rm -rf "${TEMP_DIR}"

echo ""
echo "✓ 打包完成！"
echo "✓ 压缩包位置: ${PROJECT_ROOT}/${PACKAGE_NAME}.zip"
echo "✓ 文件大小: $(du -h ${PROJECT_ROOT}/${PACKAGE_NAME}.zip | cut -f1)"

