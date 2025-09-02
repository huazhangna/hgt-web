<template>
    <div class="column-box" @mouseover="showEdit = true" @mouseleave="showEdit = false">
        <div class="editCtx" v-show="showEdit" @click="toggleEdit">
            <div class="btn">
                <span>添加</span>
            </div>
        </div>
        <div class="nav-title">{{ text.title }}</div>
        <div class="item" v-for="(item, index) in text.content" :key="index">
            <span>{{ item }}</span>
            <div class="editCtx" v-show="showEdit" @click="toggleEdit">
                <div class="btn">
                    <span>编辑</span>
                </div>
                <div class="btn">
                    <span>删除</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from 'vue';
const showEdit = ref(false)
const text = defineModel()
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
            box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
        }
    }

    .content-display {
        display: block;
        white-space: pre-wrap;
        word-wrap: break-word;
        overflow: hidden;
        transition: height 0.3s ease;
        line-height: 1.6;
        padding: 2px 0;
        min-height: 60px;
    }

    .editCtx {
        position: absolute;
        display: flex;
        gap: 16px;
        align-items: center;
        top: 16px;
        right: 16px;

        .btn {

            padding: 4px 32px;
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
                transform: scale(1.01);
                box-shadow: 0 0px 2px rgba(0, 0, 0, 0.1);
            }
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

        .editCtx {
            top: 50%;
            right: 0;
            transform: translateY(-50%);
        }
    }

    span:not(.editCtx span) {
        font-size: 16px;
        line-height: 1.6;
    }
}
</style>
