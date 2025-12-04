<template>
    <div class="msg-box">
        <div class="user-box">
            <div class="user">
                <el-popover 
                    placement="right-start"
                    popper-style="width:270px;border-radius: 20px;box-shadow: 4px 6px 10.8px 8px rgba(0,0,0,0.03);padding: 0;"
                    trigger="click"
                    @show="handlePopoverVisibleChange(true)">
                    <template #default>
                        <div class="show-more">
                            <div v-if="userDetailLoading" class="loading-state">
                                <span>加载中...</span>
                            </div>
                            <template v-else>
                                <div class="top">
                                    <div class="user-box">
                                        <img 
                                            :src="(userDetail || author).avatar || '@/assets/images/头像5@2x.png'" 
                                            class="avatar">
                                        <div class="info">
                                            <h3>{{ (userDetail || author).nickName || '用户' }}</h3>
                                            <span v-if="(userDetail || author).position && (userDetail || author).workYears">
                                                {{ (userDetail || author).position }}·{{ (userDetail || author).workYears }}
                                            </span>
                                            <span v-else-if="(userDetail || author).companyName && (userDetail || author).hrTitle">
                                                {{ (userDetail || author).companyName }} · {{ (userDetail || author).hrTitle }}
                                            </span>
                                        </div>
                                    </div>
                                    <div 
                                        class="btn" 
                                        :class="{ active: (userDetail || author).isFollow === 'N' }"
                                        @click="handleFollow">
                                        {{ (userDetail || author).isFollow === 'Y' ? '已关注' : '关注' }}
                                    </div>
                                </div>
                                <div class="content">
                                    <div class="tip">动态</div>
                                    <div v-if="userDetailArticles.length > 0" class="img-list">
                                        <img 
                                            v-for="(img, index) in userDetailArticles.slice(0, 4)" 
                                            :key="index"
                                            :src="img" 
                                            class="item">
                                    </div>
                                    <div v-else class="img-list-empty">暂无动态</div>
                                </div>
                                <div class="sub-btn" @click="handleSendMessage">发消息</div>
                            </template>
                        </div>
                    </template>
                    <template #reference>
                        <img :src="author.avatar || '@/assets/images/头像5@2x.png'" alt="" class="pic">
                    </template>
                </el-popover>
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
                <div class="item" :class="{ active: article.isLike === '1' }" @click="handleLike">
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
                <div class="item" :class="{ active: article.isFavorite === '1' }" @click="handleFavorite">
                    <img class="icon" src="@/assets/images/收藏 icon@2x.png">
                    <span>收藏</span>
                    <span v-if="article.favoriteNum > 0" class="count">{{ article.favoriteNum }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue';
import { getSquareUserInfoById, followUser, unfollowUser } from '@/apis/square';
import { ElMessage } from 'element-plus';
import ImgListBox from './ImgListBox.vue';
import { useUserStore } from '@/stores/user';
import { chatAPI } from '@/apis/chat';

const userStore = useUserStore()
const chatCtx = inject('chat', null)

const props = defineProps({
    article: {
        type: Object,
        default: () => ({})
    }
});

const emit = defineEmits(['like', 'comment', 'forward', 'favorite']);

// 用户详细信息
const userDetail = ref(null)
const userDetailLoading = ref(false)

// 作者信息
const author = computed(() => props.article.author || {});

// 获取用户详细信息
const loadUserDetail = async () => {
    const userId = props.article.author?.id || props.article.squareUserId
    if (!userId) return
    
    if (userDetail.value && userDetail.value.id === userId) return
    
    try {
        userDetailLoading.value = true
        const response = await getSquareUserInfoById(userId)
        
        let data = response
        if (response.code === 200 || response.code === 0) {
            data = response.data
        }
        
        if (data) {
            userDetail.value = data
        }
    } catch (error) {
        console.error('❌ 获取用户信息失败:', error)
    } finally {
        userDetailLoading.value = false
    }
}

const handlePopoverVisibleChange = (visible) => {
    if (visible) {
        loadUserDetail()
    }
}

// 关注/取消关注用户
const handleFollow = async () => {
    const userId = userDetail.value?.id || props.article.author?.id || props.article.squareUserId
    if (!userId) {
        ElMessage.warning('用户信息不完整')
        return
    }
    
    const isFollowed = (userDetail.value || props.article.author)?.isFollow === 'Y'
    
    try {
        let response
        if (isFollowed) {
            response = await unfollowUser(userId)
        } else {
            response = await followUser(userId)
        }
        
        if (response.code === 200 || response.code === 0 || response.success) {
            const newFollowStatus = isFollowed ? 'N' : 'Y'
            
            if (userDetail.value) {
                userDetail.value.isFollow = newFollowStatus
            }
            
            if (props.article.author) {
                props.article.author.isFollow = newFollowStatus
            }
            
            ElMessage.success(isFollowed ? '已取消关注' : '关注成功')
        } else {
            ElMessage.error(response.message || '操作失败')
        }
    } catch (error) {
        console.error('❌ 关注操作失败:', error)
        ElMessage.error('操作失败: ' + (error.message || '未知错误'))
    }
}

// 发消息
const handleSendMessage = async () => {
    try {
        const targetUserId = userDetail.value?.id || props.article.author?.id || props.article.squareUserId
        const currentUserId = userStore.userInfo?.id
        
        if (!currentUserId) {
            ElMessage.warning('请先登录')
            return
        }
        
        if (!targetUserId) {
            ElMessage.warning('用户信息不完整')
            return
        }
        
        const response = await chatAPI.getOrCreateConversation(currentUserId.toString(), targetUserId.toString())
        
        const conversationId = response.data?.conversationId || response.conversationId || response.data?.id
        
        if (conversationId) {
            if (chatCtx && chatCtx.openChat) {
                chatCtx.openChat(conversationId)
                ElMessage.success('会话已创建')
            } else {
                ElMessage.warning('无法打开聊天窗口')
            }
        } else {
            ElMessage.warning('无法创建会话')
        }
    } catch (error) {
        console.error('❌ 发消息失败:', error)
        ElMessage.error('发消息失败: ' + (error.message || '未知错误'))
    }
}

// 用户动态图片列表
const userDetailArticles = computed(() => {
    if (!userDetail.value) return []
    
    if (userDetail.value.article) {
        try {
            if (typeof userDetail.value.article === 'string') {
                const parsed = JSON.parse(userDetail.value.article)
                if (Array.isArray(parsed)) {
                    return parsed.map(item => item.images || '').filter(Boolean)
                }
            }
        } catch (e) {}
    }
    
    return []
})

// 处理图片列表
const imgList = computed(() => {
    if (!props.article || !props.article.images) return [];
    
    try {
        if (typeof props.article.images === 'string') {
            const trimmed = props.article.images.trim();
            if (!trimmed) return [];
            
            if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
                return JSON.parse(trimmed);
            }
            
            return trimmed.split(',').filter(Boolean);
        }
        
        if (Array.isArray(props.article.images)) {
            return props.article.images;
        }
    } catch (error) {
        console.error('❌ 解析图片列表失败:', error);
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
    
    return date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' });
};

// 操作按钮点击
const handleLike = () => emit('like');
const handleComment = () => emit('comment');
const handleForward = () => emit('forward');
const handleFavorite = () => emit('favorite');
</script>

<style lang="scss" scoped>
.show-more {
    padding: 24px 0;
    padding-bottom: 0;
    display: flex;
    flex-direction: column;
    height: 200px;

    .loading-state {
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        color: #999;
        font-size: 14px;
    }

    .top {
        padding: 0 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .user-box {
            display: flex;
            gap: 5px;
            align-items: center;

            img.avatar {
                width: 44px;
                height: 44px;
                border-radius: 50%;
            }

            .info {
                h3 {
                    font-size: 16px;
                    font-weight: 800;
                }
            }
        }

        .btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 67px;
            height: 28px;
            background: #f2f2f2;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.3s;
            
            &.active {
                background: #b58542;
                color: #fff;
            }
            
            &:hover {
                opacity: 0.8;
            }
        }
    }

    .content {
        padding: 0 24px;
        display: flex;
        align-items: center;
        height: 80px;
        gap: 8px;
        color: #000;
        font-size: 16px;
        border-bottom: 1px solid #e8e8e8;

        .tip {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-shrink: 0;
            width: 40px;
        }

        .img-list {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 7px;

            img {
                width: 100%;
                object-fit: contain;
                border-radius: 8px;
            }
        }
        
        .img-list-empty {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #999;
            font-size: 14px;
        }
    }

    .sub-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        color: transparent;
        background-clip: text;
        -webkit-background-clip: text;
        font-weight: 800;
        background-image: var(--background-golden);
        cursor: pointer;
    }
}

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
                cursor: pointer;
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
            line-height: 1.6;
            color: #333;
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
