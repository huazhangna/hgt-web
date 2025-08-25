<template>
    <div class="comment-box">
        <div class="sourceBox">
            <div class="source">
                <img :src="commentItem.pic" class="user">
                <div class="info">
                    <h3>{{ commentItem.username }}</h3>
                    <div class="rating">
                        <span v-for="item in commentItem.evaluate" :key="item">⭐</span>
                    </div>
                </div>
            </div>
            <div class="more">
                <img src="@/assets/images/更多_icon@2x.png" class="moreIcon">
            </div>
        </div>
        <div class="comment-content">
            <ExpandBox class="imgBox" :img-list="commentItem.imgList" :page-num="1"></ExpandBox>
            <div :class="{ text: true, expanded: showTextMore }" v-html="commentItem.text"></div>
            <div class="openMore" @click="showTextMore = !showTextMore">
                <span>{{ showTextMore ? '关闭查看' : '查看全部' }}</span>
                <img :class="{ moreIcon: true, close: showTextMore }" src="@/assets/images/下拉更多 icon@2x.png">
            </div>
        </div>
    </div>
</template>

<script setup>
import ExpandBox from '@/components/ExpandBox.vue';
import { ref } from 'vue';
const showTextMore = ref(false)

const props = defineProps({
    commentItem: { default: {}, type: Object }
})


</script>

<style lang="scss">
.comment-box {
    .sourceBox {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 48px;

        .source {
            display: flex;
            gap: 9px;

            img.user {
                height: 48px;
            }

            .info {
                display: flex;
                flex-direction: column;

                h3 {
                    font-size: 20px;
                }

                .rating {
                    display: flex;
                    gap: 4px;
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

    .comment-content {
        .imgBox {
            margin: 16px 0;
        }

        .text {
            flex-direction: column;
            align-items: start;
            margin-top: 16px;
            font-size: 18px;
            color: #000000;
            line-height: 36px;
            overflow: hidden;
            display: -webkit-box;
            display: -moz-box;
            display: box;
            -webkit-line-clamp: 4;
            -moz-line-clamp: 4;
            line-clamp: 4;
            line-height: 36px;
            -webkit-box-orient: vertical;
            -moz-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;

            p.title {
                display: none;
                border-radius: 45px;
                padding: 2px 40px;
                margin: 24px 0 10px 0;
                background-image: linear-gradient(90deg, #f4ede3, #faf4eb 100%);

                span {
                    font-weight: 800;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }

                &::before {
                    content: "#";
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }

            &.expanded {
                display: flex;
                -webkit-line-clamp: none;
                -moz-line-clamp: none;
                line-clamp: none;
                -webkit-line-clamp: unset;

                p.title {
                    display: inline-block;
                }
            }
        }

        .openMore {
            margin-top: 8px;
            user-select: none;
            display: flex;
            justify-self: end;
            justify-content: center;
            align-items: center;
            width: 130px;
            height: 37px;
            background: #f7f7f7;
            border-radius: 4px;

            span {
                font-size: 18px;
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
            }

            img.moreIcon {
                width: 24px;
                height: 24px;

                &.close {
                    transform: rotate(180deg);
                }
            }
        }
    }
}
</style>