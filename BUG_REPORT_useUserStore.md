# useUserStore Bug 检查报告

## 🔴 严重 Bug

### 1. 变量名拼写错误
**位置：**
- `src/components/LoginModel.vue:161` - `userSotre` 应该是 `userStore`
- `src/views/User_System/Safety/System/index.vue:186` - `userSotre` 应该是 `userStore`

**影响：** 代码可以运行，但变量名不一致，容易造成混淆和维护困难

---

### 2. setInfo 方法中权限和角色提取逻辑问题
**位置：** `src/stores/user.js:28-39`

**问题描述：**
- 如果 `data.permissions` 是 `undefined`，不会更新权限列表
- 但如果 `data.user.permissions` 存在，会更新权限
- 这可能导致权限和角色数据不一致
- 当传入空数组 `[]` 时，会清空之前的权限/角色，这可能不是预期行为

**示例场景：**
```javascript
// 第一次设置
userStore.setInfo({ permissions: ['READ'], roles: ['USER'] })

// 第二次设置（没有 permissions 字段）
userStore.setInfo({ name: 'John' })
// 结果：permissions 仍然是 ['READ']，但可能应该清空或保持不变？
```

---

### 3. isAdmin 计算属性的响应式问题
**位置：** `src/stores/user.js:174-176`

**问题描述：**
- `isAdmin` 计算属性调用了 `hasRole('ADMIN')`
- 但 `hasRole` 是一个函数，在计算属性中调用可能不会正确响应式更新
- 应该直接检查 `roles.value` 而不是调用函数

**当前代码：**
```javascript
const isAdmin = computed(() => {
    return hasRole('ADMIN')
})
```

**问题：** 如果 `roles` 数组变化，`isAdmin` 可能不会自动更新

---

## 🟡 中等问题

### 4. App.vue 中 setInfo 调用的安全性问题
**位置：** `src/App.vue:28-33`

**问题描述：**
- 调用 `setInfo` 时使用了 `...userStore.userInfo`
- 如果 `userInfo` 是 `null`，展开操作会报错（虽然 setInfo 内部有处理，但外部调用应该更安全）

**当前代码：**
```javascript
userStore.setInfo({ 
    ...userStore.userInfo,  // 如果 userInfo 是 null，这里会报错
    ...res.data.user,
    roles: res.data.roles || [],
    permissions: res.data.permissions || []
})
```

---

### 5. Enterprise_System/index.vue 中 import 顺序问题
**位置：** `src/views/Enterprise_System/index.vue:122-123`

**问题描述：**
- `useUserStore()` 调用在 `import` 语句之前
- 虽然不会报错（因为 JavaScript 的 hoisting），但不符合最佳实践，容易造成混淆

**当前代码：**
```javascript
const userStore = useUserStore()
import { useUserStore } from '@/stores/user';
```

---

### 6. setInfo 方法中数据合并的潜在问题
**位置：** `src/stores/user.js:22`

**问题描述：**
- 当 `data` 中包含 `user` 字段时，会直接合并到 `userInfo.value` 中
- 这可能导致数据结构混乱，例如：`userInfo.value = { name: 'John', user: {...} }`

**示例：**
```javascript
userStore.setInfo({ user: { name: 'John' }, roles: ['USER'] })
// userInfo.value 会变成 { user: { name: 'John' }, roles: ['USER'] }
// 但 roles 不应该在 userInfo 中
```

---

## 🟢 轻微问题

### 7. hasRole 方法中角色格式检查的逻辑
**位置：** `src/stores/user.js:103-105`

**问题描述：**
- 角色格式检查逻辑可能过于复杂
- `rolesArray.some(r => r && String(r).replace('ROLE_', '') === role)` 这个检查可能会匹配到不期望的角色

---

### 8. 权限和角色可能被意外清空
**位置：** `src/stores/user.js:28-39`

**问题描述：**
- 如果调用 `setInfo({ permissions: [] })`，会清空所有权限
- 这可能不是预期行为，应该提供更明确的 API 来清空权限

---

## 📋 修复建议优先级

1. **高优先级：** Bug #1（变量名拼写错误）
2. **高优先级：** Bug #3（isAdmin 响应式问题）
3. **中优先级：** Bug #2（权限和角色提取逻辑）
4. **中优先级：** Bug #4（App.vue 安全性问题）
5. **低优先级：** Bug #5（import 顺序）
6. **低优先级：** Bug #6（数据合并问题）

