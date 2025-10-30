<template>
    <div class="base-work-item-box">
        <div class="work-content-box">
            <div class="select-box" :class="{ showSelect: showSelect }">
                <input type="checkbox" class="golden" :checked="_isSelect" @change="selectChangeFn">
            </div>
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
                <div class="btn">取消收藏</div>

                <el-dropdown placement="bottom" trigger="click">
                    <div class="btn more">
                        <img src="@/assets/images/更多 icon@2x.png" class="more-icon" />
                    </div>
                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item @click="cancelFollowfn">取消收藏</el-dropdown-item>
                            <el-dropdown-item @click="reportFn">举报他</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>
        </div>
    </div>
</template>

<script setup>
import { watch, ref } from 'vue'
import ImgListBox from './ImgListBox.vue';
import pic from '@/assets/images/图11@2x.png'

const props = defineProps({
    favoriteItem: { type: Object, default: {} }, showSelect: { type: Boolean, default: false }, isSelect: { type: Boolean, default: false }
})
const emit = defineEmits(['cancel-follow', 'report', 'select-change'])

const _isSelect = ref(false)
watch(() => props.isSelect, (value) => {
    _isSelect.value = value
})

// 取消收藏
const cancelFollowfn = () => {
    ElMessageBox.confirm('确定要取消该项收藏吗?').then(() => {
        emit('cancel-follow', props.favoriteItem?.id)
    })
}
// 发起举报
const reportFn = () => {
    ElMessageBox.confirm('确定要举报该帖子吗?').then(() => {
        emit('report', props.favoriteItem?.id)
    })
}

// 选择框状态改变
const selectChangeFn = (e) => {
    emit('select-change', { id: props.favoriteItem?.id, value: e.target.checked })
}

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
    padding: 24px;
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
        // gap: 24px;

        .select-box {
            visibility: hidden;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 30px;

            &.showSelect {
                visibility: visible;
            }
        }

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
            flex: 1;
            flex-shrink: 0;
            width: 100%;
            display: flex;
            margin-top: 24px;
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

                &.more {
                    padding: 8px 8px;
                }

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

                img.more-icon {
                    width: 24px;
                    height: 24px;
                }
            }
        }
    }
}
</style>
