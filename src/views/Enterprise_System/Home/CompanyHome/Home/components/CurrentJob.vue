<template>
    <div class="box-card">
        <div class="title">
            <h3>在招职业</h3>
            <div class="moreBox uselink">
                <span>查看全部32个职位</span>
                <img src="@/assets/images/更多 icon_1@2x.png" alt="" class="more">
            </div>
        </div>
        <div class="currentJob-box">
            <div class="item">
                <div class="title">
                    <div class="top">
                        <h3>客服经理</h3>
                        <h3 class="salary">8-12K</h3>
                    </div>
                    <div class="tags">
                        <span class="tag">8-10年工作经验</span>
                        <span class="tag">本科</span>
                        <span class="tag">全职</span>
                    </div>
                </div>
                <div class="by">
                    <img src="@/assets/images/头像3@2x.png" class="pic">
                    <div class="user">
                        <h3>王先生</h3>
                        <span>CEO</span>
                    </div>
                </div>
                <div class="btnBox">
                    <div class="btn">
                        <span>立即沟通</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <div class="top">
                        <h3>电商客服经理</h3>
                        <h3 class="salary">8-12K</h3>
                    </div>
                    <div class="tags">
                        <span class="tag">8-10年工作经验</span>
                        <span class="tag">本科</span>
                        <span class="tag">全职</span>
                    </div>
                </div>
                <div class="by">
                    <img src="@/assets/images/头像1@2x.png" class="pic">
                    <div class="user">
                        <h3>赵晓飞</h3>
                        <span>电商经理</span>
                    </div>
                </div>
                <div class="btnBox">
                    <div class="btn">
                        <span>立即沟通</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <div class="top">
                        <h3>高级客服经理</h3>
                        <h3 class="salary">8-12K</h3>
                    </div>
                    <div class="tags">
                        <span class="tag">8-10年工作经验</span>
                        <span class="tag">本科</span>
                        <span class="tag">全职</span>
                    </div>
                </div>
                <div class="by">
                    <img src="@/assets/images/头像3@2x.png" class="pic">
                    <div class="user">
                        <h3>王先生</h3>
                        <span>CEO</span>
                    </div>
                </div>
                <div class="btnBox">
                    <div class="btn">
                        <span>立即沟通</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <div class="top">
                        <h3>客服经理</h3>
                        <h3 class="salary">8-12K</h3>
                    </div>
                    <div class="tags">
                        <span class="tag">8-10年工作经验</span>
                        <span class="tag">本科</span>
                        <span class="tag">全职</span>
                    </div>
                </div>
                <div class="by">
                    <img src="@/assets/images/头像3@2x.png" class="pic">
                    <div class="user">
                        <h3>王先生</h3>
                        <span>CEO</span>
                    </div>
                </div>
                <div class="btnBox">
                    <div class="btn">
                        <span>立即沟通</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <div class="top">
                        <h3>客服经理</h3>
                        <h3 class="salary">15-25K·15薪</h3>
                    </div>
                    <div class="tags">
                        <span class="tag">8-10年工作经验</span>
                        <span class="tag">本科</span>
                        <span class="tag">全职</span>
                    </div>
                </div>
                <div class="by">
                    <img src="@/assets/images/头像3@2x.png" class="pic">
                    <div class="user">
                        <h3>王先生</h3>
                        <span>CEO</span>
                    </div>
                </div>
                <div class="btnBox">
                    <div class="btn">
                        <span>立即沟通</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="updateTime">
            <span>职位列表第一个职位更新时间:2025-03-06</span>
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
            align-items: center;
            height: 111px;
            padding: 24px;

            .title {
                flex: 4;
                display: flex;
                gap: 8px;
                flex-direction: column;
                align-items: start;

                .top {
                    display: flex;
                    justify-content: start;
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

            .by {
                flex: 2;
                display: flex;
                align-items: center;
                gap: 8px;

                img.pic {
                    width: 48px;
                    height: 48px;
                }

                .user {
                    h3 {
                        font-size: 18px;
                    }

                    span {
                        font-size: 14px;
                        color: #666666;
                    }
                }
            }

            .btnBox {
                flex: 1;

                .btn {
                    display: flex;
                    opacity: 0;
                    pointer-events: none;
                    justify-content: center;
                    align-items: center;
                    color: #fff;
                    font-size: 16px;
                    width: 112px;
                    height: 38px;
                    border-radius: 4px;
                    background-image: var(--background-golden);

                    &:hover {
                        text-decoration: underline;
                    }
                }
            }

            &:hover {
                background-color: #fafafa;

                .title {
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

                .btnBox {
                    flex: 1;

                    .btn {
                        opacity: 1;
                        pointer-events: all;
                    }
                }
            }
        }
    }

    .updateTime {
        font-size: 16px;
        color: #666666;
        padding: 24px 0 0 24px;
    }
}
</style>