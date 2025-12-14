<template>
    <!-- 如果路由 meta 中 hideLayout 为 true，则不显示左侧导航，直接显示内容 -->
    <div class="settings-box" v-if="shouldHideLayout">
        <RouterView></RouterView>
    </div>
    <div class="settings-box" v-else>
        <div class="w">
            <div class="left">
                <h3 class="title-nav">个人设置</h3>
                <div class="nav-box">
                    <RouterLink to="/home/my/settings/basic-info" class="item">基础信息</RouterLink>
                </div>
            </div>
            <div class="right">
                <RouterView></RouterView>
            </div>
        </div>
    </div>
</template>

<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router';
import { computed } from 'vue';

const route = useRoute()

// 判断是否应该隐藏左侧导航（根据路由 meta）
const shouldHideLayout = computed(() => {
    return route.meta?.hideLayout === true
})
</script>

<style lang="scss" scoped>
.settings-box {
    padding: 24px;
    padding-bottom: 0;
    height: 100%;
    overflow: auto;
    background-color: #f1f3f8;

    &::-webkit-scrollbar {
        display: none;
    }

    // 当隐藏布局时，不设置背景色和内边距
    &:has(> :not(.w)) {
        padding: 0;
        background-color: transparent;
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
