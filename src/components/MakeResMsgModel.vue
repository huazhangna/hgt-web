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
import PromptModel from '@/components/PromptModel2.vue';
const showMakeResume = defineModel('showMakeReaume')
const emit = defineEmits(['success'])
import { useUserStore } from '@/stores/user';

const userStore = useUserStore()
const status = defineModel('status')
const success = () => {
    console.log("userStore", userStore.userInfo);
    
    // 安全检查：确保 userInfo 存在
    if (!userStore.userInfo) {
        console.warn('MakeResMsgModel: userInfo 为空，无法判断简历状态')
        return
    }
    
    // 安全访问 hasResume，支持两种数据结构：
    // 1. 扁平结构：userInfo.hasResume（setInfo 展开 user 字段后）
    // 2. 嵌套结构：userInfo.user.hasResume（某些场景下保留嵌套结构）
    const hasResume = userStore.userInfo.hasResume ?? userStore.userInfo.user?.hasResume
    
    // 查看是否存在简历，如果不存在 则跳转至简历创建页面
    if (hasResume == 0) {
        showMakeResume.value = false
        emit('success')
    } else if (hasResume == 1) {
        alert("您已有简历，无需创建")
    } else {
        // hasResume 为 undefined 或 null 的情况
        console.warn('MakeResMsgModel: 无法获取简历状态，hasResume 为', hasResume)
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