<template>
    <div class="chat-base-box">
        <div class="chat-content">
            <div class="time-item">2025-08-03 09:23</div>
            <div class="chat-item left">
                <div class="avatar">
                    <img src="@/assets/images/客服头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>您好，我是智能人-畅畅，请问有什么可以帮您？</span>
                </div>
            </div>
            <div class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>怎么发布职位？</span>
                </div>
            </div>
            <div class="chat-item left">
                <div class="avatar">
                    <img src="@/assets/images/客服头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>您好，点击职位管理-添加职位-填写职位信息-确认发布。</span>
                </div>
            </div>
            <div class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>好的，谢谢</span>
                </div>
            </div>
            <div class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>官方客服电话是多少？</span>
                </div>
            </div>
            <div class="chat-item left">
                <div class="avatar">
                    <img src="@/assets/images/客服头像@2x.png" />
                </div>
                <div class="chat-card">
                    <div class="phone-box">
                        <div class="phone-top">
                            <div class="phone-icon"></div>
                            <div class="phone-info">
                                <h3>客服电话</h3>
                                <h3>400-8888-888</h3>
                            </div>
                        </div>
                        <div class="phone-tip">
                            <span>工作时间为工作日的9:00-18:00</span>
                            <span>客服高峰期可能会忙，请耐心等待</span>
                        </div>
                        <div class="btn phone-sub-btn">
                            复制电话
                        </div>
                    </div>
                </div>
            </div>
            <div class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>好的，谢谢</span>
                </div>
            </div>
            <div class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>官方客服电话是多少？</span>
                </div>
            </div>
            <div class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>好的，谢谢</span>
                </div>
            </div>
            <div class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>官方客服电话是多少？</span>
                </div>
            </div>
            <div class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>好的，谢谢</span>
                </div>
            </div>
            <div class="chat-item right">
                <div class="avatar">
                    <img src="@/assets/images/用户头像@2x.png" />
                </div>
                <div class="chat-text">
                    <span>官方客服电话是多少？</span>
                </div>
            </div>
        </div>
        <div class="chat-edit-box">
            <div class="top">
                <div class="item"><span>人工客服</span></div>
                <div class="item select"><span>官方客服电话</span></div>
                <div class="item"><span>意见反馈</span></div>
            </div>
            <div class="text-edit">
                <textarea class="text-ctx" placeholder="请简短描述你的问题"></textarea>
            </div>
            <div class="btn-box">
                <div class="btn sub">
                    <img src="@/assets/images/发送 icon@2x.png">
                    发送
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.chat-base-box {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    margin: 21px 0;
    gap: 10px;
    height: calc(100% - 82px);

    .chat-content {
        display: flex;
        flex-direction: column;
        gap: 22px;
        height: 77%;
        flex-shrink: 0;
        overflow: auto;
        padding: 24px;
        background: #f2f4f7;
        border-radius: 30px 0px 0px 30px;

        .time-item {
            flex-shrink: 0;
            text-align: center;
            font-size: 14px;
        }

        .chat-item {
            display: flex;
            align-items: start;
            gap: 8px;

            &.left {
                flex-direction: row;
                justify-content: start;
            }

            &.right {
                flex-direction: row-reverse;
                justify-content: end;

                .chat-text {
                    border-radius: 8px 0px 8px 8px;
                    background-image: var(--background-golden);
                }
            }

            .avatar {
                flex-shrink: 0;
                width: 42px;
                height: 42px;
                border-radius: 50%;
                background-color: transparent;
                overflow: hidden;

                img {
                    width: 100%;
                    height: 100%;
                }
            }

            .chat-text {
                flex-shrink: 0;
                max-width: 70%;
                padding: 12px;
                display: flex;
                align-items: center;
                font-size: 16px;
                white-space: pre-line;
                background: #ffffff;
                border-radius: 0px 8px 8px 8px;
            }

            .chat-card {
                display: flex;
                flex-direction: column;
                min-height: 188px;
                border-radius: 10px;
                background-image: linear-gradient(180deg, #ffe9c4, #ffffff 30%);
                border-radius: 10px;

                .phone-box {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                    padding: 16px;
                    flex-shrink: 0;
                    min-width: 285px;
                    width: 100%;


                    .phone-top {
                        display: flex;
                        gap: 8px;

                        .phone-icon {
                            width: 46px;
                            height: 46px;

                            background-image: url('@/assets/images/电话 icon@2x.png');
                            background-size: contain;
                        }

                        .phone-info {
                            h3 {
                                font-size: 16px;
                            }
                        }
                    }

                    .phone-tip {
                        display: flex;
                        flex-direction: column;
                        gap: 2px;

                        span {
                            color: #666666;
                            font-size: 14px;
                        }
                    }

                    .phone-sub-btn {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        background-image: var(--background-lightGolden4);
                        border-radius: 4px;
                        height: 32px;
                        font-size: 14px;
                    }
                }
            }
        }
    }

    .chat-edit-box {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: start;
        flex: 1;
        background: #ffffff;
        margin-right: 24px;
        padding: 24px;
        padding-top: 0px;
        border-radius: 0px 0px 30px 30px;

        .top {
            flex-shrink: 0;
            display: flex;
            margin-top: 8px;
            padding-top: 10px;
            padding-bottom: 18px;
            gap: 10px;

            .item {
                display: inline-block;
                padding: 1px 16px;
                border: 1px solid #f1f3f8;
                border-radius: 4px;

                &.select {
                    border: 1px solid #DFBD81;

                    span {
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }
                }

                span {
                    font-size: 16px;
                    color: #666666;
                }
            }
        }

        .text-edit {
            flex-shrink: 0;
            width: 100%;
            height: 90px;

            .text-ctx {
                outline: none;
                border: none;
                resize: none;
                width: 100%;
                height: 100%;
                font-size: 16px;
                font-family: 'PingFang SC', 'PingFang SC-400';
            }
        }

        .btn-box {
            flex-shrink: 0;
            width: 100%;
            display: flex;
            justify-content: end;

            .sub {
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 14px;
                background-image: var(--background-golden);
                border-radius: 4px;
                color: #fff;
                width: 76px;
                height: 32px;
                gap: 2px;

                img {
                    width: 14px;
                    height: 14px;
                }
            }
        }
    }
}
</style>