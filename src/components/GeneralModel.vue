<!-- Modal.vue -->
<template>
  <div v-if="modelValue" class="modal-overlay" >
    <div class="modal-container">
      <button class="close-btn" @click="closeModal">
        <slot name="close-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </slot>
      </button>
      

      <div class="modal-content">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])
const closeModal = () => {
  emit('update:modelValue', false)
}
</script>

<style scoped>
/* 遮罩层样式 */
.modal-overlay {
  position: fixed;
  box-sizing: border-box;
  padding: 10%;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: start;
  z-index: 1000;
}

/* 模态框容器 */
.modal-container {
  position: relative;
  background-color: white;
  border-radius: 8px;
  padding: 24px;
  min-width: 300px;
  max-width: 80%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* 关闭按钮 */
.close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #666;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #333;
}

/* 内容区域 */
.modal-content {
  margin-top: 16px;
}
</style>
