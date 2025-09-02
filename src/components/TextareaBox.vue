<template>
    <div class="textBox" :style="{ height: height }">
        <div class="tip">
            <div class="len">
                <span>{{ text?.length || 0 }}</span><span class="max">{{ maxLen }}</span>
            </div>
            <div v-show="showAi" @click="useAi" class="useAi uselink">Ai帮填</div>
        </div>
        <textarea :placeholder="placeholder" v-model="text" class="textCtx"></textarea>
    </div>
</template>

<script setup>
import { defineModel } from 'vue';
const text = defineModel()
const props = defineProps({
    maxLen: { type: Number, default: 500 },
    placeholder: { type: String, default: '' },
    height: { type: String, default: '200px' },
    showAi:{ type: Boolean, default: false },
})
const emit = defineEmits(['useAi'])
const useAi = () => {
    emit('useAi', text.value || '')
}
</script>

<style lang="scss" scoped>
.textBox {
    width: 100%;
    position: relative;
    background: #fff;
    border-radius: 8px;
    height: 100%;

    .tip {
        position: absolute;
        display: flex;
        align-items: center;
        gap: 8px;
        bottom: 20px;
        right: 16px;
        font-size: 18px;

        span.max::before {
            content: '/';
        }

        .useAi {
            font-size: 14px;
            color: #fff;
            padding: 4px 16px;
            background: #febc2f;
            border-radius: 21px;

            &:hover {
                background: #fac148;
            }
        }
    }

    .textCtx {
        box-sizing: border-box;
        font-size: 20px;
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