<template>
    <el-drawer :close-on-click-modal="false" :size="viewInfo.size"
        :class="{ roundedDrawer: true, removeTitle: viewInfo.showTitle }" v-model="openDrawer">
        <template #title>
            <h3 style="padding: 10px 32px;border-bottom: 1px solid #666666;">编辑</h3>
        </template>
        <template #default>
            <div class="drawer-box">
                <img v-show="viewInfo.showTitle" @click="openDrawer = false" class="close" src="@/assets/images/close_2@2x.png">
                <div class="pic" v-show="viewInfo.showTitle">
                    <div class="logo">
                        <div class="logo-item">
                            <img src="@/assets/images/和光通35 logo@2x.png" />
                            <div class="sub">
                                创业空间
                            </div>
                        </div>
                        <span>{{ tipMsgList[step] }}</span>
                    </div>
                </div>
                <div class="content">
                    <ProjectOverview v-show="step == 1" v-model="form" v-model:step="step"></ProjectOverview>
                    <TeamRecruitmentView v-show="step == 2" v-model="form" v-model:step="step"></TeamRecruitmentView>
                    <AdvantageView v-show="step == 3" v-model="form" v-model:step="step"></AdvantageView>
                    <UploadMoreView v-show="step == 4" v-model="form" v-model:step="step"></UploadMoreView>
                    <PublishBrowseView v-show="step == 5" v-model="form" v-model:step="step"></PublishBrowseView>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { reactive, ref, computed } from 'vue';
import ProjectOverview from './components/ProjectOverview.vue';
import TeamRecruitmentView from './components/TeamRecruitmentView.vue';
import AdvantageView from './components/AdvantageView.vue';
import UploadMoreView from './components/UploadMoreView.vue';
import PublishBrowseView from './components/PublishBrowseView.vue';


const openDrawer = defineModel()
const tipMsgList = ['', '写出你的创业项目概览', '填写下你的团队与招募', '介绍下项目优势和融资需求', '上传更多的项目资料图片']
const step = ref(1)
const viewInfo = computed(() => {
    return { showTitle: step.value !== 5, size: step.value !== 5 ? '70%' : '50%' }
})


const form = reactive({
    project_name: '',
    project_type: '',
    address: '',
    detail: '',
    introduction: '',
    team: '',
    want_role: ['餐饮合伙人', '市场合伙人', '运营负责人'],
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