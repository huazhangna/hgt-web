<template>
  <el-form :inline="true" :model="modelValue" class="search-form" :label-width="labelWidth">
    <slot />
    <el-form-item v-if="showButtons">
      <el-button type="primary" @click="handleSearch">搜索</el-button>
      <el-button @click="handleReset">重置</el-button>
      <slot name="extra-buttons" />
    </el-form-item>
  </el-form>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  },
  labelWidth: {
    type: String,
    default: 'auto'
  },
  showButtons: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue', 'search', 'reset'])

const handleSearch = () => {
  emit('search')
}

const handleReset = () => {
  emit('reset')
}
</script>

<style lang="scss" scoped>
.search-form {
  margin-bottom: 20px;
}
</style>

