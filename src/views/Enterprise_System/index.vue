<!-- 企业端后台 访问根页面 -->
<template>
    <div class="enterprise-content">
        <div class="nav-enterprise-title" :class="{ 'nav-theme-black': $route.meta.theme === 'black' }">
            <div class="nav-bar">
                <div class="logo-container">
                    <img src="@/assets/images/和光通35@2x.png" @click="$router.push('/')" alt="和光通" class="logo">
                </div>
                <div class="nav-links">
                    <RouterLink class="item" to="/home">
                        <span>首页</span>
                    </RouterLink>
                    <RouterLink class="item" to="/position">
                        <span>职位管理</span>
                    </RouterLink>
                    <RouterLink class="item router-link-exact-active" to="/talent">
                        <span>搜索牛人</span>
                    </RouterLink>
                    <RouterLink class="item" to="/together">
                        <span>正在沟通</span>
                    </RouterLink>
                    <RouterLink class="item" to="/square">
                        <span>共创合作</span>
                    </RouterLink>
                    <RouterLink class="item" to="/square">
                        <span>经验广场</span>
                    </RouterLink>
                    <RouterLink class="item" to="/square">
                        <span>公司管理</span>
                    </RouterLink>
                </div>
            </div>
        </div>
        <div class="content">
           <div class="nav-enterprise-bar">

           </div>
        </div>
    </div>
</template>

<script setup>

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
        height: 100%;
        background-color: #f5f6fa;
      .nav-enterprise-bar{
        width: 100%;
        height: 64px;
        background-color: #ffffff;
      }
    }
}
</style>