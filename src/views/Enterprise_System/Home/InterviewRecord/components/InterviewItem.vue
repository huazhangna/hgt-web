<template>
    <div class="interview-item-box">
        <div class="top">3:12:25 开始面试</div>
        <div class="content">
            <div class="info-box">
                <div class="user">
                    <img src="@/assets/images/头像3333@2x.png" class="avatar">
                    高奇强
                </div>
                <div class="detail">
                    <div class="item">
                        <span>时间</span>
                        <span class="sub">2025年8月26日 10:20</span>
                    </div>
                    <div class="item">
                        <span>时间</span>
                        <span class="sub">2025年8月26日 10:20</span>
                    </div>
                    <div class="item">
                        <span>时间</span>
                        <span class="sub">2025年8月26日 10:20</span>
                        <div class="copy">
                            <img src="@/assets/images/复制 icon@2x.png" class="copy-icon">
                            <span>复制</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="btn-box">
                <div class="btn">面试记录</div>
                <div class="btn">人才没来</div>
                <div class="btn golden">结束面试</div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.interview-item-box {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 227px;
    box-sizing: border-box;
    background: #fafafa;
    border-radius: 20px;

    .top {
        display: flex;
        align-items: center;
        height: 73px;
        padding: 0 32px;
        border-bottom: 1px solid #e0e0e0;
    }

    .content {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 32px;
        padding-top: 24px;

        .info-box {
            display: flex;
            justify-content: space-between;
            font-size: 16px;


            .user {
                display: flex;
                gap: 6px;

                img.avatar {
                    width: 28px;
                    height: 28px;
                }
            }

            .detail {
                display: flex;
                gap: 64px;

                .item {
                    display: flex;
                    gap: 8px;
                    color: #666666;

                    .sub {
                        color: #000;
                    }

                    .copy {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 12px;
                        width: 58px;
                        height: 21px;
                        border-radius: 5px;
                        background-image: var(--background-lightGolden4);

                        img.copy-icon {
                            width: 12px;
                            height: 12px;
                        }

                        span {
                            color: transparent;
                            background-clip: text;
                            background-image: var(--background-golden);
                        }
                    }
                }
            }
        }

        .btn-box {
            display: flex;
            justify-content: end;
            gap: 16px;

            .btn {
                font-size: 16px;
                display: flex;
                justify-content: center;
                align-items: center;
                width: 112px;
                height: 38px;
                border-radius: 8px;
                border: 1px solid #000000;

                &.golden {
                    border: none;
                    background-image: var(--background-golden);
                    color: #fff;
                }
            }
        }
    }
}
</style>