# 项目结构和 Git 仓库说明

本文档说明项目的目录结构和 Git 仓库组织方式。

---

## 📁 项目结构

```
hgt_recruit/
├── .git/                    # 主仓库（如果存在）
├── .gitmessage              # Git 提交信息模板
├── docs/                    # 项目文档
│   ├── 提交规范.md
│   ├── 代码审查流程.md
│   └── ...
├── scripts/                 # 共享脚本
│   └── git/                # Git Hooks 脚本
│       ├── commit-msg-check.sh
│       ├── pre-commit-check.sh
│       └── README.md
├── hgt-web/                # 前端项目（独立 Git 仓库）
│   ├── .git/               # 前端仓库
│   ├── scripts/
│   │   └── install-git-hooks.sh  # 前端专用安装脚本
│   ├── src/
│   └── ...
└── recruit-sys/            # 后端项目（独立 Git 仓库）
    ├── .git/               # 后端仓库
    ├── scripts/
    │   └── install-git-hooks.sh  # 后端专用安装脚本
    ├── src/
    └── ...
```

---

## 🔀 Git 仓库说明

### 仓库结构

项目包含**两个独立的 Git 仓库**：

1. **前端仓库**: `hgt-web/`
   - 远程地址: `git@gitee.com:hgt_recruit/hgt-web.git`
   - 包含前端 Vue.js 代码
   - 独立的提交历史和分支

2. **后端仓库**: `recruit-sys/`
   - 远程地址: `git@gitee.com:hgt_recruit/recruit-sys.git`
   - 包含后端 Java 代码
   - 独立的提交历史和分支

### 为什么是独立仓库？

- ✅ **团队协作**: 前端和后端团队可以独立工作
- ✅ **权限管理**: 可以设置不同的访问权限
- ✅ **部署独立**: 前端和后端可以独立部署
- ✅ **版本管理**: 各自的版本号和发布周期

---

## 🔧 Git Hooks 安装说明

### 重要提示

**每个 Git 仓库都需要单独安装 Git Hooks！**

Git Hooks 是存储在 `.git/hooks/` 目录中的脚本，每个仓库都有自己独立的 hooks 目录。

### 安装位置

#### 前端开发者

如果你主要在前端项目工作：

```bash
# 进入前端项目目录
cd hgt-web

# 安装 Git Hooks
bash scripts/install-git-hooks.sh
```

#### 后端开发者

如果你主要在后端项目工作：

```bash
# 进入后端项目目录
cd recruit-sys

# 安装 Git Hooks
bash scripts/install-git-hooks.sh
```

#### 全栈开发者

如果你同时在前端和后端工作：

```bash
# 前端项目
cd hgt-web && bash scripts/install-git-hooks.sh

# 后端项目
cd ../recruit-sys && bash scripts/install-git-hooks.sh
```

---

## 📋 如何判断当前仓库

### 方法1: 查看 Git 远程地址

```bash
git remote -v
```

**输出示例**:
- 前端项目: `origin  git@gitee.com:hgt_recruit/hgt-web.git`
- 后端项目: `origin  git@gitee.com:hgt_recruit/recruit-sys.git`

### 方法2: 查看目录结构

```bash
# 查看当前目录
pwd

# 如果路径包含 hgt-web → 前端项目
# 如果路径包含 recruit-sys → 后端项目
```

### 方法3: 查看项目文件

```bash
# 前端项目会有 package.json, vite.config.js
ls package.json vite.config.js

# 后端项目会有 pom.xml
ls pom.xml
```

---

## 🚀 新成员加入流程

### 1. 克隆仓库

```bash
# 克隆前端仓库
git clone git@gitee.com:hgt_recruit/hgt-web.git
cd hgt-web

# 克隆后端仓库（如果需要）
cd ..
git clone git@gitee.com:hgt_recruit/recruit-sys.git
cd recruit-sys
```

### 2. 安装 Git Hooks

```bash
# 在前端项目中
cd hgt-web
bash scripts/install-git-hooks.sh

# 在后端项目中（如果需要）
cd ../recruit-sys
bash scripts/install-git-hooks.sh
```

### 3. 配置提交模板

```bash
# 前端项目
cd hgt-web
git config commit.template ../.gitmessage

# 后端项目
cd ../recruit-sys
git config commit.template ../.gitmessage
```

---

## ❓ 常见问题

### Q1: 我只在前端工作，需要安装后端的 hooks 吗？

**不需要**。只在你工作的仓库中安装即可。

### Q2: 我在两个项目都工作，需要安装两次吗？

**是的**。每个仓库都需要单独安装，因为每个仓库有独立的 `.git/hooks/` 目录。

### Q3: 如何确认 hooks 已安装？

```bash
# 检查 hooks 文件是否存在
ls -l .git/hooks/commit-msg
ls -l .git/hooks/pre-commit

# 测试提交（应该会检查格式）
git commit -m "test: 测试"  # 应该失败，因为格式不正确
```

### Q4: 可以共享 hooks 脚本吗？

**可以**。hooks 脚本存储在 `scripts/git/` 目录中，两个项目的安装脚本都会从那里复制。

### Q5: 如果根目录也有 .git 怎么办？

如果根目录也有 Git 仓库（可能是用于管理子模块），那么根目录也需要安装 hooks：

```bash
# 在根目录
cd /path/to/hgt_recruit
bash scripts/git/install-hooks.sh
```

---

## 📚 相关文档

- [提交规范](./提交规范.md)
- [代码审查流程](./代码审查流程.md)
- [快速开始指南](./提交规范和代码审查快速开始.md)
- [Git Hooks 配置指南](../scripts/git/README.md)

---

**最后更新**: 2026-01-08

