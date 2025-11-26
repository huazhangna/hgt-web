<template>
    <div class="msg-box">
        <div class="user-box">
            <div class="user">
                <img 
                    :src="author.avatar || '@/assets/images/头像5@2x.png'" 
                    :alt="author.nickName"
                    class="pic">
                <div class="name">
                    <h3>{{ author.nickName || '用户' }}</h3>
                    <span v-if="author.position && author.workYears">
                        {{ author.position }}·{{ author.workYears }}
                    </span>
                    <span v-else-if="author.companyName && author.hrTitle">
                        {{ author.companyName }} · {{ author.hrTitle }}
                    </span>
                    <span v-else>{{ formatTime(article.createTime) }}</span>
                </div>
            </div>
            <img src="@/assets/images/更多_icon@2x.png" class="more">
        </div>
        <div class="msg-content">
            <h3 v-if="article.title" class="msg-title">{{ article.title }}</h3>
            <div class="msg-text">{{ article.content || '暂无内容' }}</div>
            <ImgListBox v-if="imgList.length" :img-list="imgList"></ImgListBox>
            <div class="operation-box">
                <div 
                    class="item" 
                    :class="{ active: article.isLike === '1' }"
                    @click="handleLike">
                    <img class="icon" src="@/assets/images/点赞 icon@2x.png">
                    <span>点赞</span>
                    <span v-if="article.likeNum > 0" class="count">{{ article.likeNum }}</span>
                </div>
                <div class="item" @click="handleComment">
                    <img class="icon" src="@/assets/images/评论 icon@2x.png">
                    <span>评论</span>
                    <span v-if="article.commentNum > 0" class="count">{{ article.commentNum }}</span>
                </div>
                <div class="item" @click="handleForward">
                    <img class="icon" src="@/assets/images/转发 icon@2x.png">
                    <span>转发</span>
                    <span v-if="article.forwardNum > 0" class="count">{{ article.forwardNum }}</span>
                </div>
                <div 
                    class="item" 
                    :class="{ active: article.isFavorite === '1' }"
                    @click="handleFavorite">
                    <img class="icon" src="@/assets/images/收藏 icon@2x.png">
                    <span>收藏</span>
                    <span v-if="article.favoriteNum > 0" class="count">{{ article.favoriteNum }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import ImgListBox from './ImgListBox.vue';

const props = defineProps({
    article: {
        type: Object,
        default: () => ({})
    }
});

const emit = defineEmits(['like', 'comment', 'forward', 'favorite']);

// 作者信息
const author = computed(() => props.article.author || {});

// 处理图片列表
const imgList = computed(() => {
    if (!props.article || !props.article.images) return [];
    
    try {
        // 如果是字符串
        if (typeof props.article.images === 'string') {
            const trimmed = props.article.images.trim();
            
            // 空字符串
            if (!trimmed) return [];
            
            // JSON数组格式: ["url1", "url2"]
            if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
                return JSON.parse(trimmed);
            }
            
            // 逗号分隔格式: url1,url2,url3
            return trimmed.split(',').filter(Boolean);
        }
        
        // 如果是数组，直接返回
        if (Array.isArray(props.article.images)) {
            return props.article.images;
        }
    } catch (error) {
        console.error('❌ 解析图片列表失败:', error, props.article.images);
    }
    
    return [];
});

// 格式化时间
const formatTime = (timeString) => {
    if (!timeString) return '';
    const date = new Date(timeString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return '今天';
    if (days === 1) return '昨天';
    if (days < 7) return `${days}天前`;
    
    return date.toLocaleDateString('zh-CN', {
        month: '2-digit',
        day: '2-digit'
    });
};

// 操作按钮点击
const handleLike = () => emit('like');
const handleComment = () => emit('comment');
const handleForward = () => emit('forward');
const handleFavorite = () => emit('favorite');
</script>

<style lang="scss" scoped>
.msg-box {
    padding: 32px;
    background: #fafafa;
    border-radius: 20px;
    display: flex;
    flex-direction: column;

    .user-box {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .user {
            display: flex;
            gap: 6px;

            img.pic {
                border-radius: 50%;
                height: 44px;
                width: 44px;
            }

            .name {
                display: flex;
                flex-direction: column;
                font-size: 16px;

                span {
                    font-size: 14px;
                }
            }

        }

        img.more {
            width: 24px;
            height: 24px;
        }
    }

    .msg-content {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 24px;

        h3.msg-title {
            font-size: 20px;
        }

        .msg-text {
            font-size: 18px;
        }
    }

    .operation-box {
        margin-top: 35px;
        display: flex;
        gap: 33px;
        font-size: 16px;

        .item {
            display: flex;
            align-items: center;
            gap: 4px;
            cursor: pointer;
            transition: all 0.3s;
            user-select: none;

            img.icon {
                width: 20px;
                height: 20px;
            }
            
            .count {
                margin-left: 4px;
                color: #999;
                font-size: 14px;
            }
            
            &:hover {
                color: #b58542;
                
                .count {
                    color: #b58542;
                }
            }
            
            &.active {
                color: #b58542;
                font-weight: 600;
                
                .count {
                    color: #b58542;
                }
            }
        }
    }
}
</style>