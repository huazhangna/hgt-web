<template>
    <div>
        <div class="getoCode">
            <div class="left">
                <h3>登录提示</h3>
                <p>职位匹配更精准，让你的经验更有价值</p>
                <div class="login-btn" @click="openLogin">
                    <span>立即登录</span>
                </div>
            </div>
            <!-- <div class="right">
                <img src="@/assets/images/二维码@2x.jpg" alt="">
                <p>关注服务号 获取更多职位</p>
            </div> -->
        </div>
    </div>
</template>

<script setup>
import { inject } from 'vue';
const { openLogin } = inject('loginCtx')
</script>

<style lang="scss" scoped>
.getoCode {
    display: flex;
    height: 186px;
    margin-bottom: 24px;
    border-radius: 30px;
    background-color: #fff;

    .left {
        flex: 1;
        padding: 32px;

        h3 {
            font-size: 24px;
            margin-bottom: 4px;
        }

        p {
            font-size: 18px;
            margin-bottom: 20px;
        }

        .login-btn {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 120px;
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

    .right {
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        align-items: center;
        width: 214px;
        height: 100%;
        border-radius: 0 30px 30px 0;
        background-image: linear-gradient(90deg, #b5854232, #dfbd8134 100%);

        img {
            width: 102px;
            height: 102px;
        }
    }
}
</style>