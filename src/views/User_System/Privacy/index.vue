<template>
    <div class="privacy-box">
        <div class="w">
            <div class="left">
                <h3 class="title-nav">隐私保护</h3>
                <div class="nav-box">
                    <RouterLink to="/home/privacy/block" class="item">屏蔽公司</RouterLink>
                    <RouterLink to="/home/privacy/view" class="item">老板查看权限</RouterLink>
                </div>
            </div>
            <div class="right">
                <RouterView></RouterView>
            </div>
        </div>
    </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router';


</script>

<style lang="scss" scoped>
.privacy-box {
    padding: 24px;
    padding-bottom: 0;
    height: 100%;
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
                font-weight: 400;
                padding-left: 28px;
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