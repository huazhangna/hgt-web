<template>
    <div class="dynamic-box">
        <div class="sourceBox">
            <div class="source">
                <img :src="defaultAvatar" class="user">
                <div class="info">
                    <h3>{{ dynamic.username }}</h3>
                    <div class="identity">
                        <span>{{ dynamic.identity }}</span>
                    </div>
                </div>
            </div>
            <div class="more">
                <img src="@/assets/images/更多_icon@2x.png" class="moreIcon">
            </div>
        </div>
        <div class="dynamic-content">
            <div v-if="dynamic.title" class="title">
                <h3>{{ dynamic.title }}</h3>
            </div>
            <div class="content">
                {{ dynamic.content }}
            </div>
        </div>
        <div class="imgBox">
            <ImgListView class="imgCtx" :width="180" :height="100" :img-list="dynamic.imgList"></ImgListView>
        </div>
    </div>
</template>

<script setup>
import ImgListView from '@/components/ImgListView.vue';
// 导入默认头像图片
import defaultAvatar from '@/assets/images/头像7_1@2x.png';

const props = defineProps({
    dynamic: { type:Object, default: {} }
})

</script>

<style lang="scss" scoped>
.dynamic-box {
    .sourceBox {
        padding-right: 24px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 48px;

        .source {
            display: flex;
            align-items: center;
            gap: 9px;

            img.user {
                height: 48px;
                border-radius: 50%;
            }

            .info {
                display: flex;
                flex-direction: column;

                h3 {
                    font-size: 16px;
                    color: #000;
                }

                .identity {
                    display: flex;
                    gap: 4px;
                    color: #666666;
                    font-size: 14px;
                }
            }
        }

        .more {
            width: 24px;
            height: 24px;

            img.moreIcon {
                width: 100%;
                height: 100%;
            }
        }
    }

    .dynamic-content {
        padding-right: 24px;
        margin-top: 24px;

        .title {
            margin-bottom: 8px;

            h3 {
                font-size: 20px;
            }
        }

        .content {
            text-align: left;
            font-size: 18px;
            color: #000000;
            line-height: 36px;
            letter-spacing: 0.05px;
            white-space: pre-line;
        }
    }

    .imgBox {
        margin-top: 7px;

        .imgCtx {
            width: 900px;
        }
    }
}
</style>