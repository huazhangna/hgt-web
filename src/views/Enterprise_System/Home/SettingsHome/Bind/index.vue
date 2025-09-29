<template>
    <div class="reminder-box">
        <h3>账号与绑定</h3>
        <div class="ctx-box">
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span>绑定手机号</span>
                        <span class="sub">修改手机号后，可以使用新手机登录职畅35+；聊天时“交换电话”功能的手机会一同修改</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">手机号</span>
                        <span>138******66</span>
                    </div>
                </div>
                <div class="right">
                    <div class="btn golden">
                        <span>修改</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span>绑定微信号</span>
                        <span class="sub">绑定微信后，可以使用微信账号或者职畅35+账号2种方式登录；微信号交换请前往个人信息-微信号修改</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">微信号</span>
                        <span>189******77</span>
                    </div>
                </div>
                <div class="right">
                    <div class="btn golden">
                        <span>修改</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span>绑定手机号</span>
                        <span class="sub">修改手机号后，可以使用新手机登录职畅35+；聊天时“交换电话”功能的手机会一同修改</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">手机号</span>
                        <span>未绑定</span>
                    </div>
                </div>
                <div class="right">
                    <div class="btn">
                        <span>立即绑定</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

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

    .ctx-box {
        display: flex;
        flex-direction: column;

        .item {
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 100px;
            font-size: 16px;
            color: #000;
            border-bottom: 1px solid #e0e0e0;

            &:last-child {
                border-bottom: 1px solid transparent
            }

            span.sub {
                color: #666666;
            }

            .left {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .top {
                    display: flex;
                    gap: 8px;
                }

                .bottom {
                    display: flex;
                    gap: 8px;
                }
            }

            .right {
                display: flex;
                align-items: center;
                gap: 12px;

                .btn {
                    font-size: 16px;
                    color: #000;
                    padding: 8px 16px;
                    background: #f2f2f2;
                    border-radius: 8px;

                    &.golden {
                        padding: 0;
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