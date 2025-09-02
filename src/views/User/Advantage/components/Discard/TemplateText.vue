<template>
    <div class="column-box" @mouseover="showEdit = true" @mouseleave="showEdit = false">
        <div class="editCtx" v-show="showEdit" @click="toggleEdit">
            <span>{{ edit ? '保存' : '编辑' }}</span>
        </div>
        <div class="nav-title">{{ text.title }}</div>
        <div class="item">
            <span v-if="!edit" class="content-display">
                {{ text.content }}
            </span>
            <textarea v-else v-model="text.content" ref="textareaRef"></textarea>
        </div>
    </div>
</template>

<script setup>
import { ref, nextTick } from 'vue';

const text = defineModel()
const edit = ref(false)
const showEdit = ref(false)
const textareaRef = ref(null)
const contentHeight = ref(60) // 默认高度

// 调整文本域高度
const adjustTextareaHeight = () => {
    if (!textareaRef.value) return
    textareaRef.value.style.height = 'auto'
    const newHeight = textareaRef.value.scrollHeight
    textareaRef.value.style.height = newHeight + 'px'
    contentHeight.value = newHeight
}

const toggleEdit = async () => {
    if (edit.value) {
        // 保存时更新内容高度
        if (textareaRef.value) {
            contentHeight.value = textareaRef.value.scrollHeight
        }
        edit.value = false
    } else {
        // 进入编辑模式
        edit.value = true
        showEdit.value = true
        // 等待DOM更新后调整文本域高度
        await nextTick()
        adjustTextareaHeight()
        // 自动聚焦
        if (textareaRef.value) {
            textareaRef.value.focus()
        }
    }
}
</script>

<style lang="scss" scoped>
.column-box {
    position: relative;
    padding: 16px;
    border-radius: 6px;
    transition: background-color 0.3s ease;

    &:hover {
        background-color: #f7f7f7;
    }

    textarea {
        width: 100%;
        outline: none;
        border: 1px solid #e0e0e0;
        border-radius: 4px;
        resize: none;
        font-size: 16px;
        line-height: 1.6;
        padding: 8px 12px;
        font-family: inherit;
        overflow: hidden;
        min-height: 60px;
        transition: border-color 0.3s ease;
        box-sizing: border-box;

        &:focus {
            border-color: #dbbc88;
        }
    }

    .content-display {
        display: block;
        white-space: pre-wrap;
        /* 保留换行和空格 */
        word-wrap: break-word;
        overflow: hidden;
        transition: height 0.3s ease;
        line-height: 1.6;
        padding: 2px 0;
        min-height: 60px;
    }

    .editCtx {
        position: absolute;
        top: 16px;
        right: 16px;
        padding: 6px 16px;
        border-radius: 20px;
        background-image: var(--background-lightGolden2);
        cursor: pointer;
        z-index: 10;
        transition: all 0.3s ease;

        span {
            font-size: 14px;
            font-weight: 500;
            color: transparent;
            background-image: var(--background-golden);
            background-clip: text;
            -webkit-background-clip: text;
        }

        &:hover {
            transform: scale(1.05);
        }
    }

    .nav-title {
        display: flex;
        align-items: center;
        position: relative;
        font-weight: 800;
        margin-bottom: 20px;
        gap: 4px;
        font-size: 20px;

        &::before {
            content: '';
            display: block;
            width: 4px;
            height: 20px;
            background-image: var(--background-golden);
            border-radius: 2px;
        }
    }

    .item {
        position: relative;
    }

    span:not(.editCtx span) {
        font-size: 16px;
        line-height: 1.6;
    }
}
</style>
