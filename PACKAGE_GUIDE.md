# 项目打包指南

## 快速打包（推荐）

使用提供的打包脚本自动打包：

```bash
# 打包源代码（给别人开发用）
./package-project.sh source

# 打包构建后的文件（给别人部署用）
./package-project.sh dist
```

## 需要排除的临时文件

打包时，以下文件和目录**不需要**包含在压缩包中：

### 1. 依赖和构建产物
- `node_modules/` - 依赖包（可通过 `npm install` 重新安装）
- `dist/` - 构建输出目录（如果打包源代码，不需要；如果打包部署文件，只需要这个）
- `dist-ssr/` - SSR 构建输出
- `coverage/` - 测试覆盖率报告

### 2. 日志文件
- `logs/` - 日志目录
- `*.log` - 所有日志文件
- `npm-debug.log*`
- `yarn-debug.log*`
- `yarn-error.log*`
- `pnpm-debug.log*`
- `lerna-debug.log*`

### 3. 系统文件
- `.DS_Store` - macOS 系统文件
- `Thumbs.db` - Windows 系统文件（如果有）

### 4. 本地配置文件
- `*.local` - 本地环境配置文件

### 5. 编辑器配置
- `.vscode/` - VS Code 配置（除非团队统一配置）
- `.idea/` - IntelliJ IDEA 配置
- `*.suo`, `*.ntvs*`, `*.njsproj`, `*.sln`, `*.sw?` - 各种编辑器临时文件

### 6. 其他临时文件
- `*.tsbuildinfo` - TypeScript 构建信息
- `cypress/videos/` - Cypress 测试视频
- `cypress/screenshots/` - Cypress 测试截图
- `.git/` - Git 版本控制目录（如果不需要版本历史）
- `*.zip`, `*.tar.gz` - 其他压缩包

## 手动打包步骤

如果不想使用脚本，可以手动打包：

### 方法 1: 使用 tar 命令（macOS/Linux）

```bash
tar -czf hgt-web_source_$(date +%Y%m%d).tar.gz \
  --exclude='node_modules' \
  --exclude='dist' \
  --exclude='dist-ssr' \
  --exclude='coverage' \
  --exclude='logs' \
  --exclude='.DS_Store' \
  --exclude='*.log' \
  --exclude='.vscode' \
  --exclude='.idea' \
  --exclude='.git' \
  --exclude='*.zip' \
  --exclude='*.tar.gz' \
  .
```

### 方法 2: 使用 zip 命令

```bash
zip -r hgt-web_source_$(date +%Y%m%d).zip . \
  -x "node_modules/*" \
  -x "dist/*" \
  -x "dist-ssr/*" \
  -x "coverage/*" \
  -x "logs/*" \
  -x "*.log" \
  -x ".DS_Store" \
  -x ".vscode/*" \
  -x ".idea/*" \
  -x ".git/*" \
  -x "*.zip" \
  -x "*.tar.gz"
```

### 方法 3: 只打包构建后的文件（用于部署）

```bash
# 先构建项目
npm run build

# 只打包 dist 目录
zip -r hgt-web_dist_$(date +%Y%m%d).zip dist/
```

## 打包后检查清单

打包完成后，建议检查：

- [ ] 压缩包大小合理（源代码包通常 < 50MB，不包含 node_modules）
- [ ] 包含 `package.json` 和 `package-lock.json`（或 `yarn.lock`）
- [ ] 包含所有源代码文件（`src/` 目录）
- [ ] 包含配置文件（`vite.config.js`, `jsconfig.json` 等）
- [ ] 不包含 `node_modules`（除非有特殊需求）
- [ ] 不包含日志文件和临时文件

## 接收方使用说明

### 如果是源代码包：

1. 解压文件
2. 安装依赖：`npm install` 或 `yarn install`
3. 运行开发服务器：`npm run dev`
4. 构建生产版本：`npm run build`

### 如果是构建后的文件（dist）：

1. 解压文件
2. 将 `dist` 目录部署到 Web 服务器（如 Nginx、Apache）
3. 配置服务器指向 `dist/index.html`

## 注意事项

- 如果项目包含敏感信息（API 密钥、数据库密码等），请确保使用环境变量，不要打包 `.env.local` 等本地配置文件
- 如果使用 Git，可以考虑使用 `git archive` 命令打包，这样可以自动排除 `.gitignore` 中的文件

