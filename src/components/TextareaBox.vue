<template>
    <div class="textBox" :class="{ 'is-error': error, 'is-disabled': disabled }">
        <div class="tip">
            <div class="len">
                <span>{{ text?.length || 0 }}</span><span class="max">{{ maxLen }}</span>
            </div>
            <!-- <div v-show="showAi && !disabled" @click="useAi" class="useAi uselink">Ai帮填</div> -->
        </div>
        <textarea 
            :placeholder="placeholder" 
            :value="text" 
            @input="handleInput($event)" 
            @blur="handleBlur"
            :disabled="disabled"
            class="textCtx"
        ></textarea>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const text = defineModel()
const props = defineProps({
    maxLen: { type: Number, default: 500 },
    placeholder: { type: String, default: '' },
    showAi: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false } // 新增 disabled 属性
})

const emit = defineEmits(['useAi', 'update:modelValue', 'blur'])

const useAi = () => {
    if (props.disabled) return; // 禁用状态下不执行
    emit('useAi', text.value || '')
}

const handleInput = (event) => {
    if (props.disabled) return; // 禁用状态下不处理输入
    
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
    try{
        if (props.disabled) return; // 禁用状态下不触发 blur 事件
        emit('blur')        
    }catch(e){
        console.log(e)
    }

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

    &.is-disabled {
        background: #f5f5f5;
        border-color: #d9d9d9;
        cursor: not-allowed;

        .tip {
            .useAi {
                background: #d9d9d9;
                color: #bfbfbf;
                cursor: not-allowed;

                &:hover {
                    background: #d9d9d9;
                }
            }
        }

        .textCtx {
            background: #f5f5f5;
            color: #bfbfbf;
            cursor: not-allowed;

            &::placeholder {
                color: #bfbfbf;
            }
        }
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
            padding: 0px 16px;
            background: #febc2f;
            border-radius: 21px;
            cursor: pointer;
            transition: background-color 0.3s ease;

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
        transition: all 0.3s ease;

        &:disabled {
            background: #fff;
            color: #bfbfbf;
            cursor: not-allowed;
        }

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
