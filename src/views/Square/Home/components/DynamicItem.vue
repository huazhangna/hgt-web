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
            <!-- 评论数量标题 -->
            <div class="comments-header">
                <span class="comments-count">{{ commentList.length }}条评论</span>
            </div>
            
            <!-- 评论列表 -->
            <div class="comments-list">
                <!-- 加载状态 -->
                <div v-if="commentLoading && commentList.length === 0" class="comment-loading">
                    加载中...
                </div>
                
                <!-- 空状态 -->
                <div v-else-if="commentList.length === 0" class="comment-empty">
                    暂无评论
                </div>
                
                <!-- 评论内容 -->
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
                                <span class="action-btn" @click="handleReplyComment(comment)">
                                    回复
                                </span>
                                <span class="action-btn" @click="handleLikeComment(comment)" :class="{ active: comment.isLike === 'Y' }">
                                    点赞
                                    <span v-if="comment.likeNum > 0">({{ comment.likeNum }})</span>
                                </span>
                                <span v-if="comment.userId === currentUserId" class="action-btn delete-btn" @click="handleDeleteComment(comment)">
                                    删除
                                </span>
                                <span v-else class="action-btn report-btn" @click="handleReportComment(comment)">
                                    举报
                                </span>
                            </div>
                        </div>
                    </div>
                    
                  <!-- 查看更多 -->
                    <div v-if="commentList.length >= 10" class="load-more-comments">
                        查看更多 ~
                    </div>
                </template>
            </div>
            
            <!-- 评论输入框（底部） -->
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
const currentUserId = ref(1) // TODO: 从用户信息中获取真实ID
const replyToComment = ref(null) // 当前要回复的评论

// 计算属性：评论输入框placeholder
const commentPlaceholder = computed(() => {
    if (replyToComment.value) {
        return `回复 ${replyToComment.value.author?.nickName || '用户'}`
    }
    return '说点什么...'
})

// 计算属性：我的评论
const myComments = computed(() => {
    return commentList.value.filter(comment => comment.userId === currentUserId.value)
})

// 计算属性：其他人的评论
const othersComments = computed(() => {
    return commentList.value.filter(comment => comment.userId !== currentUserId.value)
})

// 获取用户详细信息
const loadUserDetail = async () => {
    const userId = props.article.author?.id || props.article.squareUserId
    if (!userId) return
    
    // 如果已经加载过，直接返回
    if (userDetail.value && userDetail.value.id === userId) return
    
    try {
        userDetailLoading.value = true
        const response = await getSquareUserInfoById(userId)
        
        console.log('📋 [用户详细信息]', response)
        
        // 兼容返回格式
        let data = response
        if (response.code === 200 || response.code === 0) {
            data = response.data
        }
        
        if (data) {
            userDetail.value = data
            console.log('✅ 用户信息加载成功')
        }
    } catch (error) {
        console.error('❌ 获取用户信息失败:', error)
        // 不显示错误提示，使用默认数据
    } finally {
        userDetailLoading.value = false
    }
}

// Popover 显示/隐藏事件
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
        console.log('📤 [关注操作]', {
            userId: userId,
            action: isFollowed ? '取消关注' : '关注'
        })
        
        let response
        if (isFollowed) {
            response = await unfollowUser(userId)
        } else {
            response = await followUser(userId)
        }
        
        console.log('📥 [关注响应]', response)
        
        // 兼容返回格式
        if (response.code === 200 || response.code === 0 || response.success) {
            // 更新关注状态
            const newFollowStatus = isFollowed ? 'N' : 'Y'
            
            // 更新 userDetail
            if (userDetail.value) {
                userDetail.value.isFollow = newFollowStatus
            }
            
            // 更新 article.author
            if (props.article.author) {
                props.article.author.isFollow = newFollowStatus
            }
            
            ElMessage.success(isFollowed ? '已取消关注' : '关注成功')
            console.log('✅ 关注操作成功:', newFollowStatus)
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
        
        console.log('📧 [发消息]', { currentUserId, targetUserId })
        
        // 创建或获取会话
        const response = await chatAPI.getOrCreateConversation(currentUserId.toString(), targetUserId.toString())
        
        console.log('📧 [创建会话响应]', response)
        
        const conversationId = response.data?.conversationId || response.conversationId || response.data?.id
        
        if (conversationId) {
            // 打开聊天窗口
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
        // 如果是字符串
        if (typeof props.article.images === 'string') {
            const trimmed = props.article.images.trim()
            
            // 空字符串
            if (!trimmed) return []
            
            // JSON数组格式: ["url1", "url2"]
            if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
                return JSON.parse(trimmed)
            }
            
            // 逗号分隔格式: url1,url2,url3
            return trimmed.split(',').filter(Boolean)
        }
        
        // 如果是数组，直接返回
        if (Array.isArray(props.article.images)) {
            return props.article.images
        }
    } catch (error) {
        console.error('❌ 解析图片列表失败:', error, props.article.images)
    }
    
    return []
})

// 作者信息
const author = computed(() => props.article.author || {})

// 是否是转发
const isForward = computed(() => {
    return props.article.originalArticleId && props.article.originalArticleId > 0
})

// 原文章信息
const originalArticle = computed(() => props.article.originalArticle || null)

// 原文章作者信息 (从原文章的嵌套数据中获取)
const originalAuthor = computed(() => {
    // 如果原文章有 author 信息，使用它
    if (originalArticle.value && originalArticle.value.author) {
        return originalArticle.value.author
    }
    // 否则返回空对象
    return {}
})

// 用户动态图片列表（用于 popover 显示）
const userDetailArticles = computed(() => {
    if (!userDetail.value) return []
    
    // 如果 userDetail 有 article 字段且是字符串（可能是 JSON）
    if (userDetail.value.article) {
        try {
            if (typeof userDetail.value.article === 'string') {
                const parsed = JSON.parse(userDetail.value.article)
                if (Array.isArray(parsed)) {
                    return parsed.map(item => item.images || '').filter(Boolean)
                }
            }
        } catch (e) {
            // 解析失败，返回空数组
        }
    }
    
    return []
})

// 原文章图片列表
const originalImgList = computed(() => {
    if (!originalArticle.value || !originalArticle.value.images) return []
    
    try {
        const images = originalArticle.value.images
        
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
        console.error('❌ 解析原文图片列表失败:', error)
    }
    
    return []
})

// 格式化时间
const formatTime = (timeString) => {
    if (!timeString) return ''
    const date = new Date(timeString)
    const now = new Date()
    const diff = now - date
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) return '今天'
    if (days === 1) return '昨天'
    if (days < 7) return `${days}天前`
    
    return date.toLocaleDateString('zh-CN', {
        month: '2-digit',
        day: '2-digit'
    })
}

// 格式化评论时间
const formatCommentTime = (timeString) => {
    if (!timeString) return ''
    const date = new Date(timeString)
    return date.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    })
}

// 切换评论显示
const toggleComments = async () => {
    showComments.value = !showComments.value
    
    // 如果打开评论区，加载评论
    if (showComments.value && commentList.value.length === 0) {
        await loadComments()
    }
}

// 加载评论列表
const loadComments = async () => {
    try {
        commentLoading.value = true
        const response = await getArticleComments(props.article.id)
        
        console.log('📋 [评论列表]', response)
        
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

// 发表评论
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

// 回复评论  
const handleReplyComment = (comment) => {
    replyToComment.value = comment
    // 聚焦到输入框
    newCommentContent.value = ''
}

// 点赞评论
const handleLikeComment = async (comment) => {
    try {
        await likeComment(comment.id)
        ElMessage.success('操作成功')
        await loadComments()
    } catch (error) {
        ElMessage.error('操作失败')
    }
}

// 删除评论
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

// 举报评论
const handleReportComment = (comment) => {
    ElMessage.info('举报功能开发中...')
}

// 操作按钮点击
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
        
        // 转发评论
        .forward-comment {
            font-size: 16px;
            color: #333;
            line-height: 1.6;
            margin-bottom: 12px;
            word-break: break-word;
        }

        // 原文内容卡片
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

// 评论区域样式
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
                        
                        i {
                            margin-right: 4px;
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