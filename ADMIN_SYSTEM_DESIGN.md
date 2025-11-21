# 后端管理系统技术方案

## 📋 一、架构设计建议

### 1.1 路由设计
参考企业端（`/compsystem`）的设计模式，建议管理员端使用 `/admin` 作为路由前缀：

```
/admin                    # 管理员系统入口
├── /admin/dashboard      # 管理后台首页（数据看板）
├── /admin/users          # 用户管理
│   ├── /admin/users/jobseekers    # 求职者管理
│   └── /admin/users/recruiters    # 招聘者管理
├── /admin/roles          # 角色权限管理
├── /admin/complaints     # 投诉管理
├── /admin/feedback       # 意见反馈管理
├── /admin/customer-service  # 客服管理
├── /admin/dict           # 字典管理
└── /admin/system         # 系统设置
```

### 1.2 权限控制方案

#### 后端已有权限点（参考 ManagementController）：
- `ADMIN_MANAGEMENT_JOBSEEKER_DASHBOARD` - 求职者看板
- `ADMIN_MANAGEMENT_JOBSEEKER_LIST` - 求职者列表
- `ADMIN_MANAGEMENT_JOBSEEKER_DETAIL` - 求职者详情
- `ADMIN_MANAGEMENT_RECRUITER_DASHBOARD` - 招聘者看板
- `ADMIN_MANAGEMENT_RECRUITER_LIST` - 招聘者列表
- `ADMIN_MANAGEMENT_COMPLAINT_*` - 投诉相关权限
- `ADMIN_MANAGEMENT_FEEDBACK_*` - 反馈相关权限
- `ADMIN_ROLE_*` - 角色管理权限
- `ADMIN_MANAGEMENT_USER_*` - 用户操作权限

#### 前端权限控制实现：

**方案A：路由级权限（推荐）**
```javascript
// router/index.js
{
  path: '/admin',
  meta: { 
    requiresAuth: true,
    requiresRole: 'ADMIN',
    permissions: ['ADMIN_MANAGEMENT_JOBSEEKER_LIST'] // 可选：细粒度权限
  }
}
```

**方案B：组件级权限**
```vue
<template>
  <div v-if="hasPermission('ADMIN_MANAGEMENT_JOBSEEKER_LIST')">
    <!-- 内容 -->
  </div>
</template>
```

### 1.3 状态管理增强

需要在 `stores/user.js` 中增加权限相关状态：

```javascript
// stores/user.js 增强版
export const useUserStore = defineStore('userInfo', () => {
    const userInfo = ref(null)
    const permissions = ref([])  // 用户权限列表
    const roles = ref([])        // 用户角色列表
    
    // 检查是否有角色
    const hasRole = (role) => {
        return roles.value.includes(role)
    }
    
    // 检查是否有权限
    const hasPermission = (permission) => {
        return permissions.value.includes(permission)
    }
    
    // 检查是否有任一权限
    const hasAnyPermission = (permissionList) => {
        return permissionList.some(p => permissions.value.includes(p))
    }
    
    return {
        userInfo,
        permissions,
        roles,
        hasRole,
        hasPermission,
        hasAnyPermission,
        // ... 其他方法
    }
})
```

---

## 🎨 二、UI/UX 设计建议

### 2.1 布局结构
参考企业端布局，建议采用左侧导航 + 顶部操作栏的设计：

```
┌─────────────────────────────────────────┐
│  Logo  |  导航菜单  |  用户信息/退出    │  ← 顶部导航栏
├────────┬────────────────────────────────┤
│        │                                │
│ 左侧   │        主内容区域              │
│ 菜单   │                                │
│        │                                │
│        │                                │
└────────┴────────────────────────────────┘
```

### 2.2 组件复用
- 复用企业端的布局组件结构
- 使用 Element Plus 的 Table、Form、Dialog 等组件
- 统一的数据表格、分页、搜索组件

### 2.3 响应式设计
- 移动端：侧边栏可收起
- 桌面端：固定侧边栏宽度（建议 200-240px）

---

## 📁 三、目录结构建议

```
hgt-web/src/
├── views/
│   └── Admin_System/              # 管理员系统（新建）
│       ├── index.vue              # 管理员系统布局（参考 Enterprise_System/index.vue）
│       ├── Dashboard/             # 数据看板
│       │   └── index.vue
│       ├── Users/                 # 用户管理
│       │   ├── index.vue          # 用户管理首页
│       │   ├── Jobseekers/        # 求职者管理
│       │   │   ├── index.vue      # 列表页
│       │   │   └── Detail.vue     # 详情页
│       │   └── Recruiters/        # 招聘者管理
│       │       ├── index.vue
│       │       └── Detail.vue
│       ├── Roles/                 # 角色权限管理
│       │   ├── index.vue
│       │   ├── RoleList.vue
│       │   └── PermissionAssign.vue
│       ├── Complaints/            # 投诉管理
│       │   ├── index.vue
│       │   └── Detail.vue
│       ├── Feedback/              # 意见反馈
│       │   ├── index.vue
│       │   └── Detail.vue
│       ├── CustomerService/       # 客服管理
│       │   └── index.vue
│       ├── Dict/                  # 字典管理
│       │   └── index.vue
│       └── System/                # 系统设置
│           └── index.vue
│
├── apis/
│   └── admin.js                   # 管理员相关API（新建）
│
├── components/
│   └── Admin/                     # 管理员系统公共组件（可选）
│       ├── AdminTable.vue         # 统一表格组件
│       ├── AdminSearch.vue        # 统一搜索组件
│       └── AdminPagination.vue    # 统一分页组件
│
└── utils/
    └── permission.js              # 权限工具函数（新建/增强）
```

---

## 🔌 四、API 集成方案

### 4.1 创建 API 文件

```javascript
// apis/admin.js
import httpInstance from '@/utils/http'

export const adminAPI = {
  // ========== 求职者管理 ==========
  // 获取求职者看板
  getJobseekerDashboard: () => {
    return httpInstance.get('/api/v1/system/management/jobseeker/dashboard')
  },
  
  // 获取求职者列表
  getJobseekerList: (params) => {
    return httpInstance.get('/api/v1/system/management/jobseeker/list', { params })
  },
  
  // 获取求职者详情
  getJobseekerDetail: (userId) => {
    return httpInstance.get(`/api/v1/system/management/jobseeker/${userId}/detail`)
  },
  
  // ========== 招聘者管理 ==========
  getRecruiterDashboard: () => {
    return httpInstance.get('/api/v1/system/management/recruiter/dashboard')
  },
  
  getRecruiterList: (params) => {
    return httpInstance.get('/api/v1/system/management/recruiter/list', { params })
  },
  
  // ========== 投诉管理 ==========
  getComplaintList: (params) => {
    return httpInstance.get('/api/v1/system/management/complaint/list', { params })
  },
  
  getComplaintDetail: (id) => {
    return httpInstance.get(`/api/v1/system/management/complaint/${id}`)
  },
  
  handleComplaint: (id, data) => {
    return httpInstance.post(`/api/v1/system/management/complaint/${id}/handle`, data)
  },
  
  // ========== 意见反馈 ==========
  getFeedbackList: (params) => {
    return httpInstance.get('/api/v1/system/management/feedback/list', { params })
  },
  
  getFeedbackDetail: (id) => {
    return httpInstance.get(`/api/v1/system/management/feedback/${id}`)
  },
  
  handleFeedback: (id, data) => {
    return httpInstance.post(`/api/v1/system/management/feedback/${id}/handle`, data)
  },
  
  // ========== 客服管理 ==========
  getCustomerServiceList: (params) => {
    return httpInstance.get('/api/v1/system/management/customer-service/list', { params })
  },
  
  getCustomerServiceDetail: (id) => {
    return httpInstance.get(`/api/v1/system/management/customer-service/${id}`)
  },
  
  addCustomerService: (data) => {
    return httpInstance.post('/api/v1/system/management/customer-service', data)
  },
  
  updateCustomerService: (id, data) => {
    return httpInstance.put(`/api/v1/system/management/customer-service/${id}`, data)
  },
  
  deleteCustomerService: (id) => {
    return httpInstance.delete(`/api/v1/system/management/customer-service/${id}`)
  },
  
  // ========== 用户操作 ==========
  updateUser: (id, data) => {
    return httpInstance.put(`/api/v1/system/admin/user/${id}`, data)
  },
  
  deleteUser: (id) => {
    return httpInstance.delete(`/api/v1/system/admin/user/${id}`)
  },
  
  resetUserPassword: (id, data) => {
    return httpInstance.put(`/api/v1/system/admin/user/${id}/password`, data)
  },
  
  deactivateUser: (userId, data) => {
    return httpInstance.post(`/api/v1/system/management/user/${userId}/deactivate`, data)
  },
  
  // ========== 角色管理 ==========
  getRoles: (params) => {
    return httpInstance.get('/api/v1/roles', { params })
  },
  
  createRole: (data) => {
    return httpInstance.post('/api/v1/roles', data)
  },
  
  updateRole: (id, data) => {
    return httpInstance.put(`/api/v1/roles/${id}`, data)
  },
  
  deleteRole: (id) => {
    return httpInstance.delete(`/api/v1/roles/${id}`)
  },
  
  assignPermissions: (roleId, data) => {
    return httpInstance.post(`/api/v1/roles/${roleId}/permissions`, data)
  },
  
  assignUserRole: (userId, roleId) => {
    return httpInstance.post(`/api/v1/roles/${roleId}/users/${userId}`)
  },
  
  // ========== 权限管理 ==========
  getPermissions: () => {
    return httpInstance.get('/api/v1/permissions')
  },
  
  // ========== 字典管理 ==========
  getDictTypes: (params) => {
    return httpInstance.get('/api/v1/system/dict/types', { params })
  },
  
  getDictItems: (dictType) => {
    return httpInstance.get(`/api/v1/system/dict/items/${dictType}`)
  },
  
  createDictType: (data) => {
    return httpInstance.post('/api/v1/system/dict/types', data)
  },
  
  updateDictType: (id, data) => {
    return httpInstance.put(`/api/v1/system/dict/types/${id}`, data)
  },
  
  deleteDictType: (id) => {
    return httpInstance.delete(`/api/v1/system/dict/types/${id}`)
  }
}
```

### 4.2 权限工具函数

```javascript
// utils/permission.js
import { useUserStore } from '@/stores/user'

/**
 * 检查用户是否有指定角色
 */
export const hasRole = (role) => {
  const userStore = useUserStore()
  return userStore.hasRole?.(role) || false
}

/**
 * 检查用户是否有指定权限
 */
export const hasPermission = (permission) => {
  const userStore = useUserStore()
  return userStore.hasPermission?.(permission) || false
}

/**
 * 检查用户是否有任一权限
 */
export const hasAnyPermission = (permissionList) => {
  const userStore = useUserStore()
  return userStore.hasAnyPermission?.(permissionList) || false
}

/**
 * 检查用户是否有所有权限
 */
export const hasAllPermissions = (permissionList) => {
  const userStore = useUserStore()
  if (!userStore.hasPermission) return false
  return permissionList.every(p => userStore.hasPermission(p))
}

/**
 * 权限指令（用于模板中）
 */
export const permissionDirective = {
  mounted(el, binding) {
    const { value } = binding
    if (!hasPermission(value)) {
      el.style.display = 'none'
      // 或者直接移除元素
      // el.parentNode?.removeChild(el)
    }
  }
}
```

---

## 🛡️ 五、路由守卫增强

### 5.1 路由配置

```javascript
// router/index.js 中添加管理员路由
{
  path: '/admin',
  component: () => import('@/views/Admin_System/index.vue'),
  meta: { 
    theme: 'black', 
    title: '管理后台',
    requiresAuth: true,
    requiresRole: 'ADMIN'
  },
  children: [
    {
      path: '',
      redirect: '/admin/dashboard'
    },
    {
      path: 'dashboard',
      name: 'admin_dashboard',
      component: () => import('@/views/Admin_System/Dashboard/index.vue'),
      meta: { 
        title: '数据看板',
        permissions: ['ADMIN_MANAGEMENT_JOBSEEKER_DASHBOARD']
      }
    },
    {
      path: 'users',
      name: 'admin_users',
      component: () => import('@/views/Admin_System/Users/index.vue'),
      meta: { title: '用户管理' },
      children: [
        {
          path: 'jobseekers',
          name: 'admin_users_jobseekers',
          component: () => import('@/views/Admin_System/Users/Jobseekers/index.vue'),
          meta: { 
            title: '求职者管理',
            permissions: ['ADMIN_MANAGEMENT_JOBSEEKER_LIST']
          }
        },
        {
          path: 'recruiters',
          name: 'admin_users_recruiters',
          component: () => import('@/views/Admin_System/Users/Recruiters/index.vue'),
          meta: { 
            title: '招聘者管理',
            permissions: ['ADMIN_MANAGEMENT_RECRUITER_LIST']
          }
        }
      ]
    },
    {
      path: 'roles',
      name: 'admin_roles',
      component: () => import('@/views/Admin_System/Roles/index.vue'),
      meta: { 
        title: '角色权限管理',
        permissions: ['ADMIN_ROLE_CREATE']
      }
    },
    {
      path: 'complaints',
      name: 'admin_complaints',
      component: () => import('@/views/Admin_System/Complaints/index.vue'),
      meta: { 
        title: '投诉管理',
        permissions: ['ADMIN_MANAGEMENT_COMPLAINT_LIST']
      }
    },
    {
      path: 'feedback',
      name: 'admin_feedback',
      component: () => import('@/views/Admin_System/Feedback/index.vue'),
      meta: { 
        title: '意见反馈',
        permissions: ['ADMIN_MANAGEMENT_FEEDBACK_LIST']
      }
    },
    {
      path: 'customer-service',
      name: 'admin_customer_service',
      component: () => import('@/views/Admin_System/CustomerService/index.vue'),
      meta: { 
        title: '客服管理',
        permissions: ['ADMIN_MANAGEMENT_CUSTOMER_SERVICE_LIST']
      }
    },
    {
      path: 'dict',
      name: 'admin_dict',
      component: () => import('@/views/Admin_System/Dict/index.vue'),
      meta: { title: '字典管理' }
    },
    {
      path: 'system',
      name: 'admin_system',
      component: () => import('@/views/Admin_System/System/index.vue'),
      meta: { title: '系统设置' }
    }
  ]
}
```

### 5.2 路由守卫增强

```javascript
// router/index.js - 增强 beforeEach
import { hasRole, hasPermission, hasAnyPermission } from '@/utils/permission'

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  
  // 检查是否需要登录
  if (to.meta.requiresAuth && !userStore.userInfo) {
    ElMessage.warning('请先登录')
    next('/home')
    return
  }
  
  // 检查角色权限
  if (to.meta.requiresRole) {
    if (!hasRole(to.meta.requiresRole)) {
      ElMessage.error('您没有权限访问该页面')
      next('/home')
      return
    }
  }
  
  // 检查细粒度权限
  if (to.meta.permissions && to.meta.permissions.length > 0) {
    if (!hasAnyPermission(to.meta.permissions)) {
      ElMessage.error('您没有权限访问该功能')
      next('/home')
      return
    }
  }
  
  // 企业端访问检查（保留原有逻辑）
  if (to.meta.visit) {
    if (!userStore.userInfo) {
      return next(false)
    }
  }
  
  next()
})
```

---

## 🎯 六、实施步骤建议

### 阶段一：基础搭建（1-2天）
1. ✅ 创建目录结构
2. ✅ 创建 API 文件（apis/admin.js）
3. ✅ 增强用户 Store（添加权限相关状态和方法）
4. ✅ 创建权限工具函数（utils/permission.js）
5. ✅ 创建管理员系统布局组件（Admin_System/index.vue）

### 阶段二：核心功能（3-5天）
1. ✅ 实现路由配置和守卫
2. ✅ 实现数据看板页面
3. ✅ 实现用户管理（求职者/招聘者列表、详情）
4. ✅ 实现投诉管理
5. ✅ 实现意见反馈管理

### 阶段三：高级功能（2-3天）
1. ✅ 实现角色权限管理
2. ✅ 实现客服管理
3. ✅ 实现字典管理
4. ✅ 实现系统设置

### 阶段四：优化完善（1-2天）
1. ✅ 权限控制完善
2. ✅ UI/UX 优化
3. ✅ 错误处理完善
4. ✅ 性能优化

---

## ⚠️ 七、注意事项

### 7.1 安全性
- ✅ 所有管理员接口都需要 ADMIN 角色
- ✅ 前端权限检查只是用户体验优化，真正的权限验证在后端
- ✅ 敏感操作（删除、重置密码等）需要二次确认

### 7.2 性能优化
- ✅ 列表数据使用分页加载
- ✅ 使用虚拟滚动处理大量数据
- ✅ 合理使用缓存（权限数据、字典数据等）

### 7.3 用户体验
- ✅ 加载状态提示
- ✅ 操作成功/失败提示
- ✅ 表单验证
- ✅ 确认对话框（删除、重置密码等）

### 7.4 代码规范
- ✅ 组件命名规范（PascalCase）
- ✅ API 方法命名规范（动词开头）
- ✅ 统一的错误处理
- ✅ 统一的响应格式处理

---

## 📚 八、参考资源

### 后端接口文档
- ManagementController: `/api/v1/system/management/*`
- AdminController: `/api/v1/system/admin/*`
- RoleController: `/api/v1/roles/*`
- PermissionController: `/api/v1/permissions/*`
- SysDictAdminController: `/api/v1/system/dict/*`

### 参考实现
- 企业端布局：`views/Enterprise_System/index.vue`
- 用户 Store：`stores/user.js`
- HTTP 工具：`utils/http.js`

---

## 🚀 九、快速开始

1. **创建基础结构**
```bash
mkdir -p src/views/Admin_System/{Dashboard,Users/{Jobseekers,Recruiters},Roles,Complaints,Feedback,CustomerService,Dict,System}
```

2. **创建 API 文件**
```bash
touch src/apis/admin.js
```

3. **创建权限工具**
```bash
touch src/utils/permission.js
```

4. **开始开发第一个页面（数据看板）**

---

## 💡 十、最佳实践建议

1. **组件化开发**：将通用功能抽取为组件（表格、搜索、分页等）
2. **统一状态管理**：使用 Pinia 管理全局状态
3. **类型安全**：考虑使用 TypeScript（可选）
4. **代码复用**：参考企业端的实现，复用相似逻辑
5. **响应式设计**：确保在不同设备上都能良好显示
6. **错误处理**：统一的错误处理和用户提示
7. **日志记录**：重要操作记录日志（可选）

---

**祝开发顺利！如有问题，随时咨询。** 🎉

