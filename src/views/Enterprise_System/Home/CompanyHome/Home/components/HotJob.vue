<template>
    <div class="box-card">
        <div class="title">
            <h3>热招职业</h3>
            <div class="moreBox">
                <span>查看更多职位</span>
                <img src="@/assets/images/更多 icon_1@2x.png" class="more">
            </div>
        </div>
        <div class="currentJob-box">
            <div class="item">
                <div class="top">
                    <h3>高级客服经理</h3>
                    <h3 class="salary">8-12K</h3>
                </div>
                <div class="bottom">
                    <div class="tags">
                        <span class="tag">经验不限</span>
                        <span class="tag">本科</span>
                        <span class="tag">全职</span>
                    </div>
                    <div class="address">西安</div>
                </div>
            </div>
            <div class="item">
                <div class="top">
                    <h3>电商客服经理</h3>
                    <h3 class="salary">8-12K</h3>
                </div>
                <div class="bottom">
                    <div class="tags">
                        <span class="tag">经验不限</span>
                        <span class="tag">本科</span>
                        <span class="tag">全职</span>
                    </div>
                    <div class="address">西安</div>
                </div>
            </div>
            <div class="item">
                <div class="top">
                    <h3>教育客服经理</h3>
                    <h3 class="salary">8-12K</h3>
                </div>
                <div class="bottom">
                    <div class="tags">
                        <span class="tag">经验不限</span>
                        <span class="tag">本科</span>
                        <span class="tag">全职</span>
                    </div>
                    <div class="address">西安</div>
                </div>
            </div>
            <div class="item">
                <div class="top">
                    <h3>高级客服经理</h3>
                    <h3 class="salary">15-25K 15薪</h3>
                </div>
                <div class="bottom">
                    <div class="tags">
                        <span class="tag">经验不限</span>
                        <span class="tag">本科</span>
                        <span class="tag">全职</span>
                    </div>
                    <div class="address">西安</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.box-card {
    .title {
        display: flex;
        justify-content: space-between;
        align-items: start;

        h3 {
            font-size: 24px;
        }

        .moreBox {
            span {
                font-size: 16px;
                color: #666666;
            }

            img.more {
                width: 16px;
                height: 16px;
                vertical-align: middle;
                margin-left: 4px;
            }
        }
    }

    .currentJob-box {
        display: flex;
        gap: 24px;
        flex-direction: column;
        margin-top: 24px;

        .item {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            height: 114px;
            padding: 24px;

            .top {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 24px;

                h3 {
                    color: #000;
                    font-size: 18px;
                }

                h3.salary {
                    color: #F33535;
                }
            }

            .bottom {
                display: flex;
                justify-content: space-between;

                .tags {
                    display: flex;
                    gap: 16px;

                    .tag {
                        display: inline-block;
                        padding: 4px 8px;
                        font-size: 16px;
                        background: #f0f0f0;
                        border-radius: 4px;
                        color: #666;
                    }
                }
            }


            &:hover {
                background-color: #fafafa;

                .top {
                    h3 {
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }

                    h3.salary {
                        color: #F33535;
                    }
                }
            }
        }
    }
}
</style>