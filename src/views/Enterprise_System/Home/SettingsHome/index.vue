<template>
    <div class="base-setting-box">
        <div class="menu-box">
            <RouterLink to="/compsystem/home/setting">个人信息</RouterLink>
            <!-- <RouterLink to="/compsystem/home/setting/bind">账号与绑定</RouterLink>
            <RouterLink to="/compsystem/home/setting/sayhi">设置打招呼用语</RouterLink>
            <RouterLink to="/compsystem/home/setting/reminder">消息提醒</RouterLink> -->
        </div>
        <div class="router-content-box">
            <RouterView></RouterView>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.base-setting-box {
    padding: 24px 40px;
    height: 100%;
    align-items: start;
    display: flex;
    gap: 24px;

    .menu-box {
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        height: 812px;
        width: 217px;
        background: #ffffff;
        border-radius: 20px;

        a {
            position: relative;
            display: flex;
            font-size: 18px;
            color: #000000;
            padding-left: 32px;
            align-items: center;
            height: 73px;

            &:first-child {
                border-radius: 0 20px 0 0;
            }

            &.router-link-exact-active {
                background-image: var(--background-lightGolden);

                &::before {
                    position: absolute;
                    top: 0;
                    left: 0;
                    content: '';
                    display: block;
                    height: 100%;
                    width: 2px;
                    background-image: var(--background-golden);
                }
            }
        }
    }

    .router-content-box {
        flex: 1;
        flex-shrink: 0;
        height: 812px;
        background: #ffffff;
        border-radius: 30px;
    }
}
</style>