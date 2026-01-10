# Git Hooks 配置指南

本目录包含 Git hooks 脚本，用于自动化代码检查和提交规范验证。

---

## 📋 脚本说明

### 1. commit-msg-check.sh

**功能**: 检查提交信息是否符合规范

**检查项**:
- 提交信息格式: `<type>(<scope>): <subject>`
- 提交类型是否有效
- 主题长度是否超过50字符

**使用方法**: 配置为 `commit-msg` hook

### 2. pre-commit-check.sh

**功能**: 提交前检查文件

**检查项**:
- 禁止提交的文件类型（打包文件、日志文件等）
- 大文件检查（>10MB）

**使用方法**: 配置为 `pre-commit` hook

---

## 🔧 安装步骤

### ⚠️ 重要说明

**本项目包含两个独立的 Git 仓库**：
- **前端项目**: `hgt-web/` (独立仓库)
- **后端项目**: `recruit-sys/` (独立仓库)

**每个仓库都需要单独安装 Git Hooks！**

### 方法1: 使用项目专用安装脚本（推荐）

#### 前端项目 (hgt-web)

```bash
# 进入前端项目目录
cd hgt-web

# 运行安装脚本
bash scripts/install-git-hooks.sh
```

#### 后端项目 (recruit-sys)

```bash
# 进入后端项目目录
cd recruit-sys

# 运行安装脚本
bash scripts/install-git-hooks.sh
```

### 方法2: 手动安装

#### 前端项目

```bash
# 1. 进入前端项目目录
cd hgt-web

# 2. 创建 hooks 目录（如果不存在）
mkdir -p .git/hooks

# 3. 复制并配置 commit-msg hook
cp ../scripts/git/commit-msg-check.sh .git/hooks/commit-msg
chmod +x .git/hooks/commit-msg

# 4. 复制并配置 pre-commit hook
cp ../scripts/git/pre-commit-check.sh .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

#### 后端项目

```bash
# 1. 进入后端项目目录
cd recruit-sys

# 2. 创建 hooks 目录（如果不存在）
mkdir -p .git/hooks

# 3. 复制并配置 commit-msg hook
cp ../scripts/git/commit-msg-check.sh .git/hooks/commit-msg
chmod +x .git/hooks/commit-msg

# 4. 复制并配置 pre-commit hook
cp ../scripts/git/pre-commit-check.sh .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

---

## ⚙️ 配置 Git 提交模板

```bash
# 设置提交模板
git config commit.template .gitmessage

# 全局设置（可选）
git config --global commit.template .gitmessage
```

---

## 🧪 测试

### 测试提交信息检查

```bash
# 测试正确的提交信息
echo "feat(简历): 添加教育经历选项" | bash scripts/git/commit-msg-check.sh /dev/stdin

# 测试错误的提交信息（应该失败）
echo "fix bug" | bash scripts/git/commit-msg-check.sh /dev/stdin
```

### 测试文件检查

```bash
# 手动运行检查
bash scripts/git/pre-commit-check.sh
```

---

## 🚫 跳过检查（不推荐）

如果确实需要跳过检查（紧急情况），可以使用：

```bash
# 跳过 pre-commit hook
git commit --no-verify -m "feat: 紧急修复"

# 跳过 commit-msg hook
git commit --no-verify -m "feat: 紧急修复"
```

**注意**: 仅在紧急情况下使用，并确保后续补充规范的提交信息。

---

## 📝 自定义配置

### 修改禁止提交的文件模式

编辑 `pre-commit-check.sh` 中的 `forbidden_patterns` 数组：

```bash
forbidden_patterns=(
    "*.tar.gz"
    "*.zip"
    # 添加更多模式...
)
```

### 修改提交信息格式

编辑 `commit-msg-check.sh` 中的正则表达式：

```bash
pattern="^(feat|fix|docs|...)(\(.+\))?: .{1,50}$"
```

---

## 🔍 故障排除

### Hook 不执行

1. 检查文件权限:
   ```bash
   ls -l .git/hooks/commit-msg
   chmod +x .git/hooks/commit-msg
   ```

2. 检查 Git 版本:
   ```bash
   git --version  # 需要 >= 2.9
   ```

### Hook 执行失败但想继续提交

使用 `--no-verify` 跳过（不推荐）:
```bash
git commit --no-verify -m "message"
```

---

## 📚 参考资源

- [Git Hooks 文档](https://git-scm.com/docs/githooks)
- [提交规范文档](../docs/提交规范.md)
- [代码审查流程](../docs/代码审查流程.md)

---

**最后更新**: 2026-01-08

