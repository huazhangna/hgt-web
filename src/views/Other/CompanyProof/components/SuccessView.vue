<template>
    <div class="base-box">
        <div class="content">
            <div class="success-box">
                <img src="@/assets/images/认证通过 icon@2x.png" alt="">
                <h3>恭喜您，认证通过</h3>
            </div>
        </div>
        <div class="option-item">
            <div :class="{ subBtn: true, isOver: true }"  @click="$router.push({ path: '/compsystem/home/info/1' })">完成</div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'


const openDrawer = defineModel()
const form = defineModel('form')
const step = defineModel('step')

// const submit = () => {
//     openDrawer.value = false
//    // emit('submit', form)
// }
</script>

<style lang="scss" scoped>
.base-box {
    padding: 56px 63px 0 64px;
    height: 100%;

    .option-item {
        display: flex;
        flex-direction: column;
        gap: 8px;

        .subBtn {
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: #666666;
            border-radius: 8px;
            width: 100%;
            height: 46px;
            color: #fff;
            cursor: not-allowed;
            transition: all 0.3s ease;

            &.isOver {
                background-image: var(--background-golden);
                cursor: pointer;

                &:hover {
                    opacity: 0.9;
                    transform: translateY(-1px);
                }

                &:active {
                    transform: translateY(0);
                }
            }
        }
    }

    .content {
        height: calc(425px - 56px);
        display: flex;
        justify-content: center;
        align-items: center;

        .success-box {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 7px;

            img {
                width: 148px;
                height: 148px;
            }

            h3 {
                font-size: 20px;
            }
        }
    }
}
</style>