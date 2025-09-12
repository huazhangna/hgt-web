<!-- 企业端后台 访问根页面 -->
<template>
    <div class="enterprise-content">
        <div class="nav-enterprise-title" :class="{ 'nav-theme-black': $route.meta.theme === 'black' }">
            <div class="nav-bar">
                <div class="logo-container">
                    <img src="@/assets/images/和光通35@2x.png" @click="$router.push('/')" alt="和光通" class="logo">
                </div>
                <div class="nav-links">
                    <RouterLink class="item" to="/compsystem">
                        <span>首页</span>
                    </RouterLink>
                    <RouterLink class="item" to="/compsystem/position"
                        :class="{ 'router-link-exact-active': $route.path.split('/')[2]?.includes('position') }">
                        <span>职位管理</span>
                    </RouterLink>
                    <RouterLink class="item" to="/compsystem/expert">
                        <span>搜索牛人</span>
                    </RouterLink>
                    <RouterLink class="item" to="/compsystem/dialogue">
                        <span>正在沟通</span>
                    </RouterLink>
                    <RouterLink class="item" to="/compsystem/together">
                        <span>共创合作</span>
                    </RouterLink>
                    <RouterLink class="item" to="/compsystem/square">
                        <span>经验广场</span>
                    </RouterLink>
                    <RouterLink class="item" to="/compsystem/management">
                        <span>公司管理</span>
                    </RouterLink>
                </div>
            </div>
        </div>
        <div class="content">
            <div class="nav-enterprise-bar">
                <div class="now_path" @click="() => $route.path.split('/').length > 3 ? $router.back() : null">
                    <img v-show="$route.path.split('/').length > 3" src="@/assets/images/前 icon@2x.png" class="left"> {{
                    routeName }}
                </div>
                <div class="control">
                    <div class="message">
                        <span>消息</span>
                        <span class="num">99+</span>
                    </div>
                    <div class="interview">
                        <span>面试</span>
                    </div>
                    <div class="myCustomer">
                        我的客服
                    </div>
                    <div class="userBox">
                        <span>赵飞翔</span>
                        <div class="pic">
                            <img src="@/assets/images/头像7_1@2x.png" alt="" class="picImg">
                        </div>
                    </div>
                </div>
            </div>
            <div class="router-content">
                <RouterView></RouterView>
            </div>
        </div>
    </div>
    <CompanyProofDrawer v-model="proofDeawer"></CompanyProofDrawer>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { onBeforeRouteUpdate, useRoute } from 'vue-router';
import CompanyProofDrawer from '../Other/CompanyProof/CompanyProofDrawer.vue';
const route = useRoute()
const routeName = ref('')
const proofDeawer = ref(true)

// 获取路由名
onMounted(() => {
    routeName.value = route.meta.title || ''
})
onBeforeRouteUpdate(async (to) => {
    routeName.value = to.meta.title || ''
})
</script>

<style lang="scss" scoped>
.enterprise-content {
    display: flex;
    background-color: #f5f6fa;

    .nav-enterprise-title {
        user-select: none;
        height: 100vh;
        width: 160px;

        .nav-bar {
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: start;
            align-items: center;

            .logo-container {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 60px;
                width: 160px;

                img {
                    width: 107px;
                    height: 36px;
                }
            }

            .nav-links {
                display: flex;
                width: 100%;
                flex-direction: column;
                background-color: #f5f6fa;

                a {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 100%;
                    height: 66px;
                    background-color: var(--themeBlack-enterprise-backagecolor);



                    &.router-link-exact-active {
                        background-color: inherit;

                        span {
                            background-clip: text;
                            -moz-background-clip: text;
                            color: transparent;
                            font-weight: 800;
                            background-image: var(--background-golden);
                        }

                        &+a {
                            border-radius: 0 10px 0 0;
                        }
                    }
                }
            }
        }
    }

    .content {
        flex: 1;
        height: 100vh;
        background-color: #f5f6fa;

        .nav-enterprise-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 40px;
            width: 100%;
            height: 64px;
            background-color: #ffffff;
            font-size: 18px;

            .now_path {
                display: flex;
                align-items: center;

                img.left {
                    width: 20px;
                }
            }

            .control {
                display: flex;
                gap: 36px;
                align-items: center;

                .message {
                    display: flex;
                    column-gap: 2px;
                    align-items: center;

                    span.num {
                        padding: 1px 8px;
                        border-radius: 34px;
                        background: #ff5f57;
                        color: #fff;
                    }
                }

                .userBox {
                    display: flex;
                    align-items: center;
                    gap: 10px;

                    .pic {
                        border-radius: 50%;
                        overflow: hidden;
                        width: 40px;
                        height: 40px;
                        background: #666666;

                        img.picImg {
                            width: 100%;
                            height: 100%;
                        }
                    }
                }
            }
        }

        .router-content {
            height: calc(100% - 64px);
            overflow: auto;
        }
    }
}
</style>