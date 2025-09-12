<template>
    <el-drawer :close-on-click-modal="false" size="70%" class="roundedDrawer removeTitle" v-model="openDrawer">
        <template #default>
            <div class="drawer-box">
                <img @click="openDrawer = false" class="close" src="@/assets/images/close_2@2x.png">
                <div class="pic">
                    <div class="logo">
                        <img src="@/assets/images/和光通35 logo@2x.png">
                        <span>创建你的简历哦</span>
                    </div>
                </div>
                <div class="content">
                    <IdCardView v-model:step="step" v-model="form" v-show="step == 0" @submit="setIdcardData" />
                    <AutoIdCardView v-model:step="step" v-show="step == 1"></AutoIdCardView>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { reactive, ref } from 'vue';
import IdCardView from './components/IdCardView.vue';
import AutoIdCardView from './components/AutoIdCardView.vue';


const openDrawer = defineModel()

const step = ref(0)
const form = reactive({
    name: '',
    idcard: ''
})

// 发起身份证实名验证
const setIdcardData = () => {

}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    position: relative;
    height: 100%;

    .drawer-box {
        display: flex;
        height: 100%;

        .close {
            position: absolute;
            right: 32px;
            top: 16px;
            width: 36px;
            height: 36px;
        }

        .pic {
            position: relative;

            gap: 8px;
            width: 496px;
            height: 100%;

            .logo {
                position: absolute;
                display: flex;
                flex-direction: column;
                align-items: start;
                top: 84px;
                left: 56px;
                font-size: 32px;
                color: #fff;

                img {
                    width: 172px;
                    height: 55px;
                }
            }

            &::after {
                content: '';
                position: absolute;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 0;
                background-image: url('@/assets/images/导航图@2x.png');
                background-position: center right;
                background-size: 440px 568px;
                background-repeat: no-repeat;
            }

            &::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 0;
                background-image: var(--background-golden);
            }
        }

        .content {
            flex: 1;
            height: 100%;
            overflow: auto;
        }
    }

}
</style>