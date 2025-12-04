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
                                        :class="{ active: (userDetail || author).isFollow === 'Y' }"
                                        @click="handleFollow">
                                        {{ (userDetail || author).isFollow === 'Y' ? '已关注' : '关注' }}
                                    </div>
                                </div>
                                <div class="content">
                                    <div class="tip">
                                        动态
                                    </div>
                                    <div v-if="userDetailArticles.length > 0" class="img-list">
                                        <img 
                                            v-for="(img, index) in userDetailArticles.slice(0, 4)" 
                                            :key="index"
                                            :src="img" 
                                            class="item">
                                    </div>
                                    <div v-else class="img-list-empty">
                                        暂无动态
                                    </div>
                                </div>
                                <div class="sub-btn" @click="handleSendMessage">
                                    发消息
                                </div>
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
            <!-- 转发评论 -->
            <div v-if="isForward && article.forwardComment" class="forward-comment">
                {{ article.forwardComment }}
            </div>
            
            <!-- 原文内容（如果是转发） -->
            <div v-if="isForward && originalArticle" class="original-article">
                <div class="original-header">
                    <img :src="originalAuthor.avatar || '@/assets/images/头像5@2x.png'" class="original-avatar">
                    <div class="original-author-info">
                        <span class="original-name">{{ originalAuthor.nickName || '原作者' }}</span>
                        <span v-if="originalAuthor.position && originalAuthor.workYears" class="original-position">
                            {{ originalAuthor.position }}·{{ originalAuthor.workYears }}
                        </span>
                        <span v-else-if="originalAuthor.companyName && originalAuthor.hrTitle" class="original-position">
                            {{ originalAuthor.companyName }} · {{ originalAuthor.hrTitle }}
                        </span>
                    </div>
                </div>
                <h3 v-if="originalArticle.title" class="original-title">{{ originalArticle.title }}</h3>
                <div class="original-content">{{ originalArticle.content || '暂无内容' }}</div>
                <ImgListBox v-if="originalImgList.length" :img-list="originalImgList"></ImgListBox>
            </div>
            
            <!-- 普通内容（非转发） -->
            <template v-else>
                <h3 v-if="article.title" class="msg-title">{{ article.title }}</h3>
                <div class="msg-text">{{ article.content || '暂无内容' }}</div>
                <ImgListBox v-if="imgList.length" :img-list="imgList"></ImgListBox>
            </template>
            
            <div class="operation-box">
                <div class="item" @click="handleLike" :class="{ active: article.isLike === '1' }">
                    <img class="icon" src="@/assets/images/点赞 icon@2x.png">
                    <span>点赞</span>
                    <span v-if="article.likeNum > 0" class="count">{{ article.likeNum }}</span>
                </div>
                <div class="item" @click="toggleComments" :class="{ active: showComments }">
                    <img class="icon" src="@/assets/images/评论 icon@2x.png">
                    <span>{{ article.commentNum || 0 }}</span>
                </div>
                <div class="item" @click="handleForward">
                    <img class="icon" src="@/assets/images/转发 icon@2x.png">
                    <span>转发</span>
                    <span v-if="article.forwardNum > 0" class="count">{{ article.forwardNum }}</span>
                </div>
                <div class="item" @click="handleFavorite" :class="{ active: article.isFavorite === '1' }">
                    <img class="icon" src="@/assets/images/收藏 icon@2x.png">
                    <span>收藏</span>
                    <span v-if="article.favoriteNum > 0" class="count">{{ article.favoriteNum }}</span>
                </div>
            </div>
        </div>
        
        <!-- 评论区域 -->
        <div v-if="showComments" class="comments-section">
            <div class="comments-header">
                <span class="comments-count">{{ commentList.length }}条评论</span>
            </div>
            
            <div class="comments-list">
                <div v-if="commentLoading && commentList.length === 0" class="comment-loading">
                    加载中...
                </div>
                
                <div v-else-if="commentList.length === 0" class="comment-empty">
                    暂无评论
                </div>
                
                <template v-else>
                    <div 
                        v-for="comment in commentList" 
                        :key="comment.id"
                        class="comment-item">
                        <img :src="comment.author?.avatar || '@/assets/images/头像5@2x.png'" class="comment-avatar" />
                        <div class="comment-body">
                            <div class="comment-header">
                                <span class="comment-author">{{ comment.author?.nickName || '匿名用户' }}</span>
                                <span v-if="comment.parentUserName" class="reply-to">@ {{ comment.parentUserName }}</span>
                                <span class="comment-time">{{ formatCommentTime(comment.createTime) }}</span>
                            </div>
                            <div class="comment-content">{{ comment.content }}</div>
                            <div class="comment-actions">
                                <span class="action-btn" @click="handleReplyComment(comment)">回复</span>
                                <span class="action-btn" @click="handleLikeComment(comment)" :class="{ active: comment.isLike === 'Y' }">
                                    点赞<span v-if="comment.likeNum > 0">({{ comment.likeNum }})</span>
                                </span>
                                <span v-if="comment.userId === currentUserId" class="action-btn delete-btn" @click="handleDeleteComment(comment)">删除</span>
                                <span v-else class="action-btn report-btn" @click="handleReportComment(comment)">举报</span>
                            </div>
                        </div>
                    </div>
                    
                    <div v-if="commentList.length >= 10" class="load-more-comments">
                        查看更多 ~
                    </div>
                </template>
            </div>
            
            <div class="comment-input-area">
                <el-input
                    v-model="newCommentContent"
                    :placeholder="commentPlaceholder"
                    :maxlength="500"
                    clearable
                />
                <el-button 
                    type="primary" 
                    @click="handlePostComment"
                    :loading="commentLoading"
                    :disabled="!newCommentContent.trim()"
                    class="send-btn">
                    发布
                </el-button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue';
import { getSquareUserInfoById, followUser, unfollowUser, getArticleComments, postComment, likeComment, deleteComment } from '@/apis/square';
import { ElMessage, ElMessageBox } from 'element-plus';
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
})

const emit = defineEmits(['like', 'comment', 'forward', 'favorite'])

// 用户详细信息
const userDetail = ref(null)
const userDetailLoading = ref(false)

// 评论相关状态
const showComments = ref(false)
const commentList = ref([])
const commentLoading = ref(false)
const newCommentContent = ref('')
const currentUserId = ref(1)
const replyToComment = ref(null)

const commentPlaceholder = computed(() => {
    if (replyToComment.value) {
        return `回复 ${replyToComment.value.author?.nickName || '用户'}`
    }
    return '说点什么...'
})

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
        const currentUserIdVal = userStore.userInfo?.id
        
        if (!currentUserIdVal) {
            ElMessage.warning('请先登录')
            return
        }
        
        if (!targetUserId) {
            ElMessage.warning('用户信息不完整')
            return
        }
        
        const response = await chatAPI.getOrCreateConversation(currentUserIdVal.toString(), targetUserId.toString())
        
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

// 处理图片列表
const imgList = computed(() => {
    if (!props.article || !props.article.images) return []
    
    try {
        if (typeof props.article.images === 'string') {
            const trimmed = props.article.images.trim()
            if (!trimmed) return []
            
            if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
                return JSON.parse(trimmed)
            }
            
            return trimmed.split(',').filter(Boolean)
        }
        
        if (Array.isArray(props.article.images)) {
            return props.article.images
        }
    } catch (error) {
        console.error('❌ 解析图片列表失败:', error)
    }
    
    return []
})

const author = computed(() => props.article.author || {})

const isForward = computed(() => {
    return props.article.originalArticleId && props.article.originalArticleId > 0
})

const originalArticle = computed(() => props.article.originalArticle || null)

const originalAuthor = computed(() => {
    if (originalArticle.value && originalArticle.value.author) {
        return originalArticle.value.author
    }
    return {}
})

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

const originalImgList = computed(() => {
    if (!originalArticle.value || !originalArticle.value.images) return []
    
    try {
        const images = originalArticle.value.images
        
        if (typeof images === 'string') {
            const trimmed = images.trim()
            if (!trimmed) return []
            
            if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
                return JSON.parse(trimmed)
            }
            
            return trimmed.split(',').filter(Boolean)
        }
        
        if (Array.isArray(images)) {
            return images
        }
    } catch (error) {
        console.error('❌ 解析原文图片列表失败:', error)
    }
    
    return []
})

const formatTime = (timeString) => {
    if (!timeString) return ''
    const date = new Date(timeString)
    const now = new Date()
    const diff = now - date
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) return '今天'
    if (days === 1) return '昨天'
    if (days < 7) return `${days}天前`
    
    return date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
}

const formatCommentTime = (timeString) => {
    if (!timeString) return ''
    const date = new Date(timeString)
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })
}

const toggleComments = async () => {
    showComments.value = !showComments.value
    
    if (showComments.value && commentList.value.length === 0) {
        await loadComments()
    }
}

const loadComments = async () => {
    try {
        commentLoading.value = true
        const response = await getArticleComments(props.article.id)
        
        let data = response
        if (response.code === 200 || response.code === 0) {
            data = response.data
        }
        
        if (Array.isArray(data)) {
            commentList.value = data
        } else if (data && Array.isArray(data.items)) {
            commentList.value = data.items
        } else {
            commentList.value = []
        }
    } catch (error) {
        console.error('❌ 加载评论失败:', error)
        commentList.value = []
    } finally {
        commentLoading.value = false
    }
}

const handlePostComment = async () => {
    const content = newCommentContent.value.trim()
    if (!content) return
    
    try {
        commentLoading.value = true
        
        const response = await postComment({
            articleId: props.article.id,
            content: content
        })
        
        if (response.code === 200 || response.success) {
            ElMessage.success('评论成功')
            newCommentContent.value = ''
            await loadComments()
        } else {
            ElMessage.error(response.message || '评论失败')
        }
    } catch (error) {
        console.error('❌ 评论失败:', error)
        ElMessage.error('评论失败')
    } finally {
        commentLoading.value = false
    }
}

const handleReplyComment = (comment) => {
    replyToComment.value = comment
    newCommentContent.value = ''
}

const handleLikeComment = async (comment) => {
    try {
        await likeComment(comment.id)
        ElMessage.success('操作成功')
        await loadComments()
    } catch (error) {
        ElMessage.error('操作失败')
    }
}

const handleDeleteComment = async (comment) => {
    try {
        await ElMessageBox.confirm('确定要删除这条评论吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        })
        
        await deleteComment(comment.id)
        ElMessage.success('删除成功')
        await loadComments()
    } catch (error) {
        if (error !== 'cancel') {
            ElMessage.error('删除失败')
        }
    }
}

const handleReportComment = (comment) => {
    ElMessage.info('举报功能开发中...')
}

const handleLike = () => emit('like')
const handleForward = () => emit('forward')
const handleFavorite = () => emit('favorite')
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
            margin-bottom: 12px;
            word-break: break-word;
        }
        
        .forward-comment {
            font-size: 16px;
            color: #333;
            line-height: 1.6;
            margin-bottom: 12px;
            word-break: break-word;
        }

        .original-article {
            background: #f5f5f5;
            border-radius: 12px;
            padding: 16px;
            margin-top: 12px;

            .original-header {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 12px;

                .original-avatar {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    flex-shrink: 0;
                }

                .original-author-info {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;

                    .original-name {
                        font-size: 14px;
                        font-weight: 600;
                        color: #333;
                    }

                    .original-position {
                        font-size: 12px;
                        color: #666;
                    }
                }
            }

            .original-title {
                font-size: 16px;
                font-weight: 600;
                color: #333;
                margin-bottom: 8px;
            }

            .original-content {
                font-size: 14px;
                color: #666;
                line-height: 1.6;
                margin-bottom: 12px;
                word-break: break-word;
            }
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

.comments-section {
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid #f0f0f0;
    
    .comments-header {
        margin-bottom: 16px;
        
        .comments-count {
            font-size: 16px;
            font-weight: 600;
            color: #333;
        }
    }
    
    .comments-list {
        .comment-loading,
        .comment-empty {
            text-align: center;
            padding: 40px 0;
            color: #999;
            font-size: 14px;
        }
        
        .comment-item {
            display: flex;
            gap: 12px;
            margin-bottom: 20px;
            
            .comment-avatar {
                width: 36px;
                height: 36px;
                border-radius: 50%;
                flex-shrink: 0;
            }
            
            .comment-body {
                flex: 1;
                
                .comment-header {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 8px;
                    
                    .comment-author {
                        font-size: 14px;
                        font-weight: 600;
                        color: #333;
                    }
                    
                    .reply-to {
                        font-size: 14px;
                        color: #666;
                    }
                    
                    .comment-time {
                        font-size: 12px;
                        color: #999;
                        margin-left: auto;
                    }
                }
                
                .comment-content {
                    font-size: 14px;
                    color: #333;
                    line-height: 1.6;
                    margin-bottom: 8px;
                    word-break: break-word;
                }
                
                .comment-actions {
                    display: flex;
                    gap: 16px;
                    
                    .action-btn {
                        font-size: 13px;
                        color: #666;
                        cursor: pointer;
                        user-select: none;
                        transition: all 0.2s;
                        
                        &:hover {
                            color: #b58542;
                        }
                        
                        &.active {
                            color: #b58542;
                            font-weight: 600;
                        }
                        
                        &.delete-btn:hover {
                            color: #ff4d4f;
                        }
                        
                        &.report-btn:hover {
                            color: #ff4d4f;
                        }
                    }
                }
            }
        }
        
        .load-more-comments {
            text-align: center;
            padding: 16px 0;
            color: #b58542;
            font-size: 14px;
            cursor: pointer;
            
            &:hover {
                opacity: 0.8;
            }
        }
    }
    
    .comment-input-area {
        margin-top: 24px;
        display: flex;
        gap: 12px;
        align-items: center;
        padding-top: 16px;
        border-top: 1px solid #f0f0f0;
        
        :deep(.el-input__wrapper) {
            border-radius: 20px;
        }
        
        .send-btn {
            min-width: 80px;
            border-radius: 20px;
            background-image: var(--background-golden);
            border: none;
            
            &:hover:not(:disabled) {
                opacity: 0.9;
            }
        }
    }
}
</style>
