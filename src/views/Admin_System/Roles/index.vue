<template>
  <div class="roles-management">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>角色权限管理</span>
          <el-button type="primary" @click="handleAdd">新增角色</el-button>
        </div>
      </template>
      <el-alert
        title="角色权限管理功能开发中..."
        type="info"
        :closable="false"
        show-icon
      />
    </el-card>
  </div>
</template>

<script setup>
const handleAdd = () => {
  // TODO: 实现新增角色功能
}
</script>

<style lang="scss" scoped>
.roles-management {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>

