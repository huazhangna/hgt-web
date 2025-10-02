<template>
    <div class="top-nav-box">
        <div class="w">
            <breadcrumb></breadcrumb>
            <div class="user-info-box">

            </div>
            <div class="router-user-menu">
                <RouterLink to="/home/my/dynamic">动态</RouterLink>
                <RouterLink to="/home/my/hunting">我的求职</RouterLink>
                <RouterLink to="/home/my/creation">共创项目</RouterLink>
                <RouterLink to="/home/my/collection">我的收藏</RouterLink>
                <RouterLink to="/home/my/follow">我的关注</RouterLink>
            </div>
        </div>
    </div>
    <div class="content-router-box">
        <div class="w">
            <RouterView></RouterView>
        </div>
    </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router';


</script>

<style lang="scss" scoped>
.top-nav-box {
    height: 406px;

    .router-user-menu {
        display: flex;
        gap: 40px;
        height: 60px;

        a {
            position: relative;
            display: flex;
            align-items: center;
            font-size: 20px;
            height: 100%;
            color: #000;

            &.router-link-exact-active {
                color: transparent;
                font-weight: 800;
                background-clip: text;
                background-image: var(--background-golden);

                &::after {
                    position: absolute;
                    content: '';
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    border-radius: 62px;
                    background-image: var(--background-golden);
                }
            }
        }
    }
}
</style>