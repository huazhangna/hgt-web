<template>
    <div class="notice-box">
        <div class="w">
            <div class="left">
                <h3 class="title-nav">消息通知</h3>
                <div class="nav-box">
                    <RouterLink to="/home/notice/quick-replies" class="item">常用语({{allNum}}条)</RouterLink>
                    <!-- <RouterLink to="/home/notice/greetings" class="item">设置打招呼语</RouterLink> -->
                    <RouterLink to="/home/notice/reminders" class="item">消息提醒</RouterLink>
                </div>
            </div>
            <div class="right">
                <RouterView></RouterView>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref,provide } from 'vue'
import { RouterLink, RouterView } from 'vue-router';
const allNum = ref(0)

const getAllNum = (num) => {
    allNum.value = num
    console.log("12333", allNum)
}
provide("getAllNum", getAllNum)
</script>

<style lang="scss" scoped>
.notice-box {
    padding: 24px;
    height: 100vh;
    overflow: auto;
    background-color: #f1f3f8;

    &::-webkit-scrollbar {
        display: none;
    }

    .w {
        display: flex;
        gap: 24px;

        .left {
            width: 217px;
            height: 812px;
            background: #ffffff;
            border-radius: 20px;

            .title-nav {
                display: flex;
                align-items: center;
                font-size: 20px;
                padding: 32px;
                padding-left: 28px;
                font-weight: 400;
            }

            .nav-box {
                display: flex;
                flex-direction: column;

                a.item {
                    position: relative;
                    font-size: 18px;
                    display: flex;
                    align-items: center;
                    height: 73px;
                    padding-left: 30px;
                    color: #000;

                    &.router-link-exact-active {
                        background-image: var(--background-lightGolden3);

                        &::before {
                            position: absolute;
                            left: 0;
                            top: 0;
                            display: block;
                            content: '';
                            width: 2px;
                            height: 100%;
                            background-image: var(--background-golden);
                        }
                    }
                }
            }
        }

        .right {
            flex: 1;
            height: 812px;
            background: #ffffff;
            border-radius: 20px;
        }
    }
}
</style>