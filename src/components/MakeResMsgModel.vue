<template>
    <PromptModel v-model="showMakeResume">
        <template #title>
            <h3 class="tip">温馨提示</h3>
        </template>
        <template #default>
            <div class="showMakebox">
                <span class="msg">您还没有简历，一份完整的简历可大幅提升获得工作的概率</span>
                <div class="btnBox">
                    <div class="btn goldenBorder close" @click="showMakeResume = false">
                        <span>暂不考虑</span>
                    </div>
                    <div class="btn suss" @click="success">
                        <span>前往创建简历</span>
                    </div>
                </div>
            </div>
        </template>
    </PromptModel>
</template>

<script setup>
import PromptModel from '@/components/PromptModel1.vue';
const showMakeResume = defineModel()
const emit = defineEmits(['success'])
import { useUserStore } from '@/stores/user';

const userStore = useUserStore()
const success = () => {
    console.log("userStore", userStore.userInfo);
    if (userStore.userInfo.user && userStore.userInfo.user.hasResume == 0) {
        showMakeResume.value = false
        emit('success')
    }
    if (userStore.userInfo.user && userStore.userInfo.user.hasResume == 1) {
        alert("您已有简历，无需创建")
    }
}
</script>

<style lang="scss" scoped>
.tip {
    font-size: 24px;
}

.showMakebox {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-top: 24px;
    width: 500px;

    span.msg {
        font-size: 16px;
    }

    .btnBox {
        margin-top: 32px;
        display: flex;

        justify-content: end;
        align-items: center;
        gap: 16px;

        .btn {
            display: flex;
            font-size: 16px;
            justify-content: center;
            align-items: center;
            border-radius: 8px;
            padding: 12px 40px;

            &.close {
                background-color: #fff;

                span {
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }

            &.suss {
                background-image: var(--background-golden);
                color: #fff;
            }
        }
    }
}
</style>