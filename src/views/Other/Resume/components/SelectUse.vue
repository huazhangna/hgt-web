<template>
    <div class="selectuse-box">
        <div class="content">
            <h3>创建简历</h3>
            <div class="btnBox">
                <div class="btn auto" @click="step = 1">
                    <img src="@/assets/images/AI扫描 icon@2x.png" alt="" class="icon">
                    <span>AI扫描</span>
                </div>
                <div class="btn manual" @click="step = 2">
                    <img src="@/assets/images/手动填写 icon@2x.png" alt="" class="icon">
                    <span>手动填写</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
 const step = defineModel('step')
</script>

<style lang="scss" scoped>
.selectuse-box {
    .content {
        display: flex;
        flex-direction: column;
        margin-top: 14%;
        align-items: center;
        gap: 80px;

        h3 {
            width: 449px;
            font-size: 24px;
        }

        .btnBox {
            user-select: none;
            display: flex;
            flex-direction: column;
            gap: 40px;

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 8px;
                width: 449px;
                height: 95px;
                font-size: 22px;
                background-color: #f4ede3;
                border-radius: 8px;
                letter-spacing: 0.33px;


                img.icon {
                    width: 21px;
                    height: 21px;
                }

                &.auto {
                    color: #fff;
                    background-image: var(--background-golden);
                    box-shadow: 0px 0px 30px rgba(248, 192, 103, 0.619);
                }

                &.manual {
                    span {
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