<template>
    <div class="box-card">
        <div class="title">
            <h3>精选职位推荐</h3>
            <div class="moreBox">
                <span>查看更多职位</span>
                <img class="update" src="@/assets/images/进入 icon@2x.png">
            </div>
        </div>
        <div class="recommendBox">
            <div class="item">
                <div class="title">
                    <h3>高级客服经理</h3>
                    <h3 class="salary">10-15K</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>爵冠口腔</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <h3>电商客服经理</h3>
                    <h3 class="salary">10-15K</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>爵冠口腔</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <h3>教育客服经理</h3>
                    <h3 class="salary">10-15K</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>爵冠口腔</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <h3>高级客服经理</h3>
                    <h3 class="salary">15-25K 15薪</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>西安迅程园林绿化</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
        </div>
        <div class="moreJob-btn">
            <span>查看更多职业</span>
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
        align-items: center;

        h3 {
            font-size: 24px;
            color: #666666;
        }

        .moreBox {
            span {
                font-size: 16px;
                color: #666666;

                &:hover{
                    text-decoration: underline;
                }
            }

            img.update {
                width: 20px;
                height: 20px;
                vertical-align: middle;
                margin-left: 4px;
            }
        }
    }

    .recommendBox {
        margin-top: 24px;
        display: grid;
        gap: 24px;
        grid-template-columns: repeat(1, 1fr);
        margin-bottom: 24px;

        .item {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            height: 114px;
            padding: 24px;
            background: #f7f8fb;
            border-radius: 20px;

            .title {
                h3 {
                    font-size: 18px;

                    &.salary {
                        font-weight: 800;
                        color: #F33535;
                    }
                }
            }
        }

        .source {
            display: flex;
            justify-content: space-between;

            span {
                font-size: 16px;
            }

            img.byIcon {
                vertical-align: middle;
                width: 20px;
                height: 20px;
                margin-right: 4px;
            }
        }
    }

    .moreJob-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 4px;
        height: 49px;
        background-image: linear-gradient(90deg, #e9e2d8, #efeae1 100%);

        span {
            color: transparent;
            background: var(--background-golden);
            font-size: 18px;
            -webkit-background-clip: text;
            background-clip: text;
        }
    }
}
</style>