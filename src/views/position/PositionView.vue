<template>
    <div class="flexd-navBar">
        <div class="w">
            <div class="title">
                <h3>推荐</h3>
                <span class="change">切换行业</span>
                <div class="hunting">
                    <img src="@/assets/images/添加期望@2x.png" alt="">
                    <span>添加求职期望</span>
                </div>
            </div>
            <div class="searchBar">
                <div class="search-content">
                    <div class="text">
                        <img class="logo" src="@/assets/images/搜索icon@2x.png" alt="">
                        <input type="text" placeholder="搜索职位、公司、技能...">
                    </div>
                    <div class="text">
                        <img class="logo" src="@/assets/images/定位 icon@2x.png" alt="">
                        西安
                    </div>
                </div>
                <div class="search-btn">搜索</div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.flexd-navBar {
    width: 100%;
    height: 72px;
    background-color: var(--themeBlack-backagecolor);

    .w {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 100%;

        .title {
            display: flex;
            align-items: center;

            h3 {
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                margin-right: 15px;
            }

            span {
                color: #e0e0e0;
            }

            span.change {
                display: inline-block;
                font-size: 16px;
                padding: 1px 7.5px;
                border-radius: 8px;
                background-color: rgba(102, 102, 102, 0.35);
            }

            .hunting {
                img {
                    width: 24px;
                    height: 24px;
                    vertical-align: middle;
                    margin-right: 4px;
                }

                margin-left: 40px;
                font-size: 20px;
            }
        }

        .searchBar {
            display: flex;
            justify-content: space-between;
            width: 821px;
            height: 48px;
            border-radius: 8px;
            overflow: hidden;
            background-color: antiquewhite;

            .search-content {
                flex: 1;
                height: 100%;
                padding: 0 20px;
                display: flex;
                justify-content: space-between;
                background-color: #e0e0e0;

                .text {
                    height: 100%;
                    display: flex;
                    color: #666666;
                    justify-content: center;
                    align-items: center;
                    text-overflow: ellipsis;

                    input {
                        outline: 0;
                        border: 0;
                        background-color: #e0e0e0;
                        font-size: 18px;
                        padding: 0 10px;
                    }

                    .logo {
                        width: 24px;
                        height: 24px;
                        margin-right: 2px;
                        vertical-align: middle;
                    }
                }
            }

            .search-btn {
                display: flex;
                justify-content: center;
                align-items: center;
                color: #fff;
                font-size: 20px;
                width: 200px;
                background: var(--background-golden);
            }
        }
    }
}
</style>