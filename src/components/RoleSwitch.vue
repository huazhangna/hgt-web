<template>
  <div class="role-switch-container">
    <el-dropdown 
      trigger="click" 
      placement="bottom-end"
      @command="handleRoleSwitch"
      :disabled="!hasMultipleRoles"
    >
      <div class="role-switch-trigger" :class="{ 'has-multiple': hasMultipleRoles }">
        <span class="current-role-label">当前角色：</span>
        <span class="current-role-value">{{ currentRoleDisplay }}</span>
        <el-icon v-if="hasMultipleRoles" class="dropdown-icon">
          <ArrowDown />
        </el-icon>
      </div>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item 
            v-for="role in switchableRoles" 
            :key="role"
            :command="role"
            :disabled="role === currentRole"
            :class="{ 'is-current': role === currentRole }"
          >
            <div class="role-item">
              <span class="role-name">{{ getRoleDisplayName(role) }}</span>
              <el-icon v-if="role === currentRole" class="check-icon">
                <Check />
              </el-icon>
            </div>
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowDown, Check } from '@element-plus/icons-vue'
import { getCurrentRoleInfo } from '@/apis/user'

const userStore = useUserStore()

// 当前角色
const currentRole = computed(() => userStore.currentRole)

// 所有可用角色
const availableRoles = computed(() => userStore.roles || [])

// 可切换的角色（排除当前角色）
const switchableRoles = computed(() => {
  return availableRoles.value.filter(role => role !== currentRole.value)
})

// 是否有多个角色可以切换
const hasMultipleRoles = computed(() => {
  return availableRoles.value.length > 1
})

// 当前角色显示名称
const currentRoleDisplay = computed(() => {
  if (!currentRole.value) {
    return '未设置'
  }
  return getRoleDisplayName(currentRole.value)
})

// 获取角色显示名称
const getRoleDisplayName = (role) => {
  const roleMap = {
    'JOBSEEKER': '求职者',
    'RECRUITER': '招聘者',
    'ADMIN': '管理员',
    'SUPPORT': '客服',
    'SUPER_ADMIN': '超级管理员'
  }
  return roleMap[role] || role
}

// 处理角色切换
const handleRoleSwitch = async (targetRole) => {
  if (!targetRole || targetRole === currentRole.value) {
    return
  }

  try {
    // 确认对话框
    const confirmResult = await ElMessageBox.confirm(
      `确定要切换到"${getRoleDisplayName(targetRole)}"角色吗？切换后页面数据将刷新。`,
      '切换角色',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }
    ).catch(() => false)

    if (!confirmResult) {
      return
    }

    // 显示加载提示
    const loadingMessage = ElMessage({
      message: '正在切换角色...',
      type: 'info',
      duration: 0
    })

    try {
      // 调用切换角色方法
      const success = await userStore.switchRole(targetRole)

      // 关闭加载提示
      loadingMessage.close()

      if (success) {
        ElMessage.success({
          message: `已切换到"${getRoleDisplayName(targetRole)}"角色`,
          duration: 2000
        })

        // 刷新页面数据（可选）
        // 可以触发一个事件，让父组件刷新数据
        // 或者直接刷新页面
        setTimeout(() => {
          // 刷新当前页面
          window.location.reload()
        }, 500)
      } else {
        ElMessage.error('角色切换失败，请稍后重试')
      }
    } catch (error) {
      loadingMessage.close()
      console.error('角色切换异常:', error)
      ElMessage.error('角色切换失败: ' + (error.message || '未知错误'))
    }
  } catch (error) {
    // 用户取消操作，不处理
    if (error !== 'cancel') {
      console.error('角色切换确认异常:', error)
    }
  }
}

// 初始化：如果当前角色为空，尝试获取
const initCurrentRole = async () => {
  if (!currentRole.value && availableRoles.value.length > 0) {
    try {
      const response = await getCurrentRoleInfo()
      if (response && response.code === 200 && response.data) {
        const roleInfo = response.data
        if (roleInfo.currentRole) {
          userStore.setCurrentRole(roleInfo.currentRole)
        } else if (availableRoles.value.length > 0) {
          // 如果没有currentRole，使用第一个可用角色
          userStore.setCurrentRole(availableRoles.value[0])
        }
      }
    } catch (error) {
      console.warn('获取当前角色信息失败:', error)
      // 如果获取失败，使用第一个可用角色作为默认值
      if (availableRoles.value.length > 0) {
        userStore.setCurrentRole(availableRoles.value[0])
      }
    }
  }
}

// 组件挂载时初始化
import { onMounted } from 'vue'
onMounted(() => {
  initCurrentRole()
})
</script>

<style lang="scss" scoped>
.role-switch-container {
  display: inline-block;
}

.role-switch-trigger {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: default;
  font-size: 14px;
  color: #606266;

  &.has-multiple {
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
      background-color: #f5f7fa;
    }
  }

  .current-role-label {
    color: #909399;
    font-size: 12px;
  }

  .current-role-value {
    font-weight: 500;
    color: #303133;
  }

  .dropdown-icon {
    margin-left: 4px;
    font-size: 12px;
    color: #909399;
    transition: transform 0.2s;
  }
}

:deep(.el-dropdown-menu__item) {
  padding: 8px 16px;
  min-width: 150px;

  &.is-current {
    background-color: #f5f7fa;
    color: #409eff;
  }

  &.is-disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.role-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  .role-name {
    flex: 1;
  }

  .check-icon {
    margin-left: 8px;
    color: #409eff;
    font-size: 14px;
  }
}
</style>
