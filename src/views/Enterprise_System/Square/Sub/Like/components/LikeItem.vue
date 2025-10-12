<template>
    <div class="base-like-item-box">
        <div class="left">
            <div class="avatar">
                <img src="@/assets/images/头像3333@2x.png" />
            </div>
            <div class="like-content-box">
                <div class="top">
                    <div class="source">
                        <h3>宋田田</h3>
                        <span>等总计21人赞了你的评价</span>
                    </div>
                </div>
                <div class="bottom">
                    <span>2025年8月30日 11:22</span>
                    <span class="icon-box del">删除</span>
                    <span class="icon-box no-prompt">不再通知</span>
                </div>
            </div>
        </div>
        <div class="right">
            <div class="like-text-box">
                我来！我们一起完成一项伟大的事业伟大的事业伟大的事业伟大的事业
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.base-like-item-box {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 32px;
    background: #ffffff;
    border-radius: 20px;
    box-shadow: 4px 4px 10px 0px rgba(0, 0, 0, 0.03);
    gap: 32px;

    .left {
        flex: 1;
        flex-shrink: 0;
        display: flex;
        gap: 8px;
        align-items: start;

        .avatar {
            height: 42px;
            width: 42px;
            border-radius: 50%;
            overflow: hidden;
            background-color: #a9a9a9;

            img {
                width: 100%;
                height: 100%;
            }
        }

        .like-content-box {
            display: flex;
            flex-direction: column;
            gap: 2px;

            .top {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .source {
                    display: flex;
                    gap: 4px;

                    h3 {
                        font-size: 16px;
                    }

                    span {
                        font-size: 14px;
                        color: #666666;
                    }
                }
            }

            .bottom {
                display: flex;
                gap: 31px;

                span {
                    display: flex;
                    align-items: center;
                    font-size: 16px;
                    gap: 2px;
                    color: #666666;

                    &.icon-box::before {
                        display: block;
                        content: '';
                        width: 15px;
                        height: 15px;
                        background-size: 100% 100%;
                    }

                    &.del::before {
                        background-image: url('@/assets/images/不合适 icon@2x.png');
                    }

                    &.no-prompt::before {
                        background-image: url('@/assets/images/不再通知 icon@2x.png');
                    }
                }
            }
        }
    }

    .right {
        width: 136px;

        .like-text-box {
            display: -webkit-box;
            line-clamp: 3;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            word-wrap: break-word;
            white-space: normal;
            font-size: 16px;
            color: #666666;
        }
    }
}
</style>