#!/bin/bash

# Git 提交信息检查脚本
# 用于检查提交信息是否符合规范

# 获取提交信息
commit_msg=$(cat "$1")

# 提交信息格式正则表达式
# 格式: <type>(<scope>): <subject>
pattern="^(feat|fix|docs|style|refactor|perf|test|chore|ci|revert|merge)(\(.+\))?: .{1,50}$"

# 检查提交信息格式
if ! echo "$commit_msg" | head -1 | grep -qE "$pattern"; then
    echo "❌ 提交信息格式不正确！"
    echo ""
    echo "正确格式: <type>(<scope>): <subject>"
    echo ""
    echo "提交类型 (type):"
    echo "  feat:     新功能"
    echo "  fix:      Bug修复"
    echo "  docs:     文档更新"
    echo "  style:    代码格式"
    echo "  refactor: 代码重构"
    echo "  perf:     性能优化"
    echo "  test:     测试相关"
    echo "  chore:    构建/工具/依赖"
    echo "  ci:       CI/CD配置"
    echo ""
    echo "示例:"
    echo "  feat(简历): 添加教育经历\"至今\"选项"
    echo "  fix(登录): 修复token过期处理逻辑"
    echo ""
    echo "详细说明请参考: docs/提交规范.md"
    exit 1
fi

# 检查主题长度
subject=$(echo "$commit_msg" | head -1 | sed 's/.*: //')
if [ ${#subject} -gt 50 ]; then
    echo "❌ 提交主题过长（超过50个字符）"
    echo "当前长度: ${#subject}"
    echo "主题: $subject"
    exit 1
fi

echo "✅ 提交信息格式正确"
exit 0

