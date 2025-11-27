# 前端未实现功能清单（对比后端进度文档）

## 📊 对比结果

根据 `ADMIN_BACKEND_PROGRESS.md` 文档，后端已完成所有模块，但前端仍有以下功能未实现：

## ❌ 完全未实现的功能

### 1. HR管理页面
**后端接口**: `/api/v1/admin/account/hrs`
- ❌ `GET /api/v1/admin/account/hrs` - 获取HR列表
- ❌ `GET /api/v1/admin/account/hrs/{hrId}` - 获取HR详情
- ❌ `PUT /api/v1/admin/account/hrs/{hrId}` - 更新HR信息

**需要创建**: `views/Admin_System/Users/Hr/index.vue`

### 2. 公司管理页面
**后端接口**: `/api/v1/admin/account/companies`
- ❌ `GET /api/v1/admin/account/companies` - 获取公司列表
- ❌ `GET /api/v1/admin/account/companies/{companyId}` - 获取公司详情
- ❌ `PUT /api/v1/admin/account/companies/{companyId}` - 更新公司信息
- ❌ `PUT /api/v1/admin/account/companies/{companyId}/verify` - 审核公司认证

**需要创建**: `views/Admin_System/Users/Companies/index.vue`

### 3. 客服服务质量统计页面
**后端接口**: `/api/v1/admin/customer-service/stats`
- ❌ `GET /api/v1/admin/customer-service/stats` - 获取服务质量统计
- ❌ `GET /api/v1/admin/customer-service/staffs/{staffId}/stats` - 获取客服人员统计

**需要创建**: `views/Admin_System/CustomerService/Stats/index.vue`

### 4. 通知模板管理页面
**后端接口**: `/api/v1/admin/notification/templates`
- ❌ `GET /api/v1/admin/notification/templates` - 获取通知模板列表
- ❌ `POST /api/v1/admin/notification/templates` - 创建通知模板
- ❌ `PUT /api/v1/admin/notification/templates/{templateId}` - 更新通知模板
- ❌ `DELETE /api/v1/admin/notification/templates/{templateId}` - 删除通知模板

**需要完善**: `views/Admin_System/CMS/Templates/index.vue`（当前为空页面）

## ⚠️ 部分实现需要完善的功能

### 5. 内容举报处理页面
**后端接口**: `/api/v1/admin/content/reports`
- ⚠️ `GET /api/v1/admin/content/reports` - 获取举报列表（API已添加）
- ⚠️ `POST /api/v1/admin/content/reports/{reportId}/handle` - 处理举报（API已添加）

**需要检查**: `views/Admin_System/Complaints/index.vue` 是否使用了正确的API

### 6. 招聘者管理页面
**后端接口**: `/api/v1/admin/account/hrs` 或 `/api/v1/admin/account/users?type=RECRUITER`
- ⚠️ 当前 `views/Admin_System/Users/Recruiters/index.vue` 存在，但需要确认是否使用了正确的API
- ⚠️ 需要检查是否支持HR详情查看和编辑功能

### 7. 数据导出功能
**后端接口**: `/api/v1/admin/account/users/export`
- ⚠️ 后端有导出接口框架
- ⚠️ 前端需要添加导出按钮和导出功能

**需要完善**: 
- `views/Admin_System/Users/Jobseekers/index.vue` - 添加导出功能
- 其他列表页面也需要考虑导出功能

## 📝 详细功能清单

### 账户治理模块补充

#### HR管理页面
**功能需求**:
- HR列表查询（支持关键词、状态、部门筛选）
- HR详情查看（包含用户信息、公司信息）
- HR信息编辑
- HR状态管理（启用/禁用）
- 分页功能

#### 公司管理页面
**功能需求**:
- 公司列表查询（支持关键词、行业、认证状态筛选）
- 公司详情查看（包含HR列表、认证信息）
- 公司信息编辑
- 公司认证审核（单个、批量）
- 认证状态管理
- 分页功能

### 客服中心模块补充

#### 服务质量统计页面
**功能需求**:
- 总体服务质量统计
  - 总会话数
  - 等待会话数
  - 服务中会话数
  - 已关闭会话数
  - 在线客服数
- 客服人员统计
  - 服务会话数
  - 已关闭会话数
  - 当前会话数
  - 平均响应时间
  - 满意度评分
- 时间范围选择（7天/30天/90天）
- 数据可视化（图表展示）

### 系统通知模块补充

#### 通知模板管理页面
**功能需求**:
- 模板列表查询
- 模板详情查看
- 模板创建/编辑/删除
- 模板预览功能
- 模板分类管理

### 内容管理模块补充

#### 内容举报处理页面
**功能需求**:
- 举报列表查询（支持状态、类型筛选）
- 举报详情查看
- 举报处理（通过/拒绝/忽略）
- 处理备注
- 批量处理功能

## 🎯 优先级建议

### 高优先级（核心功能）
1. **HR管理页面** - 账户治理的重要组成部分
2. **公司管理页面** - 账户治理的重要组成部分，包含认证审核功能
3. **客服服务质量统计页面** - 客服管理的重要功能

### 中优先级（功能完善）
4. **通知模板管理页面** - 完善通知模块功能
5. **内容举报处理页面** - 完善内容管理功能
6. **数据导出功能** - 提升用户体验

### 低优先级（功能补充）
7. **招聘者管理页面优化** - 检查和完善现有页面

## 📊 完成度统计

- **已完整实现**: 8个模块（数据看板、系统通知、系统设置、OBS管理、菜单管理、统计分析、CMS公告、内容审核）
- **部分实现**: 4个模块（账户治理、客服中心、内容管理、CMS管理）
- **完全未实现**: 4个功能页面（HR管理、公司管理、客服统计、通知模板）
- **总体完成度**: 约 **75%**

## 🔧 实施建议

### 第一阶段：账户治理完善
1. 创建HR管理页面
2. 创建公司管理页面（包含认证审核功能）

### 第二阶段：客服和通知完善
3. 创建客服服务质量统计页面
4. 完善通知模板管理页面

### 第三阶段：功能补充
5. 检查和完善内容举报处理页面
6. 添加数据导出功能到各个列表页面

