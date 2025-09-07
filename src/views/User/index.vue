<template>
    <div class="content-box">
        <div class="w">
            <div class="nav-menu">
                <div class="title">
                    简历内容
                </div>
                <div class="nav-bar">
                    <RouterLink class="item" to="/user"><span>个人信息</span></RouterLink>
                    <RouterLink class="item" to="/user/advantage"><span>个人优势</span></RouterLink>
                    <RouterLink class="item" to="/user/want"><span>期望职位</span></RouterLink>
                    <RouterLink class="item" to="/user/job"><span>工作经历</span></RouterLink>
                    <RouterLink class="item" to="/user/project"><span>项目经历</span></RouterLink>
                    <RouterLink class="item" to="/user/education"><span>教育经历</span></RouterLink>
                    <RouterLink class="item" to="/user/certificate"><span>资格证书</span></RouterLink>
                    <RouterLink class="item" to="/user/add"><span>自定义添加</span></RouterLink>
                </div>
            </div>
            <div class="user-router-box">
                <RouterView></RouterView>
            </div>
            <div class="more">
                
            </div>
        </div>
        <FooterView></FooterView>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.content-box {
    display: flex;
    flex-direction: column;
    padding-top: 24px;
    width: 100%;
    height: calc(100vh - 64px);
    background-color: #eeeded;
    overflow: auto;
    gap: 24px;

    &::-webkit-scrollbar {
        display: none;
    }

    .w {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: start;
        gap: 24px;

        .nav-menu {
            flex: 1;
            background: #ffffff;
            border-radius: 20px;
            min-height: 300px;
            padding-bottom: 16px;

            .title {
                display: flex;
                justify-content: center;
                align-items: center;
                background-color: #fdfbf7;
                border-radius: 20px 20px 0 0;
                width: 100%;
                height: 60px;
            }

            .nav-bar {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .item {
                    display: flex;
                    align-items: center;
                    padding-left: 30%;
                    height: 41px;
                    color: #000;

                    &.router-link-exact-active {
                        background-color: #f7f7f7;

                        span {
                            color: transparent;
                            background-clip: text;
                            -webkit-background-clip: text;
                            background-image: var(--background-golden);
                        }
                    }
                }
            }
        }

        .more {
            flex: 2;
            background: #ffffff;
            border-radius: 20px;
            min-height: 300px;
        }

        .user-router-box {
            flex: 5;
            min-height: calc(100vh - 64px - 48px - 288px);
        }
    }
}
</style>