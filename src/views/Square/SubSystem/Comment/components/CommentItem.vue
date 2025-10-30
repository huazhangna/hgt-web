<template>
    <div class="base-comment-item-box">
        <div class="left">
            <div class="avatar">
                <img src="@/assets/images/头像3333@2x.png" />
            </div>
            <div class="comment-content-box">
                <div class="top">
                    <div class="source">
                        <h3>李晓飞</h3>
                        <span>回复了我的评论</span>
                    </div>
                    <div class="comment-text">
                        回复 <span class="at">钱小多</span> 同意，没错~我来！我们一起完成一项伟大的事业
                    </div>
                    <div class="source-text">
                        钱小多：欢迎小伙伴的加入，有没有人一起做~
                    </div>
                </div>
                <div class="bottom">
                    <span>2025年8月30日 11:22</span>
                    <span class="icon-box reply">回复</span>
                    <span class="icon-box like">点赞</span>
                </div>
            </div>
        </div>
        <div class="right">
            <div class="comment-text-box">
                拥有IoT技术，想搞养老智能设备，但缺供应链资源，有没有小伙伴一但缺供应链资源，
                有没有小伙伴一但缺供应链资源，有没有小伙伴一
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.base-comment-item-box {
    display: flex;
    justify-content: space-between;
    align-items: start;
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

        .comment-content-box {
            display: flex;
            flex-direction: column;
            gap: 16px;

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

                .comment-text {
                    font-size: 18px;

                    span.at {
                        font-size: 16px;
                        color: #1D2129;
                        margin: 0 4px;

                        &::before {
                            content: '@';
                        }
                    }
                }

                .source-text {
                    font-size: 14px;
                    color: #666666;

                    &::before {
                        content: '|';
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

                    &.reply::before {
                        background-image: url('@/assets/images/评论 icon@2x.png');
                    }
                    &.like::before {
                        background-image: url('@/assets/images/点赞 icon@2x.png');
                    }
                }
            }
        }
    }

    .right {
        width: 136px;

        .comment-text-box {
            display: -webkit-box;
            line-clamp: 4;
            -webkit-line-clamp: 4;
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