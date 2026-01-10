#!/bin/bash

# Git Hooks 安装脚本
# 自动安装 commit-msg 和 pre-commit hooks

set -e

# 获取脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

echo "📦 安装 Git Hooks..."
echo "项目根目录: $PROJECT_ROOT"

# 进入项目根目录
cd "$PROJECT_ROOT"

# 创建 hooks 目录（如果不存在）
GIT_HOOKS_DIR=".git/hooks"
if [ ! -d "$GIT_HOOKS_DIR" ]; then
    echo "创建 .git/hooks 目录..."
    mkdir -p "$GIT_HOOKS_DIR"
fi

# 安装 commit-msg hook
echo "安装 commit-msg hook..."
cp "$SCRIPT_DIR/commit-msg-check.sh" "$GIT_HOOKS_DIR/commit-msg"
chmod +x "$GIT_HOOKS_DIR/commit-msg"
echo "✅ commit-msg hook 安装完成"

# 安装 pre-commit hook
echo "安装 pre-commit hook..."
cp "$SCRIPT_DIR/pre-commit-check.sh" "$GIT_HOOKS_DIR/pre-commit"
chmod +x "$GIT_HOOKS_DIR/pre-commit"
echo "✅ pre-commit hook 安装完成"

# 配置 Git 提交模板
echo "配置 Git 提交模板..."
if [ -f ".gitmessage" ]; then
    git config commit.template .gitmessage
    echo "✅ Git 提交模板配置完成"
else
    echo "⚠️  警告: .gitmessage 文件不存在，跳过模板配置"
fi

echo ""
echo "🎉 Git Hooks 安装完成！"
echo ""
echo "已安装的 hooks:"
echo "  - commit-msg: 检查提交信息格式"
echo "  - pre-commit: 检查提交文件"
echo ""
echo "测试方法:"
echo "  git commit -m 'test: 测试提交信息'"
echo ""

