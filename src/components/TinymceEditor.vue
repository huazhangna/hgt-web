<template>
  <div class="tinymce-editor-wrapper">
    <el-input
      v-model="content"
      type="textarea"
      :rows="10"
      :placeholder="placeholder"
      @input="handleInput"
      class="tinymce-textarea"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  height: {
    type: Number,
    default: 300
  },
  placeholder: {
    type: String,
    default: '请输入内容...'
  }
})

const emit = defineEmits(['update:modelValue', 'input'])

const content = ref(props.modelValue || '')

// 监听外部值变化
watch(() => props.modelValue, (newVal) => {
  if (newVal !== content.value) {
    content.value = newVal || ''
  }
}, { immediate: true })

// 处理输入
const handleInput = (value) => {
  content.value = value
  emit('update:modelValue', value)
  emit('input', value)
}
</script>

<style lang="scss" scoped>
.tinymce-editor-wrapper {
  width: 100%;
  
  .tinymce-textarea {
    :deep(.el-textarea__inner) {
      min-height: 150px;
      font-size: 14px;
      line-height: 1.6;
      resize: vertical;
    }
  }
}
</style>

