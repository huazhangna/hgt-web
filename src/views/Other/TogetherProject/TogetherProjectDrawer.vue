<template>
    <el-drawer :close-on-click-modal="false" size="70%" class="roundedDrawer removeTitle" v-model="openDrawer">
        <template #default>
            <div class="drawer-box">
                <img @click="openDrawer = false" class="close" src="@/assets/images/close_2@2x.png">
                <div class="pic">
                    <div class="logo">
                        <div class="logo-item">
                            <img src="@/assets/images/和光通35 logo@2x.png" />
                            <div class="sub">
                                创业空间
                            </div>
                        </div>
                        <span>写出你的创业项目概览</span>
                    </div>
                </div>
                <div class="content">
                    <ProjectOverview v-show="step == 1" v-model="form" v-model:step="step"></ProjectOverview>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { reactive, ref } from 'vue';
import ProjectOverview from './components/ProjectOverview.vue';


const openDrawer = defineModel()

const step = ref(1)
const form = reactive({
    project_name: '',
    project_type: '',
    address: '',
    detail: '',
    introduction: '',
    team: '',
    want_role: [],
    want_role_detail: '',
    project_advantage: '',
    financing_needs: '',
    files: [],
    privacy: ''
})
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
                color: #000;
                font-weight: 800;

                img {
                    width: 172px;
                    height: 55px;
                    background-color: #000;
                }

                .logo-item {
                    display: flex;
                    justify-content: center;
                    align-items: start;
                    gap: 8px;

                    .sub {
                        display: inline-block;
                        font-size: 16px;
                        color: #fff;
                        padding: 6px 10px;
                        border-radius: 16px;
                        background-image: var(--background-golden);
                    }
                }
            }

            &::before {
                content: '';
                position: absolute;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 0;
                background-image: url('@/assets/images/发布图3@2x.png');
                background-position: center right;
                background-size: 100% 100%;
                background-repeat: no-repeat;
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