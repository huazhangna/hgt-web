<template>
    <div class="setting-base-box">
        <div class="setting-box">
            <h3 class="title">账号设置</h3>
            <div class="setting-list-box">
                <div class="item">
                    <div class="left">广场头像</div>
                    <div class="content">
                        <img src="@/assets/images/头像99@2x.png" alt="" class="avatar">
                        <div class="tip">
                            <img src="@/assets/images/提示 icon3@2x.png" alt="" class="tip-icon">
                            头像规范
                        </div>
                    </div>
                    <div class="right">
                        <div class="use-num">每月仅限修改一次</div>
                        <div class="btn">
                            <span>修改</span>
                        </div>
                    </div>
                </div>
                <div class="item">
                    <div class="left">广场昵称</div>
                    <div class="content">
                        <span class="b">钱小多</span>
                    </div>
                    <div class="right">
                        <div class="use-num">每月仅限修改一次</div>
                        <div class="btn">
                            <span>修改</span>
                        </div>
                    </div>
                </div>
                <div class="item">
                    <div class="left">广场简介</div>
                    <div class="content">
                        <span class="b">专注B端产品设计，擅长需求挖掘与用户体验优化。5年SaaS行业经验，主导3个千万级项目落地，信奉数据驱动与敏捷迭代</span>
                    </div>
                    <div class="right">
                        <div class="use-num">每月仅限修改一次</div>
                        <div class="btn">
                            <span>修改</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.setting-base-box {
    display: flex;
    height: 100%;
    padding: 32px 40px;

    .setting-box {
        width: 100%;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        padding: 32px;
        height: 377px;
        background: #ffffff;
        border-radius: 20px;
        gap: 32px;

        h3.title {
            font-size: 22px;
        }

        .setting-list-box {
            display: flex;
            flex-direction: column;

            span.b {
                font-size: 18px;
                color: #000;
            }

            .item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 24px;
                font-size: 16px;
                min-height: 73px;
                padding: 24px 0;
                color: #666666;
            }

            .content {
                flex: 1;
                flex-shrink: 0;
                display: flex;
                align-items: center;
                gap: 8px;

                img.avatar {
                    height: 56px;
                    width: 56px;
                    border-radius: 50%;
                    overflow: hidden;
                }

                .tip {
                    display: flex;
                    align-items: center;
                    font-size: 14px;


                    img.tip-icon {
                        width: 16px;
                        height: 16px;
                    }
                }
            }

            .right {
                display: flex;
                justify-content: end;
                align-items: center;
                gap: 8px;

                .use-num {
                    font-size: 14px;
                }

                .btn {
                    padding: 6px 16px;
                    border-radius: 10px;

                    &:hover {
                        background-image: var(--background-lightGolden3);

                        span {
                            font-weight: 800;
                        }
                    }

                    span {
                        font-weight: 400;
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }
                }
            }
        }
    }
}
</style>