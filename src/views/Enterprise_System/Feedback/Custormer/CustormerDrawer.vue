<template>
    <el-drawer @before-close="closeFn" size="66%" class="roundedDrawer" v-model="openDrawer">
        <template #header>
            <h3 style="padding-left: 20px;">我的客服</h3>
        </template>
        <template #default>
            <div class="custormer-box">
                <div class="left">
                    <BotHelp @question-selected="handleQuestionSelected"></BotHelp>
                </div>
                <div class="right">
                    <Chat ref="chatRef"></Chat>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { ref } from 'vue';
import BotHelp from './BotHelp/index.vue'
import Chat from './Chat/index.vue'

const openDrawer = defineModel()
const chatRef = ref(null)

// 处理问题选择
const handleQuestionSelected = (question) => {
    if (chatRef.value) {
        chatRef.value.sendQuestion(question)
    }
}

const closeFn = function () {
    console.log('关闭客服抽屉');
}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    position: relative;
    height: 100%;

    .custormer-box {
        display: flex;
        height: 100%;
        background-color: #f2f4f7;

        .left {
            flex-shrink: 0;
            flex: 1;
            height: 100%;
        }

        .right {
            flex-shrink: 0;
            flex: 2;
            height: 100%;
        }
    }
}
</style>