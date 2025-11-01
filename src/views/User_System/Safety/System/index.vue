<template>
    <div class="reminder-box">
        <div class="title-box">
            <h3>账号管理</h3>
            <span>在此可查看以及了解您账号的一些绑定设置信息</span>
        </div>

        <div class="ctx-box">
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
                <div class="right" @click="openPhoneUpdate">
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
                        <span>注销账号</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">注销后不能进行恢复，请谨慎操作</span>
                    </div>
                </div>
                <div class="right">
                    <div class="btn">
                        <span>注销账号</span>
                    </div>
                </div>
            </div>
        </div>
        <safetyConfirm v-model="phoneModel"></safetyConfirm>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import safetyConfirm from '@/components/safetyConfirm.vue'
const phoneModel = ref(false)
const openPhoneUpdate = () =>{
    phoneModel.value = true 
}
</script>

<style lang="scss" scoped>
.reminder-box {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px;

    .title-box {
        display: flex;
        flex-direction: column;
        gap: 8px;

        h3 {
            display: flex;
            align-items: center;
            gap: 24px;
            font-size: 24px;
            font-weight: 400;
        }

        span {
            font-size: 16px;
            color: #666666;
        }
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