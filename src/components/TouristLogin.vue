<template>
    <div class="loginBox">
        <h3>登录账号 查看更多好职位</h3>
        <div class="login-btn" @click="openLogin">
            <span>立即登录</span>
        </div>
    </div>
</template>

<script setup>
import { inject } from 'vue';
const { openLogin } = inject('loginCtx')
</script>

<style lang="scss" scoped>
.loginBox {
    width: 100%;
    height: 158px;
    display: flex;
    background-color: #fff;
    border-radius: 30px;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    margin-bottom: 24px;

    h3 {
        font-size: 24px;
        font-weight: 800;
        background: var(--background-golden);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
    }

    .login-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 395px;
        height: 41px;
        border-radius: 8px;
        background: linear-gradient(90deg, #b5854232, #dfbd8134 100%);

        span {
            font-weight: 800;
            background: var(--background-golden);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }
    }
}
</style>