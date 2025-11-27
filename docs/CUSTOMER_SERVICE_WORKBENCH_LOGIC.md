# 客服工作台逻辑和权限整理

## 📋 目录
- [权限控制](#权限控制)
- [访问逻辑](#访问逻辑)
- [功能说明](#功能说明)
- [API接口](#api接口)
- [管理员模式](#管理员模式)

---

## 🔐 权限控制

### 前端路由权限
- **路径**: `/admin/customer-service/workbench` 和 `/support/workbench`
- **允许角色**: 
  - `SUPPORT` (客服角色)
  - `ADMIN` (管理员角色)
- **路由守卫**: 在 `router/index.js` 中检查角色权限

### 后端接口权限
- **客服会话接口**: 
  - `@RequiresRole(role = "SUPPORT")` - 需要客服角色
  - **管理员自动绕过**: `RequiresRoleAspect` 中检查 `isAdmin()`，管理员自动拥有所有角色权限
- **等待队列接口**: 
  - `@RequiresRole(role = "SUPPORT")` - 需要客服角色
  - 管理员可以访问（自动绕过角色检查）
- **获取客服信息接口**: 
  - 无角色限制，任何已认证用户都可以访问
  - 如果用户不是客服人员，返回 null（这是正常的）
- **关闭会话接口**: 
  - `@RequiresRole(role = "SUPPORT")` - 需要客服角色
  - **管理员自动绕过**: 管理员可以关闭任何会话

---

## 🔄 访问逻辑

### 1. 路由守卫检查
```javascript
// router/index.js
if (to.path === '/support/workbench' && userStore.userInfo) {
  const hasSupportRole = hasRole('SUPPORT')
  const hasAdminRole = hasRole('ADMIN')
  const hasRequiredRole = hasSupportRole || hasAdminRole
  
  if (!hasRequiredRole) {
    ElMessage.error('您没有客服权限，请确保账号已分配SUPPORT或ADMIN角色')
    next('/support/login')
    return
  }
}
```

### 2. 工作台页面检查
```javascript
// Workbench/index.vue - fetchSessions()
const isAdmin = userStore.hasRole('ADMIN')
const isSupport = userStore.hasRole('SUPPORT')

if (!isAdmin && !isSupport) {
  ElMessage.warning('您没有客服权限，请确保账号已分配SUPPORT或ADMIN角色')
  return
}
```

### 3. 客服信息获取
- **客服人员**: 调用 `getStaffByUserId` 获取客服信息
- **管理员（非客服）**: 
  - 如果不在客服人员表中，使用**管理员模式**
  - 可以查看所有会话，不受客服ID限制

---

## 🎯 功能说明

### 客服模式（SUPPORT角色 + 在客服人员表中）
1. **查看自己的会话**: 只能查看分配给自己的会话
2. **接单**: 可以从等待队列中接单
3. **转接**: 可以将会话转接给其他客服
4. **上线/下线**: 可以设置在线状态
5. **统计**: 查看自己的服务统计

### 管理员模式（ADMIN角色 + 不在客服人员表中）
1. **查看所有会话**: 可以查看所有客服的会话
2. **接单**: 可以从等待队列中接单（但不会分配给自己）
3. **转接**: 可以将会话转接给任何客服
4. **上线/下线**: 不需要上线操作，直接显示为在线
5. **统计**: 查看所有会话的统计

---

## 📡 API接口

### 前端API调用
```javascript
// 获取客服信息
customerServiceAPI.getStaffByUserId(userId)

// 获取客服的会话列表
customerServiceAPI.getSessionsByStaffId(staffId, status)

// 获取等待队列
customerServiceAPI.getWaitingQueue(limit)

// 管理员模式：获取所有会话
adminAPI.getCustomerServiceSessionList({ status, page, size })
```

### 后端接口路径
- `/api/v1/customer-service/staff/by-user/{userId}` - 根据用户ID获取客服信息
- `/api/v1/customer-service/session/staff/{staffId}` - 获取客服的会话列表
- `/api/v1/customer-service/session/queue` - 获取等待队列
- `/api/v1/admin/customer-service/sessions` - 管理员获取所有会话（分页）

---

## 👨‍💼 管理员模式

### 特点
1. **无需客服身份**: 管理员即使不在客服人员表中也可以访问工作台
2. **查看所有会话**: 可以查看所有客服的会话，不受限制
3. **管理功能**: 可以转接、分配会话给任何客服
4. **统计查看**: 可以查看全局统计信息

### 实现逻辑
```javascript
// 检查是否是管理员
const isAdmin = userStore.hasRole('ADMIN')

// 尝试获取客服信息
const staffRes = await customerServiceAPI.getStaffByUserId(userId)

if (staffRes.code === 200 && staffRes.data) {
  // 是客服人员，使用客服模式
  staffId = staffRes.data.id
} else if (isAdmin) {
  // 管理员但不是客服，使用管理员模式
  isAdminMode = true
  staffId = null // 可以查看所有会话
}
```

### 管理员模式下的功能
- ✅ 查看所有服务中的会话
- ✅ 查看等待队列
- ✅ 查看所有历史会话
- ✅ 转接会话给任何客服
- ✅ 分配会话给任何客服
- ✅ 结束任何会话（关闭会话）
- ❌ 不需要上线/下线操作（始终显示为在线）

---

## 🔧 修复内容

### 问题
管理员角色进入客服工作台时，页面提示"您不是客服人员"

### 原因
1. 工作台页面在 `fetchSessions` 中检查 `getStaffByUserId` 接口
2. 如果管理员不在客服人员表中，接口返回失败
3. 页面直接返回，显示"您不是客服人员"

### 解决方案
1. **添加角色检查**: 在获取客服信息前，先检查用户角色
2. **管理员模式**: 如果管理员不在客服人员表中，启用管理员模式
3. **使用管理接口**: 管理员模式下使用 `adminAPI.getCustomerServiceSessionList` 获取所有会话
4. **功能适配**: 上线/下线、转接等功能适配管理员模式

---

## 📝 注意事项

1. **权限检查顺序**:
   - 先检查角色（SUPPORT 或 ADMIN）
   - 再尝试获取客服信息
   - 如果是管理员且不是客服，启用管理员模式

2. **数据获取**:
   - 客服模式：使用 `customerServiceAPI.getSessionsByStaffId`
   - 管理员模式：使用 `adminAPI.getCustomerServiceSessionList`

3. **功能限制**:
   - 管理员模式下，上线/下线操作只是状态显示，不影响实际分配
   - 管理员可以转接会话，但不会自动分配给自己

4. **后端权限**:
   - 后端接口使用 `@RequiresRole(role = "SUPPORT")`
   - 但管理员拥有所有权限，可以绕过检查
   - 建议后端也添加管理员权限检查

---

## 🚀 后续优化建议

1. **后端权限优化**:
   - 在客服相关接口中添加 `@RequiresRole(role = "ADMIN")` 的兼容
   - 或者使用 `@RequiresAnyRole(roles = {"SUPPORT", "ADMIN"})`

2. **管理员专用接口**:
   - 创建专门的管理员客服管理接口
   - 支持查看所有会话、统计等

3. **权限细化**:
   - 区分"客服"和"客服主管"权限
   - 客服主管可以查看所有会话，普通客服只能查看自己的

