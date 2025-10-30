<template>
    <div class="dynamic-box">
        <div class="set-msg-box">
            <textarea placeholder="分享招聘与职场的动态、经验..." class="set-mag"></textarea>
            <div class="control">
                <div class="left">
                    <div class="item">
                        <img src="@/assets/images/加话题 icon@2x.png" class="icon">
                        话题
                    </div>
                    <div class="item" @click="openUploadPic = !openUploadPic">
                        <img src="@/assets/images/加图片 icon@2x.png" class="icon">
                        图片
                    </div>
                    <div class="item">
                        <img src="@/assets/images/加视频 icon@2x.png" class="icon">
                        视频
                    </div>
                    <div class="item">
                        <img src="@/assets/images/加表情 icon@2x.png" class="icon">
                        表情
                    </div>
                </div>
                <div class="right">
                    <div class="btn">
                        发布
                    </div>
                </div>
            </div>
            <UploadPicView v-show="openUploadPic" v-model="imgList"></UploadPicView>
        </div>
        <div class="dynamic-list-box">
            <DynamicItem></DynamicItem>
            <TalentRecommend></TalentRecommend>
            <DynamicItem></DynamicItem>
            <DynamicItem></DynamicItem>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import UploadPicView from './components/UploadPicView.vue';
import DynamicItem from './components/DynamicItem.vue';
import TalentRecommend from './components/TalentRecommend.vue';

const openUploadPic = ref(false)
const imgList = ref([])
</script>

<style lang="scss" scoped>
.dynamic-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #ffffff;
    border-radius: 20px;
    padding: 32px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    .set-msg-box {
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 32px;
        gap: 18px;
        min-height: 181px;
        background: #f2f2f2;
        border-radius: 20px;

        .set-mag {
            font-size: 20px;
            width: 100%;
            min-height: 68px;
            font-family: 'PingFang SC', 'PingFang SC-400';
            background-color: transparent;
            border: none;
            outline: none;
            resize: none;

            &::-webkit-scrollbar {
                width: 6px;
            }

            &::-webkit-scrollbar-track {
                background: #f1f1f1;
                border-radius: 3px;
            }

            &::-webkit-scrollbar-thumb {
                background: #c4c4c4;
                border-radius: 3px;

                &:hover {
                    background: #a8a8a8;
                }
            }
        }

        .control {
            display: flex;
            justify-content: space-between;
            flex: 1;
            flex-shrink: 0;
            align-items: center;

            .left {
                display: flex;
                gap: 24px;
                font-size: 18px;

                .item {
                    display: flex;
                    align-items: center;

                    img.icon {
                        width: 24px;
                        height: 24px;
                    }
                }
            }

            .right {
                .btn {
                    font-size: 18px;
                    padding: 10px 48px;
                    border-radius: 8px;
                    color: #fff;
                    background-image: var(--background-golden);
                }
            }
        }
    }

    .dynamic-list-box {
        display: flex;
        flex-direction: column;
        flex: 1;
        overflow: auto;
        gap: 24px;
        margin-top: 24px;

        &::-webkit-scrollbar {
            display: none;
        }
    }
}
</style>