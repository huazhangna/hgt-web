<template>
    <el-drawer :close-on-click-modal="false" @before-close="closeFn" style="width: 588px;"
        class="roundedDrawer removeTitle" v-model="openDrawer">
        <template #default>
            <div class="drawer-box">
                <img @click="closeFn" class="close" src="@/assets/images/close_2@2x.png">
                <div class="content">
                    <div class="title">
                        <h3>公司认证</h3>
                    </div>
                    <div v-show="showTip" class="tip">
                        <span>请确保您提交的认证材料真实有效，且该账号权限本人使用，否则您可能需要承担相应违法违规责任。</span>
                        <img @click="showTip = false" class="close_tip" src="@/assets/images/close_2@2x.png">
                    </div>
                    <div class="detail-box">
                        <RealnameView v-show="step == 1" v-model="form" v-model:step="step" />
                        <BusinessLicenseView v-show="step == 2" v-model="form" v-model:step="step" />
                    </div>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { reactive, ref } from 'vue';
import RealnameView from './components/RealnameView.vue';
import BusinessLicenseView from './components/BusinessLicenseView.vue';

const showTip = ref(true)
const openDrawer = defineModel()

const step = ref(1)
const form = reactive({
    name: '',
    idcard: ''
})

const closeFn = () => {
    ElMessageBox.confirm('还没有提交完成,是否关闭?')
        .then(() => {
            openDrawer.value = false
        })
}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    position: relative;
    height: 100%;

    .drawer-box {
        flex-direction: column;
        height: 100%;

        .close {
            position: absolute;
            right: 32px;
            top: 16px;
            width: 36px;
            height: 36px;
        }

        .content {
            display: flex;
            height: 100%;
            overflow: auto;
            flex-direction: column;

            .title {
                display: flex;
                align-items: center;
                padding: 0 64px;
                height: 68px;

                h3 {
                    font-size: 24px;
                }
            }

            .tip {
                position: relative;
                width: 100%;
                padding: 12px 70px;
                padding-right: 101px;
                background-color: #faf6f0;

                span {
                    font-size: 14px;
                    color: #666666;
                }

                .close_tip {
                    position: absolute;
                    width: 25px;
                    right: 70px;
                    top: 50%;
                    opacity: .5;
                    transform: translateY(-50%);
                }
            }
        }

        .detail-box {
            flex: 1;
            flex-shrink: 0;
            overflow: auto;
        }
    }

}
</style>