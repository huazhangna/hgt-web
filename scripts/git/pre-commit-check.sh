#!/bin/bash

# Git 提交前检查脚本
# 检查是否有不应该提交的文件

# 禁止提交的文件模式
forbidden_patterns=(
    "*.tar.gz"
    "*.zip"
    "*.rar"
    "*.7z"
    "node_modules/"
    "dist/"
    "*.log"
    ".DS_Store"
)

# 获取暂存的文件
staged_files=$(git diff --cached --name-only)

# 检查每个文件
for file in $staged_files; do
    for pattern in "${forbidden_patterns[@]}"; do
        if [[ "$file" == $pattern ]] || [[ "$file" =~ $pattern ]]; then
            echo "❌ 检测到禁止提交的文件: $file"
            echo ""
            echo "该文件类型不应提交到代码仓库。"
            echo "请从暂存区移除该文件："
            echo "  git reset HEAD $file"
            echo ""
            echo "如果该文件需要保留，请添加到 .gitignore"
            exit 1
        fi
    done
    
    # 检查文件大小（大于10MB）
    file_size=$(git cat-file -s ":$file" 2>/dev/null || echo "0")
    if [ "$file_size" -gt 10485760 ]; then  # 10MB = 10485760 bytes
        echo "⚠️  警告: 文件 $file 较大（>10MB）"
        echo "文件大小: $(numfmt --to=iec-i --suffix=B $file_size)"
        echo "建议使用 Git LFS 管理大文件，或确认该文件是否需要提交。"
        read -p "是否继续提交? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
done

echo "✅ 文件检查通过"
exit 0

