<template>
    <div class="reminder-box">
        <h3>消息提醒 <el-switch v-model="openReminder" /></h3>
        <div class="sub-tip">
            <span class="b">设置后，你将：</span>
            <span>在浏览网页过程中，可以收到来自老板的新消息提醒</span>
        </div>
        <div class="simulation-mac-box">
            <div class="top">
                <div class="left">
                    <div style="background-color: #ff5f57;"></div>
                    <div style="background-color: #febc2f;"></div>
                    <div style="background-color: #27c840;"></div>
                </div>
                <div class="right">
                    消息
                    <div class="num">1</div>
                </div>
            </div>
            <div class="bottom">
                <div class="chat-msg">
                    <div class="avatar">
                        <img src="@/assets/images/头像2222@2x.png" alt="">
                    </div>
                    <span>老板发来一条消息</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const openReminder = ref(false)
</script>

<style lang="scss" scoped>
.reminder-box {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px;

    h3 {
        display: flex;
        align-items: center;
        gap: 24px;
        font-size: 20px;
    }

    .sub-tip {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 16px;
        background: #f2f2f2;
        border-radius: 8px;

        span {
            font-size: 16px;
            color: #666666;

            &.b {
                color: #000;
            }
        }
    }

    .simulation-mac-box {
        display: flex;
        flex-direction: column;
        width: 838px;
        height: 159px;
        border: 1px solid #e0e0e0;
        border-radius: 8px;

        .top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #f2f2f2;
            border-radius: 8px 8px 0 0;
            height: 57px;
            padding: 0 48px;

            .left,
            .right {
                display: flex;
                align-items: center;
                font-size: 18px;
            }

            .left {
                gap: 8px;

                div {
                    width: 12px;
                    height: 12px;
                    opacity: 0.3;
                    border-radius: 20px;
                }
            }

            .right {
                gap: 3px;

                .num {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #fff;
                    width: 22px;
                    height: 22px;
                    background: #ff5f57;
                    border-radius: 34px;
                }
            }
        }

        .bottom {
            flex: 1;
            flex-shrink: 0;
            display: flex;
            justify-content: end;
            align-items: center;
            padding: 0 40px;

            .chat-msg {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 12px;
                padding: 13px 12px;
                padding-bottom: 7px;
                background: #ffffff;
                border-radius: 8px;
                box-shadow: 3px 5px 8.1px 4px rgba(0, 0, 0, 0.06);

                .avatar {
                    width: 42px;
                    height: 42px;
                    border-radius: 50%;
                    overflow: hidden;

                    img {
                        width: 100%;
                        height: 100%;
                    }
                }

                span {
                    font-size: 16px;
                }
            }
        }
    }
}
</style>