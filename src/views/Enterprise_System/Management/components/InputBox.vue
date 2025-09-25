<template>
    <div class="custom-input" :class="{ 'disabled': disabled, 'focused': isFocused }">
        <input
            class="input-element"
            :type="type"
            :value="modelValue"
            :placeholder="placeholder"
            :disabled="disabled"
            @input="handleInput"
            @focus="isFocused = true"
            @blur="isFocused = false"
        />
        <div class="input-icon" v-if="$slots.icon">
            <slot name="icon"></slot>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
    modelValue: {
        type: [String, Number],
        default: ''
    },
    type: {
        type: String,
        default: 'text'
    },
    placeholder: {
        type: String,
        default: '请输入'
    },
    disabled: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['update:modelValue', 'input'])
const isFocused = ref(false)

const handleInput = (event) => {
    emit('update:modelValue', event.target.value)
    emit('input', event.target.value)
}
</script>

<style lang="scss" scoped>
.custom-input {
    position: relative;
    display: flex;
    width: 200px;
    height: 38px;

    &.focused {
        .input-element {
            border-color: goldenrod;
            background: #f2f2f2;
        }
    }

    &.disabled {
        opacity: 0.6;
        cursor: not-allowed;

        .input-element {
            cursor: not-allowed;
        }
    }

    .input-element {
        width: 100%;
        height: 100%;
        padding: 0 16px;
        padding-right: 40px;
        background: #fff;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        font-size: 14px;
        color: #333;
        cursor: pointer;
        outline: none;
        transition: all 0.3s ease;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

        &::placeholder {
            color: #999;
        }

        // 聚焦状态
        &:focus {
            border-color: goldenrod;
            background: #f2f2f2;
        }

        // 悬停状态
        &:hover:not(:disabled) {
            border-color: #ccc;
        }

        // 禁用状态
        &:disabled {
            background: #f5f5f5;
            color: #999;
            cursor: not-allowed;
            border-color: #d9d9d9;
        }
    }

    .input-icon {
        position: absolute;
        right: 16px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 16px;
        color: #b58542;
    }
}

// 移动端优化
@media (max-width: 768px) {
    .custom-input {
        width: 100%;
        max-width: 200px;
    }
}
</style>
