<template>
    <PromptModel_white v-model="confirmModel1">
        <template #title>
            <div class="prmmpt-tip">
                <img src="@/assets/images/提示 icon@2x.png" alt="">
                <h3>删除后不可恢复，你确定删除吗？</h3>
            </div>
        </template>
        <template #default>
            <div class="prompt-content">
                <span>确定请点击，不删除请取消</span>
                <div class="btn-box">
                    <div class="btn" @click="confirmModel1 = false">取消</div>
                    <div class="btn sub" @click="successFn">确定</div>
                </div>
            </div>
        </template>
    </PromptModel_white>
</template>

<script setup>
import PromptModel_white from '@/components/PromptModel_white.vue';
const confirmModel1 = defineModel()
const emit = defineEmits(['success'])
const successFn = () => {
    confirmModel1.value = false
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