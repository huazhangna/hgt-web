<template>
    <div class="reminder-box">
        <h3>个人信息</h3>
        <div class="ctx-box">
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span class="sub">姓名</span>
                        <span>钱小多</span>
                    </div>
                </div>
                <div class="right">
                    <img src="@/assets/images/头像2222@2x.png" class="avatar">
                    <div class="btn golden">
                        <span>编辑</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span class="sub">手机号</span>
                        <span>138******66</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录职畅35+</span>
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
                        <span class="sub">微信号</span>
                        <span>189******77</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">用于聊天时“交换微信”功能；若需要修改微信登陆，请前往账号与绑定-绑定微信号</span>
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
                        <span class="sub">邮箱号</span>
                        <span>65****1@163.com</span>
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
                        <span>切换身份</span>
                        <span class="sub">切换身份后刷新页面，即可开始求职</span>
                    </div>
                    <div class="bottom">
                        <span>您当前身份为 招聘者</span>
                    </div>
                </div>
                <div class="right">
                    <router-link class="btn" to="/home">
                        <span>切换为 人才身份</span>
                    </router-link>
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
                gap: 16px;

                img.avatar {
                    width: 56px;
                    height: 56px;
                    border-radius: 50%;
                }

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