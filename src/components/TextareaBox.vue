<template>
    <div class="textBox" :class="{ 'is-error': error }">
        <div class="tip">
            <div class="len">
                <span>{{ text?.length || 0 }}</span><span class="max">{{ maxLen }}</span>
            </div>
            <div v-show="showAi" @click="useAi" class="useAi uselink">Ai帮填</div>
        </div>
        <textarea :placeholder="placeholder" :value="text" @input="handleInput($event)" @blur="handleBlur"
            class="textCtx"></textarea>
    </div>
</template>

<script setup>
import { ref, watch, defineModel } from 'vue';

const text = defineModel()
const props = defineProps({
    maxLen: { type: Number, default: 500 },
    placeholder: { type: String, default: '' },
    showAi: { type: Boolean, default: false },
    error: { type: Boolean, default: false }
})

const emit = defineEmits(['useAi', 'update:modelValue', 'blur'])

const useAi = () => {
    emit('useAi', text.value || '')
}

const handleInput = (event) => {
    let value = event.target.value
    if (props.maxLen && value.length > props.maxLen) {
        value = value.slice(0, props.maxLen)
        event.target.value = value
    }

    // 更新 Vue 的响应式数据
    text.value = value
    emit('update:modelValue', value)
}

const handleBlur = () => {
    emit('blur')
}
</script>

<style lang="scss" scoped>
.textBox {
    width: 100%;
    position: relative;
    background: #fff;
    border-radius: 8px;
    height: 200px;
    border: 1px solid #e0e0e0;
    transition: border-color 0.3s ease;

    &.is-error {
        border-color: #ff4d4f;
    }

    .tip {
        position: absolute;
        display: flex;
        align-items: center;
        gap: 8px;
        bottom: 10px;
        right: 16px;
        font-size: 18px;
        background-color: inherit;
        z-index: 1;

        span.max::before {
            content: '/';
        }

        .useAi {
            font-size: 14px;
            color: #fff;
            padding: 4px 16px;
            background: #febc2f;
            border-radius: 21px;
            cursor: pointer;

            &:hover {
                background: #fac148;
            }
        }
    }

    .textCtx {
        box-sizing: border-box;
        font-size: 18px;
        padding: 24px;
        margin: 0;
        border: none;
        outline: none;
        white-space: pre-wrap;
        word-wrap: break-word;
        background-color: transparent;
        width: 100%;
        height: 100%;
        resize: none;
        font-family: 'PingFang SC', 'PingFang SC-400';

        &::-webkit-scrollbar {
            display: none !important;
        }

        &::placeholder {
            font-size: 18px;
            color: #a8abb2;
        }
    }
}
</style>
