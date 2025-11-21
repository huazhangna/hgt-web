# 管理员访问问题诊断指南

## 🔍 快速诊断

在浏览器控制台运行以下代码，检查当前状态：

```javascript
// 1. 检查用户信息
const store = window.__USER_STORE__
console.log('=== 用户信息诊断 ===')
console.log('用户信息:', store.userInfo)
console.log('用户角色:', store.roles)
console.log('用户权限:', store.permissions)
console.log('是否有ADMIN角色:', store.hasRole('ADMIN'))
console.log('是否是管理员:', store.isAdmin)
console.log('Token:', store.getToken() ? '存在' : '不存在')

// 2. 检查后端返回的数据
fetch('/api/v1/system/auth/profile', {
  headers: {
    'Authorization': 'Bearer ' + store.getToken()
  }
})
.then(res => res.json())
.then(data => {
  console.log('=== 后端返回的数据 ===')
  console.log('完整响应:', data)
  console.log('用户信息:', data.data?.user)
  console.log('角色列表:', data.data?.roles)
  console.log('权限列表:', data.data?.permissions)
  
  // 如果角色为空，尝试手动设置
  if (!data.data?.roles || data.data.roles.length === 0) {
    console.warn('⚠️ 后端没有返回角色信息！')
    console.log('尝试从userType判断...')
    if (data.data?.user?.userType === 'admin') {
      console.log('✅ 检测到userType为admin，手动添加ADMIN角色')
      store.setInfo({
        ...store.userInfo,
        ...data.data.user,
        roles: ['ADMIN'],
        permissions: data.data.permissions || []
      })
      console.log('已更新角色:', store.roles)
    }
  } else {
    // 更新用户信息
    store.setInfo({
      ...store.userInfo,
      ...data.data.user,
      roles: data.data.roles || [],
      permissions: data.data.permissions || []
    })
    console.log('✅ 用户信息已更新')
  }
})
.catch(error => {
  console.error('❌ 获取用户信息失败:', error)
})
```

## 🛠️ 手动修复步骤

### 步骤1：清除缓存并重新登录

```javascript
// 清除所有缓存
localStorage.clear()
sessionStorage.clear()
location.reload()
```

### 步骤2：重新登录后检查

```javascript
// 登录后运行
const store = window.__USER_STORE__
console.log('角色:', store.roles)
console.log('权限:', store.permissions)

// 如果角色为空，手动设置
if (store.roles.length === 0 && store.userInfo?.userType === 'admin') {
  store.setRoles(['ADMIN'])
  console.log('已手动设置ADMIN角色')
}
```

### 步骤3：检查数据库

确保数据库中用户有ADMIN角色：

```sql
-- 检查用户角色
SELECT 
    u.id,
    u.username,
    u.user_type,
    r.role_code,
    r.role_name
FROM user u
LEFT JOIN sys_user_role ur ON u.id = ur.user_id
LEFT JOIN sys_role r ON ur.role_id = r.id
WHERE u.username = 'admin';  -- 替换为你的用户名
```

如果没有角色，执行：

```sql
-- 获取用户ID和角色ID
SET @userId = (SELECT id FROM user WHERE username = 'admin');
SET @roleId = (SELECT id FROM sys_role WHERE role_code = 'ADMIN');

-- 分配角色
INSERT INTO sys_user_role (user_id, role_id, status, create_time, update_time)
VALUES (@userId, @roleId, 1, NOW(), NOW())
ON DUPLICATE KEY UPDATE status = 1;
```

## 📋 常见问题

### 问题1：角色列表为空

**原因：**
- 后端没有返回角色信息
- 前端没有正确提取角色

**解决方案：**
```javascript
// 手动设置角色
window.__USER_STORE__.setRoles(['ADMIN'])
```

### 问题2：角色格式不匹配

**原因：**
- 后端返回的是 `ROLE_ADMIN`，前端检查的是 `ADMIN`

**解决方案：**
已优化 `hasRole` 方法，现在支持两种格式。

### 问题3：权限检查失败

**原因：**
- 子路由需要特定权限，但用户没有

**解决方案：**
已优化路由守卫，管理员角色即使没有具体权限也允许访问。

## 🔧 临时解决方案

如果以上方法都不行，可以临时禁用权限检查（仅用于开发测试）：

在 `router/index.js` 的路由守卫中，临时注释掉权限检查：

```javascript
// 临时禁用权限检查（仅开发环境）
if (import.meta.env.DEV) {
  // 注释掉这些检查
  // if (to.meta.requiresRole) { ... }
  // if (to.meta.permissions) { ... }
}
```

**⚠️ 注意：** 这只是临时方案，生产环境必须启用权限检查！

## 📞 需要帮助？

如果问题仍然存在，请提供以下信息：

1. 控制台输出的调试日志
2. 后端返回的完整用户信息
3. 数据库中的用户角色关联数据

