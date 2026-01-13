#!/bin/bash

# Git Hooks 安装脚本 - 前端项目
# 用于 hgt-web 前端项目

set -e

# 获取脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
ROOT_SCRIPTS_DIR="$PROJECT_ROOT/../scripts/git"

echo "📦 安装 Git Hooks (前端项目: hgt-web)..."
echo "项目根目录: $PROJECT_ROOT"

# 进入项目根目录
cd "$PROJECT_ROOT"

# 检查根目录的 scripts/git 是否存在
if [ ! -d "$ROOT_SCRIPTS_DIR" ]; then
    echo "❌ 错误: 找不到 scripts/git 目录"
    echo "请确保在项目根目录运行此脚本"
    exit 1
fi

# 创建 hooks 目录（如果不存在）
GIT_HOOKS_DIR=".git/hooks"
if [ ! -d "$GIT_HOOKS_DIR" ]; then
    echo "创建 .git/hooks 目录..."
    mkdir -p "$GIT_HOOKS_DIR"
fi

# 安装 commit-msg hook
echo "安装 commit-msg hook..."
cp "$ROOT_SCRIPTS_DIR/commit-msg-check.sh" "$GIT_HOOKS_DIR/commit-msg"
chmod +x "$GIT_HOOKS_DIR/commit-msg"
echo "✅ commit-msg hook 安装完成"

# 安装 pre-commit hook
echo "安装 pre-commit hook..."
cp "$ROOT_SCRIPTS_DIR/pre-commit-check.sh" "$GIT_HOOKS_DIR/pre-commit"
chmod +x "$GIT_HOOKS_DIR/pre-commit"
echo "✅ pre-commit hook 安装完成"

# 配置 Git 提交模板
echo "配置 Git 提交模板..."
GITMESSAGE_PATH="$PROJECT_ROOT/../.gitmessage"
if [ -f "$GITMESSAGE_PATH" ]; then
    git config commit.template "$GITMESSAGE_PATH"
    echo "✅ Git 提交模板配置完成"
else
    echo "⚠️  警告: .gitmessage 文件不存在，跳过模板配置"
fi

echo ""
echo "🎉 Git Hooks 安装完成！(前端项目)"
echo ""
echo "已安装的 hooks:"
echo "  - commit-msg: 检查提交信息格式"
echo "  - pre-commit: 检查提交文件"
echo ""
echo "测试方法:"
echo "  git commit -m 'feat(简历): 测试提交信息'"
echo ""

