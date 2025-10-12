<template>
    <div class="custom-select" :class="{ 'disabled': disabled }">
        <select class="select-element" :value="modelValue" @change="handleChange" :disabled="disabled">
            <option value="" disabled v-if="placeholder">{{ placeholder }}</option>
            <option v-for="option in options" :key="option.value" :value="option.value" :disabled="option.disabled">
                {{ option.label }}
            </option>
        </select>
        <div class="dropdown-icon">
            <slot name="dropdown-icon">
                <svg t="1758798881076" class="icon" viewBox="0 0 1024 1024" version="1.1"
                    xmlns="http://www.w3.org/2000/svg" p-id="3850" width="32" height="32">
                    <path
                        d="M814.592 348.2112l-261.7344 346.624a51.2 51.2 0 0 1-81.7152 0L209.408 348.2624A25.6 25.6 0 0 1 229.8368 307.2H794.112a25.6 25.6 0 0 1 20.48 41.0112z"
                        fill="#b58542" p-id="3851"></path>
                </svg>
            </slot>
        </div>
    </div>
</template>

<script setup>
defineProps({
    modelValue: {
        type: [String, Number],
        default: ''
    },
    options: {
        type: Array,
        default: () => []
    },
    placeholder: {
        type: String,
        default: '请选择'
    },
    disabled: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['update:modelValue', 'change'])

const handleChange = (event) => {
    emit('update:modelValue', event.target.value)
    emit('change', event.target.value)
}
</script>

<style lang="scss" scoped>
.custom-select.disabled {
    opacity: 0.6;
    cursor: not-allowed;
}
</style>
<style lang="scss" scoped>
.custom-select {
    position: relative;
    display: inline-block;
    // width: 114px;
    height: 56px;


    .select-element {
        width: 100%;
        height: 100%;
        padding: 0 16px;
        padding-right: 40px;
        text-align: center;
        background: #f2f2f2;
        border-radius: 8px;
        border: 1px solid transparent;
        appearance: none;
        -webkit-appearance: none;
        -moz-appearance: none;
        font-size: 18px;
        color: #333;
        cursor: pointer;
        outline: none;

        // 禁用状态
        &:disabled {
            background: #f5f5f5;
            color: #999;
            cursor: not-allowed;
        }

        // 选项样式
        option {
            padding: 8px 16px;
            background: white;
            color: #333;
        }
    }

    .dropdown-icon {
        position: absolute;
        right: 16px;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none; // 防止图标阻挡点击
        display: flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 16px;
    }
}

// 兼容性处理
.custom-select select::-ms-expand {
    display: none; // 隐藏IE默认下拉箭头
}
</style>