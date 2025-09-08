<template>
    <PromptModel_white v-model="confirmModel">
        <template #title>
            <div class="prmmpt-tip">
                <img src="@/assets/images/提示 icon@2x.png" alt="">
                <h3>有内容没有保存，确定退出编辑吗？</h3>
            </div>
        </template>
        <template #default>
            <div class="prompt-content">
                <span>退出编辑后，更新的内容不会自动保存</span>
                <div class="btn-box">
                    <div class="btn" @click="confirmModel = false">取消</div>
                    <div class="btn sub" @click="successFn">确定</div>
                </div>
            </div>
        </template>
    </PromptModel_white>
</template>

<script setup>
import PromptModel_white from '@/components/PromptModel_white.vue';
const confirmModel = defineModel()
const emit = defineEmits(['success'])
const successFn = () => {
    confirmModel.value = false
    emit('success')
}
</script>

<style lang="scss" scoped>
.prmmpt-tip {
    display: flex;
    align-items: center;
    gap: 2px;

    img {
        width: 28px;
        height: 28px;
    }
}

.prompt-content {
    display: flex;
    flex-direction: column;
    gap: 36px;
    width: 447px;

    span {
        font-size: 16px;
        color: #666666;
    }

    .btn-box {
        display: flex;
        justify-content: end;
        gap: 16px;

        .btn {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 113px;
            height: 46px;
            border: 1px solid #000000;
            border-radius: 8px;

            &.sub {
                border: none;
                background-image: var(--background-golden);
                color: #fff;
            }
        }
    }
}
</style>