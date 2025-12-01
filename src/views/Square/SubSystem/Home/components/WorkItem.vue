<template>
    <div class="base-work-item-box">
        <!-- 审核状态提示 -->
        <div class="tip" v-if="article.status === 'rejected'">
            <span class="err">审核未通过，请编辑后重新发送</span>
        </div>
        <div class="tip" v-else-if="article.status === 'pending'">
            <span class="pending">审核中...</span>
        </div>
        
        <!-- 右上角菜单按钮 -->
        <div class="menu-btn-box">
            <el-dropdown @command="handleMenuCommand" trigger="click">
                <div class="menu-btn">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="5" r="2"/>
                        <circle cx="12" cy="12" r="2"/>
                        <circle cx="12" cy="19" r="2"/>
                    </svg>
                </div>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="delete">删除</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
        
        <div class="work-content-box">
            <div class="left">
                <div class="text-content" :class="{ 'expanded': isExpanded }">
                    {{ article.content || '' }}
                </div>
                <ImgListBox v-if="parsedImages.length > 0" :img-list="parsedImages"></ImgListBox>
            </div>
            <div class="get-content-more-box" v-if="article.content && article.content.length > 100">
                <div class="get-content-more" @click="toggleExpand">
                    <span>{{ isExpanded ? '收起' : '查看全部' }}</span>
                    <img src="@/assets/images/下拉 icon.png" class="more" :class="{ 'rotated': isExpanded }">
                </div>
            </div>
        </div>
        
        <!-- 底部统计信息 -->
        <div class="stats-box">
            <span class="stat-item">
                <img src="@/assets/images/点赞 icon@2x.png" class="stat-icon" />
                {{ article.likeNum || 0 }}
            </span>
            <span class="stat-item">
                <img src="@/assets/images/评论 icon@2x.png" class="stat-icon" />
                {{ article.commentNum || 0 }}
            </span>
            <span class="stat-item">
                <img src="@/assets/images/收藏 icon@2x.png" class="stat-icon" />
                {{ article.favoriteNum || 0 }}
            </span>
            <span class="time">{{ formatTime(article.createTime) }}</span>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { deleteArticle } from '@/apis/square';
import ImgListBox from './ImgListBox.vue';

const props = defineProps({
    article: {
        type: Object,
        default: () => ({})
    }
})

const emit = defineEmits(['delete'])

const isExpanded = ref(false)
const deleting = ref(false)

// 解析图片列表
const parsedImages = computed(() => {
    if (!props.article.images) return []
    
    try {
        const images = props.article.images
        
        if (typeof images === 'string') {
            const trimmed = images.trim()
            if (!trimmed) return []
            
            // JSON数组格式
            if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
                return JSON.parse(trimmed)
            }
            
            // 逗号分隔格式
            return trimmed.split(',').filter(Boolean)
        }
        
        if (Array.isArray(images)) {
            return images
        }
    } catch (error) {
        console.error('解析图片失败:', error)
    }
    
    return []
})

const toggleExpand = () => {
    isExpanded.value = !isExpanded.value
}

// 菜单命令处理
const handleMenuCommand = (command) => {
    if (command === 'delete') {
        handleDelete()
    }
}

// 格式化时间
const formatTime = (timeString) => {
    if (!timeString) return ''
    const date = new Date(timeString)
    const now = new Date()
    const diff = now - date
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)
    
    if (seconds < 60) return '刚刚'
    if (minutes < 60) return `${minutes}分钟前`
    if (hours < 24) return `${hours}小时前`
    if (days < 7) return `${days}天前`
    
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    })
}

// 删除作品
const handleDelete = async () => {
    if (deleting.value) return
    
    try {
        await ElMessageBox.confirm('确定要删除这条作品吗？删除后无法恢复', '删除确认', {
            confirmButtonText: '删除',
            cancelButtonText: '取消',
            type: 'warning'
        })
        
        deleting.value = true
        
        const response = await deleteArticle(props.article.id)
        
        console.log('📥 [删除作品响应]', response)
        
        if (response.code === 200 || response.code === 0 || response.success) {
            ElMessage.success('删除成功')
            emit('delete', props.article.id)
        } else {
            ElMessage.error(response.message || '删除失败')
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.error('❌ 删除失败:', error)
            ElMessage.error('删除失败: ' + (error.message || '未知错误'))
        }
    } finally {
        deleting.value = false
    }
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
    position: relative;

    .menu-btn-box {
        position: absolute;
        top: 24px;
        right: 24px;
        z-index: 10;
        
        .menu-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            cursor: pointer;
            color: #999;
            transition: all 0.3s;
            
            &:hover {
                background-color: #f5f5f5;
                color: #333;
            }
            
            svg {
                display: block;
            }
        }
    }

    .tip {
        display: flex;
        gap: 16px;
        align-items: center;
        margin-bottom: 8px;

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
        
        span.pending {
            color: #f39d27;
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
            width: 100%;

            .text-content {
                display: -webkit-box;
                line-clamp: 3;
                -webkit-line-clamp: 3;
                -webkit-box-orient: vertical;
                min-height: 20px;
                overflow: hidden;
                text-overflow: ellipsis;
                line-height: 1.5;
                word-wrap: break-word;
                white-space: pre-wrap;

                &.expanded {
                    display: block;
                    line-clamp: unset;
                    -webkit-line-clamp: unset;
                    overflow: visible;
                    white-space: pre-wrap;
                }
            }
        }

        .get-content-more-box {
            flex-shrink: 0;
            width: 100%;
            display: flex;
            justify-content: end;
            margin-top: 12px;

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
    
    .stats-box {
        display: flex;
        align-items: center;
        gap: 24px;
        margin-top: 20px;
        padding-top: 16px;
        border-top: 1px solid #f0f0f0;
        
        .stat-item {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 14px;
            color: #999;
            
            .stat-icon {
                width: 16px;
                height: 16px;
            }
        }
        
        .time {
            margin-left: auto;
            font-size: 14px;
            color: #999;
        }
    }
}
</style>
