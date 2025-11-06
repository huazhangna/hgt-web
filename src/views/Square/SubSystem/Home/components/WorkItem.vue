<template>
    <div class="base-work-item-box">
        <div class="tip">
            <span class="err">审核未通过，请编辑后重新发送</span>
        </div>
        <div class="work-content-box">
            <div class="left">
                <div class="text-content" :class="{ 'expanded': isExpanded }">
                    {{ textContent }}
                </div>
                <ImgListBox :img-list="imgList"></ImgListBox>
            </div>
            <div class="get-content-more-box">
                <div class="get-content-more" @click="toggleExpand">
                    <span>{{ isExpanded ? '收起' : '查看全部' }}</span>
                    <img src="@/assets/images/下拉 icon.png" class="more" :class="{ 'rotated': isExpanded }">
                </div>
            </div>
            <div class="right">
                <div class="btn">修改</div>
                <div class="btn">分享</div>
                <div class="btn golden">重发</div>
                <div class="btn">编辑</div>
                <div class="btn">删除</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import ImgListBox from './ImgListBox.vue';
import pic from '@/assets/images/图11@2x.png'

const imgList = ref([pic, pic, pic, pic, pic, pic])
const isExpanded = ref(false)

const textContent = 'HR招聘技巧\n1.明确岗位需求：在招聘前，与用人部门深入沟通，清晰了解岗位职责、技能要求、工作经验、性格特点等，形成准确详与用人部门深入沟通，清晰了解岗位职责、技能要求、工作经验、性格特点等，形成准确详与用人部门深入沟通，清晰了解岗位职责、技能要求、工作经验、性格特点等，形成准确详'

const toggleExpand = () => {
    isExpanded.value = !isExpanded.value
}
</script>

<style lang="scss" scoped>
.base-work-item-box {
    display: flex;
    flex-direction: column;
    padding: 32px;
    background: #ffffff;
    border-radius: 20px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    .tip {
        display: flex;
        gap: 16px;
        align-items: center;

        span {
            display: flex;
            align-items: center;
            gap: 2px;
            font-size: 16px;
        }

        span.err {
            color: #FF5F57;

            &::before {
                content: '';
                width: 18px;
                height: 18px;
                background-size: 100% 100%;
                background-image: url('@/assets/images/提示2 icon@2x.png');
            }
        }
    }

    .work-content-box {
        flex-shrink: 0;
        flex-direction: column;
        display: flex;
        align-items: start;
        justify-content: space-between;
        margin-top: 16px;

        .left {
            flex: 2;
            flex-shrink: 0;

            .text-content {
                display: -webkit-box;
                line-clamp: 1;
                -webkit-line-clamp: 1;
                -webkit-box-orient: vertical;
                min-height: 20px;
                overflow: hidden;
                text-overflow: ellipsis;
                line-height: 1.5;
                word-wrap: break-word;
                white-space: normal;

                &.expanded {
                    display: block;
                    line-clamp: unset;
                    -webkit-line-clamp: unset;
                    overflow: visible;
                    white-space: normal;
                }
            }
        }

        .get-content-more-box {
            flex-shrink: 0;
            width: 100%;
            display: flex;
            justify-content: end;

            .get-content-more {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 37px;
                width: 130px;
                background: #f7f7f7;
                border-radius: 4px;
                cursor: pointer;
                transition: all 0.3s ease;

                &:hover {
                    background: #e8e8e8;
                }

                span {
                    font-size: 14px;
                    color: #666;
                }

                img.more {
                    width: 16px;
                    height: 16px;
                    margin-left: 8px;
                    transition: transform 0.3s ease;

                    &.rotated {
                        transform: rotate(180deg);
                    }
                }
            }
        }


        .right {
            margin-top: 24px;
            flex: 1;
            flex-shrink: 0;
            display: flex;
            width: 100%;
            align-items: start;
            flex-wrap: wrap;
            justify-content: end;
            column-gap: 24px;
            row-gap: 12px;

            .btn {
                font-size: 16px;
                padding: 8px 32px;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;

                &:hover {
                    background: #f5f5f5;
                }

                &.golden {
                    background-image: var(--background-golden);
                    color: #fff;
                    border: none;

                    &:hover {
                        opacity: 0.9;
                    }
                }
            }
        }
    }
}
</style>
