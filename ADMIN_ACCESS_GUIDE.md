# 管理员系统访问指南

## 📍 访问路径

管理员系统的访问路径为：**`/admin`**

### 完整URL示例：
- 开发环境：`http://localhost:5173/#/admin`
- 生产环境：`https://your-domain.com/#/admin`

## 🔐 访问要求

### 1. 必须登录
- 需要先使用账号密码登录系统
- 登录后系统会自动保存登录状态

### 2. 需要管理员角色
- 用户必须拥有 **`ADMIN`** 角色
- 系统会自动检查用户角色，无权限会跳转到首页

### 3. 权限检查
- 路由守卫会自动检查：
  - 是否已登录
  - 是否有 ADMIN 角色
  - 是否有具体功能权限（部分页面）

## 🚀 进入步骤

### 方法一：直接访问URL
1. 确保已登录系统
2. 在浏览器地址栏输入：`/admin` 或 `/admin/dashboard`
3. 系统会自动检查权限并跳转

### 方法二：通过首页导航
1. 登录系统后
2. 在首页或导航栏添加管理员入口链接
3. 点击链接进入管理员系统

### 方法三：通过数据看板快速入口
1. 登录系统后
2. 访问数据看板（如果有权限）
3. 点击快速操作卡片进入对应管理页面

## 👤 如何获取管理员权限

### 方式一：通过后端接口创建管理员账号

后端提供了管理员账号创建接口：

```bash
POST /api/v1/system/admin/create-admin
```

**请求体：**
```json
{
  "username": "admin",
  "password": "your_password",
  "nickname": "管理员",
  "phone": "13800138000",
  "email": "admin@example.com"
}
```

### 方式二：通过数据库直接设置

1. 找到用户表（`user` 或 `sys_user`）
2. 找到或创建管理员用户
3. 在角色关联表中为用户分配 `ADMIN` 角色

**SQL示例：**
```sql
-- 1. 创建管理员用户（如果不存在）
INSERT INTO user (username, password, nickname, phone, status) 
VALUES ('admin', '加密后的密码', '管理员', '13800138000', 1);

-- 2. 获取用户ID和角色ID
SELECT id FROM user WHERE username = 'admin';
SELECT id FROM sys_role WHERE role_code = 'ADMIN';

-- 3. 分配角色
INSERT INTO sys_user_role (user_id, role_id) 
VALUES (用户ID, 角色ID);
```

### 方式三：通过现有管理员分配

如果已有管理员账号，可以通过角色管理页面：
1. 登录管理员系统
2. 进入"角色权限"页面
3. 找到 ADMIN 角色
4. 点击"用户"按钮
5. 为用户分配 ADMIN 角色

## 🔍 检查当前用户权限

### ✅ 在浏览器控制台检查（推荐）

**开发环境**下，Pinia store 已暴露到全局，可以直接使用：

```javascript
// 检查用户信息
console.log('用户信息:', window.__USER_STORE__.userInfo)
console.log('用户角色:', window.__USER_STORE__.roles)
console.log('用户权限:', window.__USER_STORE__.permissions)
console.log('是否是管理员:', window.__USER_STORE__.isAdmin)

// 检查是否有特定角色
console.log('是否有ADMIN角色:', window.__USER_STORE__.hasRole('ADMIN'))

// 检查是否有特定权限
console.log('是否有权限:', window.__USER_STORE__.hasPermission('ADMIN_MANAGEMENT_JOBSEEKER_LIST'))
```

### 方法二：通过 Vue DevTools

1. 安装 Vue DevTools 浏览器扩展
2. 打开开发者工具
3. 切换到 "Vue" 标签
4. 找到 Pinia stores
5. 查看 `userInfo` store 的内容

### 方法三：通过 localStorage 检查

用户信息存储在 localStorage 中：

```javascript
// 查看存储的用户信息
const userCache = localStorage.getItem('hgt-user-cache')
console.log('缓存的用户信息:', JSON.parse(userCache))
```

## ⚠️ 常见问题

### 问题1：访问 `/admin` 提示"请先登录"
**原因：** 用户未登录或登录已过期

**解决方案：**
1. 先登录系统
2. 检查登录状态是否正常
3. 如果登录后仍提示，清除浏览器缓存重新登录

### 问题2：访问 `/admin` 提示"您没有权限访问该页面"
**原因：** 当前用户没有 ADMIN 角色

**解决方案：**
1. 在控制台检查：`window.__USER_STORE__.roles`
2. 检查用户是否有 ADMIN 角色
3. 联系系统管理员分配 ADMIN 角色
4. 或通过数据库直接分配角色

### 问题3：登录后用户信息中没有角色信息
**原因：** 后端返回的用户信息中缺少角色数据

**解决方案：**
1. 检查后端 `/api/v1/system/auth/profile` 接口
2. 确保返回的用户信息中包含 `roles` 字段
3. 检查用户角色关联表数据是否正确

### 问题4：有 ADMIN 角色但无法访问某些功能
**原因：** 某些功能需要特定的权限点

**解决方案：**
1. 检查路由配置中的 `permissions` 字段
2. 确保用户拥有对应的权限
3. 通过角色权限管理页面分配权限

## 📝 测试步骤

### 完整测试流程：

1. **启动前端项目**
   ```bash
   cd hgt-web
   npm install
   npm run dev
   ```

2. **启动后端项目**
   ```bash
   cd recruit-sys
   mvn spring-boot:run
   ```

3. **创建管理员账号**（通过后端接口或数据库）

4. **登录系统**
   - 使用管理员账号登录
   - 确认登录成功

5. **检查用户权限**（在控制台）
   ```javascript
   // 检查是否是管理员
   console.log('是否是管理员:', window.__USER_STORE__.isAdmin)
   console.log('用户角色:', window.__USER_STORE__.roles)
   ```

6. **访问管理员系统**
   - 在浏览器输入：`http://localhost:5173/#/admin`
   - 或点击导航链接

7. **验证功能**
   - 检查是否能正常访问数据看板
   - 测试各个管理功能模块

## 🛠️ 调试技巧

### 1. 查看路由守卫日志
在 `router/index.js` 的 `beforeEach` 中添加日志：

```javascript
router.beforeEach((to, from, next) => {
  console.log('路由守卫:', {
    path: to.path,
    requiresAuth: to.meta.requiresAuth,
    requiresRole: to.meta.requiresRole,
    userInfo: userStore.userInfo,
    roles: userStore.roles
  })
  // ... 其他代码
})
```

### 2. 临时禁用权限检查（仅用于开发测试）

在路由守卫中临时注释权限检查：

```javascript
// 临时禁用权限检查（仅开发环境）
if (process.env.NODE_ENV === 'development') {
  // 注释掉权限检查代码
  // if (to.meta.requiresRole && !hasRole(to.meta.requiresRole)) {
  //   ...
  // }
}
```

### 3. 检查后端返回的用户信息

在 `App.vue` 或登录后检查：

```javascript
GetUserDetailAPI().then((res) => {
  console.log('用户详情:', res.data)
  console.log('用户角色:', res.data.user?.roles)
  console.log('用户权限:', res.data.user?.permissions)
})
```

## 📚 相关文件

- 路由配置：`src/router/index.js`
- 用户Store：`src/stores/user.js`
- 权限工具：`src/utils/permission.js`
- 管理员布局：`src/views/Admin_System/index.vue`
- 后端角色管理：`recruit-sys/src/main/java/com/recruit/controller/system/RoleController.java`

## 💡 建议

1. **开发环境**：可以临时禁用权限检查，方便开发测试
2. **生产环境**：务必启用完整的权限检查
3. **测试账号**：建议创建专门的管理员测试账号
4. **权限管理**：定期检查和管理用户角色权限

---

**如有问题，请检查：**
1. 用户是否已登录
2. 用户是否有 ADMIN 角色
3. 后端接口是否正常返回角色信息
4. 路由守卫是否正确配置
