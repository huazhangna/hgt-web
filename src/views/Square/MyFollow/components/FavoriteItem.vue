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
import { watch, ref, computed } from 'vue'
import { ElMessageBox } from 'element-plus'
import ImgListBox from './ImgListBox.vue';

const props = defineProps({
    favoriteItem: { type: Object, default: () => ({}) }, 
    showSelect: { type: Boolean, default: false }, 
    isSelect: { type: Boolean, default: false }
})
const emit = defineEmits(['cancel-follow', 'report', 'select-change'])

const _isSelect = ref(false)
watch(() => props.isSelect, (value) => {
    _isSelect.value = value
})

// 取消关注
const cancelFollowfn = () => {
    ElMessageBox.confirm('确定要取消关注吗?', '取消关注', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        emit('cancel-follow', props.favoriteItem?.id)
    }).catch(() => {
        // 用户取消
    })
}

// 发起举报
const reportFn = () => {
    ElMessageBox.confirm('确定要举报该用户吗?', '举报', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        emit('report', props.favoriteItem?.id)
    }).catch(() => {
        // 用户取消
    })
}

// 选择框状态改变
const selectChangeFn = (e) => {
    emit('select-change', { id: props.favoriteItem?.id, value: e.target.checked })
}

const isExpanded = ref(false)

const toggleExpand = () => {
    isExpanded.value = !isExpanded.value
}

// 计算属性: 从用户的文章字段解析图片列表
const imgList = computed(() => {
    if (!props.favoriteItem?.article) return []
    
    try {
        // 尝试解析 article 字段（可能是 JSON 字符串或包含图片URL的字符串）
        const article = props.favoriteItem.article
        
        // 如果是逗号分隔的图片URL字符串
        if (typeof article === 'string' && article.includes(',')) {
            return article.split(',').filter(url => url.trim())
        }
        
        // 如果是单个图片URL
        if (typeof article === 'string' && article.trim()) {
            return [article.trim()]
        }
        
        return []
    } catch (error) {
        console.warn('解析文章图片失败:', error)
        return []
    }
})

// 计算属性: 用户描述或文章内容
const textContent = computed(() => {
    const item = props.favoriteItem
    
    // 优先显示用户描述
    if (item?.description) {
        return item.description
    }
    
    // 否则显示文章内容
    if (item?.article && typeof item.article === 'string') {
        return item.article
    }
    
    return '暂无内容'
})

// 计算属性: 用户信息显示
const userInfo = computed(() => {
    const item = props.favoriteItem
    const parts = []
    
    if (item?.userType === 'enterprise') {
        // 企业用户
        if (item?.companyName) parts.push(item.companyName)
        if (item?.hrTitle) parts.push(item.hrTitle)
    } else {
        // 普通用户
        if (item?.position) parts.push(item.position)
        if (item?.workYears) parts.push(item.workYears)
    }
    
    return parts.join(' · ') || '用户'
})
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
