<template>
    <div class="card-box">
        <div class="title">
            <div class="left">
                <h3>隐私设置</h3>
            </div>
            <router-link class="setting" to="/home/privacy/block">
                <span>设置</span>
            </router-link>
        </div>
        
        <div class="content">
            <div class="item">
                <h3>屏蔽公司</h3>
                <span>已屏蔽 2 个</span>
            </div>
            <div class="item">
                <h3>简历设置</h3>
                <span>对外开放</span>
            </div>
        </div>
    </div>
</template>

<script setup>
const form = defineModel()
console.log("隐私设置", form)
</script>

<style lang="scss" scoped>
.card-box {
    background: #ffffff;
    border-radius: 20px;

    .title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 32px;
        border-radius: 20px 20px 0 0;
        height: 60px;
        background: var(--background-lightGolden);

        .left {
            display: flex;
            align-items: center;

            h3,
            span {
                font-size: 20px;
            }

            span {
                color: #666666;
            }
        }

        .setting {
            span{
                color: transparent;
                background-image: var(--background-golden);
                background-clip: text;
                -webkit-background-clip: text;
            }
        }
    }

    .content {
        display: flex;
        flex-direction: column;
        padding: 6px 32px 14px 32px;
        gap: 6px;

        .item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 0;
            h3{
                font-size: 18px;
            }
            span{
                font-size: 18px;
                color: #666666;
            }
        }
    }
}
</style>