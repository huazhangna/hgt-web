<template>
    <div class="dynamic-box">
        <div class="set-msg-box">
            <textarea 
                v-model="publishContent"
                placeholder="分享招聘与职场的动态、经验..." 
                class="set-mag"
                :disabled="loading">
            </textarea>
            
            <!-- 已添加的话题 -->
            <div v-if="publishTopic" class="topic-tag">
                <span class="tag">#{{ publishTopic }}</span>
                <span class="remove" @click="publishTopic = ''">×</span>
            </div>
            
            <div class="control">
                <div class="left">
                    <div class="item" @click="handleAddTopic" title="添加话题标签">
                        <img src="@/assets/images/加话题 icon@2x.png" class="icon">
                        话题
                    </div>
                    <div class="item" @click="openUploadPic = !openUploadPic" title="添加图片">
                        <img src="@/assets/images/加图片 icon@2x.png" class="icon">
                        图片
                        <span v-if="imgList.length > 0" class="count">({{ imgList.length }})</span>
                    </div>
                    <div class="item" title="添加视频（暂未开放）" style="opacity: 0.5; cursor: not-allowed;">
                        <img src="@/assets/images/加视频 icon@2x.png" class="icon">
                        视频
                    </div>
                    <div class="item" title="添加表情（暂未开放）" style="opacity: 0.5; cursor: not-allowed;">
                        <img src="@/assets/images/加表情 icon@2x.png" class="icon">
                        表情
                    </div>
                </div>
                <div class="right">
                    <div 
                        class="btn" 
                        @click="handlePublish"
                        :class="{ disabled: loading || !publishContent.trim() }"
                        :disabled="loading || !publishContent.trim()">
                        {{ loading ? '发布中...' : '发布' }}
                    </div>
                </div>
            </div>
            <UploadPicView v-show="openUploadPic" v-model="imgList"></UploadPicView>
        </div>
        <div class="dynamic-list-box">
            <!-- 加载状态 -->
            <div v-if="loading && articleList.length === 0" class="loading-box">
                <span>加载中...</span>
            </div>
            
            <!-- 作品列表 -->
            <template v-else>
                <template v-for="(article, index) in articleList" :key="article.id">
                    <DynamicItem 
                        :article="article"
                        @like="handleLike(article)"
                        @favorite="handleFavorite(article)"
                        @comment="handleComment(article)"
                        @forward="handleForward(article)"
                    />
                    
                    <!-- 每3篇文章后插入人才推荐 -->
                    <TalentRecommend v-if="(index + 1) % 3 === 0" />
                </template>
            </template>
            
            <!-- 加载更多按钮 -->
            <div v-if="articleList.length > 0 && articleList.length < pagination.total" class="load-more-box">
                <div class="load-more-btn" @click="loadMore" :disabled="loading">
                    {{ loading ? '加载中...' : '加载更多' }}
                </div>
            </div>
            
            <!-- 没有更多 -->
            <div v-if="articleList.length > 0 && articleList.length >= pagination.total" class="no-more">
                已加载全部作品
            </div>
            
            <!-- 空状态 -->
            <div v-if="!loading && articleList.length === 0" class="empty-box">
                <span>暂无作品</span>
            </div>
        </div>
        
        <!-- 评论弹窗 -->
        <el-dialog
            v-model="commentDialogVisible"
            title="评论"
            width="600px"
            :close-on-click-modal="false">
            <div class="comment-dialog">
                <!-- 评论输入区 -->
                <div class="comment-input-box">
                    <el-input
                        v-model="newCommentContent"
                        type="textarea"
                        :rows="3"
                        placeholder="说说你的想法..."
                        :maxlength="500"
                        show-word-limit
                        :disabled="commentLoading"
                    />
                    <div class="comment-actions">
                        <el-button 
                            type="primary" 
                            @click="handlePostComment"
                            :loading="commentLoading"
                            :disabled="!newCommentContent.trim()">
                            发表
                        </el-button>
                    </div>
                </div>
                
                <!-- 评论列表 -->
                <div class="comment-list">
                    <div v-if="commentLoading && commentList.length === 0" class="comment-loading">
                        加载中...
                    </div>
                    <div v-else-if="commentList.length === 0" class="comment-empty">
                        暂无评论，快来抢沙发吧~
                    </div>
                    <div v-else class="comment-items">
                        <div 
                            v-for="comment in commentList" 
                            :key="comment.id" 
                            class="comment-item">
                            <div class="comment-header">
                                <img 
                                    :src="comment.author?.avatar || '@/assets/images/头像5@2x.png'" 
                                    class="comment-avatar"
                                    :alt="comment.author?.nickName">
                                <div class="comment-author-info">
                                    <span class="comment-author-name">{{ comment.author?.nickName || '用户' }}</span>
                                    <span class="comment-time">{{ formatCommentTime(comment.createTime) }}</span>
                                </div>
                                <div class="comment-actions-right">
                                    <el-button
                                        text
                                        type="danger"
                                        size="small"
                                        @click="handleDeleteComment(comment)">
                                        删除
                                    </el-button>
                                </div>
                            </div>
                            <div class="comment-content">{{ comment.content }}</div>
                            <div class="comment-footer">
                                <span 
                                    class="comment-like"
                                    :class="{ active: comment.isLike === 'Y' }"
                                    @click="handleLikeComment(comment)">
                                    ❤️ {{ comment.likeNum || 0 }}
                                </span>
                                <span class="comment-reply">回复</span>
                            </div>
                            
                            <!-- 子评论（回复） -->
                            <div v-if="comment.children && comment.children.length > 0" class="comment-children">
                                <div 
                                    v-for="(child, childIndex) in comment.children" 
                                    :key="child.id || childIndex"
                                    class="comment-child-item">
                                    <div class="comment-header">
                                        <img 
                                            :src="(typeof child === 'object' ? child.author?.avatar : null) || '@/assets/images/头像5@2x.png'" 
                                            class="comment-avatar"
                                            :alt="typeof child === 'object' ? child.author?.nickName : ''">
                                        <div class="comment-author-info">
                                            <span class="comment-author-name">
                                                {{ typeof child === 'object' ? (child.author?.nickName || '用户') : '用户' }}
                                            </span>
                                            <span class="comment-time">
                                                {{ typeof child === 'object' ? formatCommentTime(child.createTime) : '' }}
                                            </span>
                                        </div>
                                    </div>
                                    <div class="comment-content">
                                        {{ typeof child === 'object' ? child.content : child }}
                                    </div>
                                    <div v-if="typeof child === 'object'" class="comment-footer">
                                        <span 
                                            class="comment-like"
                                            :class="{ active: child.isLike === 'Y' }"
                                            @click="handleLikeComment(child)">
                                            ❤️ {{ child.likeNum || 0 }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getArticleList, publishArticle, forwardArticle, likeArticle, favoriteArticle, postComment, getArticleComments, likeComment, deleteComment } from '@/apis/square';
import { ElMessage, ElMessageBox } from 'element-plus';
import UploadPicView from './components/UploadPicView.vue';
import DynamicItem from './components/DynamicItem.vue';
import TalentRecommend from './components/TalentRecommend.vue';

const openUploadPic = ref(false)
const imgList = ref([])

// 发布内容
const publishContent = ref('')
const publishTopic = ref('')
const publishTitle = ref('')

// 作品列表数据
const articleList = ref([])
const loading = ref(false)
const pagination = ref({
    page: 1,
    size: 10,
    total: 0,
    count: 0
})

// 评论相关
const commentDialogVisible = ref(false)
const currentArticle = ref(null)
const commentList = ref([])
const commentLoading = ref(false)
const newCommentContent = ref('')

// 获取作品列表
const getArticles = async (page = 1, size = 10) => {
    try {
        loading.value = true
        const response = await getArticleList(page, size)
        
        console.log('📋 [作品列表-原始响应]', response)
        
        // 兼容两种返回格式
        // 格式1: { code: 200, data: { items, total, page, count } }
        // 格式2: { items, total, page, count } 直接返回
        let data = response
        if (response.code === 200 && response.data) {
            data = response.data
        }
        
        if (data && (data.items || Array.isArray(data))) {
            articleList.value = data.items || data || []
            pagination.value = {
                page: data.page || page,
                size: size,
                total: data.total || 0,
                count: data.count || 0
            }
            
            console.log('✅ 作品列表加载成功:', {
                总数: pagination.value.total,
                当前页: pagination.value.page,
                本页数量: articleList.value.length,
                文章列表: articleList.value
            })
        } else {
            console.warn('⚠️ 数据格式异常:', response)
            ElMessage.warning('数据格式异常')
        }
    } catch (error) {
        console.error('❌ 获取作品列表失败:', error)
        ElMessage.error('获取作品列表失败: ' + (error.message || '未知错误'))
    } finally {
        loading.value = false
    }
}

// 加载更多
const loadMore = async () => {
    if (loading.value) return
    
    const nextPage = pagination.value.page + 1
    const maxPage = Math.ceil(pagination.value.total / pagination.value.size)
    
    if (nextPage > maxPage) {
        ElMessage.info('没有更多作品了')
        return
    }
    
    try {
        loading.value = true
        const response = await getArticleList(nextPage, pagination.value.size)
        
        // 兼容两种返回格式
        let data = response
        if (response.code === 200 && response.data) {
            data = response.data
        }
        
        if (data && data.items) {
            // 追加到现有列表
            articleList.value = [...articleList.value, ...(data.items || [])]
            pagination.value.page = data.page || nextPage
            
            console.log('✅ 加载更多成功，当前页:', pagination.value.page)
        }
    } catch (error) {
        console.error('❌ 加载更多失败:', error)
        ElMessage.error('加载更多失败')
    } finally {
        loading.value = false
    }
}

// 点赞操作
const handleLike = async (article) => {
    try {
        const wasLiked = article.isLike === 'Y'
        
        console.log('📤 [点赞操作]', {
            articleId: article.id,
            action: wasLiked ? '取消点赞' : '点赞'
        })
        
        const response = await likeArticle(article.id)
        
        console.log('📥 [点赞响应]', response)
        
        // 兼容返回格式
        let data = response
        if (response.code === 200 || response.code === 0) {
            data = response.data
        }
        
        // 切换点赞状态
        if (wasLiked) {
            // 取消点赞
            article.isLike = 'N'
            article.likeNum = Math.max(0, (article.likeNum || 0) - 1)
            ElMessage.success('已取消点赞')
        } else {
            // 点赞
            article.isLike = 'Y'
            article.likeNum = (article.likeNum || 0) + 1
            ElMessage.success('点赞成功')
        }
        
        console.log('✅ 点赞操作成功:', {
            isLike: article.isLike,
            likeNum: article.likeNum
        })
    } catch (error) {
        console.error('❌ 点赞操作失败:', error)
        ElMessage.error('操作失败: ' + (error.message || '未知错误'))
    }
}

// 收藏操作
const handleFavorite = async (article) => {
    try {
        const wasFavorited = article.isFavorite === 'Y'
        
        console.log('📤 [收藏操作]', {
            articleId: article.id,
            action: wasFavorited ? '取消收藏' : '收藏'
        })
        
        const response = await favoriteArticle(article.id)
        
        console.log('📥 [收藏响应]', response)
        
        // 兼容返回格式
        let data = response
        if (response.code === 200 || response.code === 0) {
            data = response.data
        }
        
        // 切换收藏状态
        if (wasFavorited) {
            // 取消收藏
            article.isFavorite = 'N'
            article.favoriteNum = Math.max(0, (article.favoriteNum || 0) - 1)
            ElMessage.success('已取消收藏')
        } else {
            // 收藏
            article.isFavorite = 'Y'
            article.favoriteNum = (article.favoriteNum || 0) + 1
            ElMessage.success('收藏成功')
        }
        
        console.log('✅ 收藏操作成功:', {
            isFavorite: article.isFavorite,
            favoriteNum: article.favoriteNum
        })
    } catch (error) {
        console.error('❌ 收藏操作失败:', error)
        ElMessage.error('操作失败: ' + (error.message || '未知错误'))
    }
}

// 评论操作 - 打开评论弹窗
const handleComment = async (article) => {
    currentArticle.value = article
    commentDialogVisible.value = true
    newCommentContent.value = ''
    await loadComments(article.id)
}

// 加载评论列表
const loadComments = async (articleId) => {
    try {
        commentLoading.value = true
        const response = await getArticleComments(articleId)
        
        console.log('📋 [评论列表]', response)
        
        // 兼容返回格式
        let data = response
        if (response.code === 200 || response.code === 0) {
            data = response.data
        }
        
        if (Array.isArray(data)) {
            commentList.value = data
            console.log('✅ 评论列表加载成功，共', data.length, '条')
        } else if (data && Array.isArray(data.items)) {
            commentList.value = data.items
        } else {
            commentList.value = []
        }
    } catch (error) {
        console.error('❌ 加载评论失败:', error)
        ElMessage.error('加载评论失败')
        commentList.value = []
    } finally {
        commentLoading.value = false
    }
}

// 发表评论（在弹窗中）
const handlePostComment = async () => {
    if (!currentArticle.value) return
    
    const content = newCommentContent.value.trim()
    if (!content) {
        ElMessage.warning('请输入评论内容')
        return
    }
    
    if (content.length > 500) {
        ElMessage.warning('评论内容不能超过500字')
        return
    }
    
    try {
        commentLoading.value = true
        
        console.log('📤 [发表评论]', {
            articleId: currentArticle.value.id,
            content: content
        })
        
        const response = await postComment({
            articleId: currentArticle.value.id,
            content: content,
            parentId: null
        })
        
        console.log('📥 [评论响应]', response)
        
        // 兼容返回格式
        if (response.code === 200 || response.code === 0 || response.success) {
            ElMessage.success('评论发表成功！')
            
            // 更新评论数
            currentArticle.value.commentNum = (currentArticle.value.commentNum || 0) + 1
            
            // 清空输入框
            newCommentContent.value = ''
            
            // 重新加载评论列表
            await loadComments(currentArticle.value.id)
            
            console.log('✅ 评论发表成功')
        } else {
            ElMessage.error(response.message || '评论发表失败')
        }
    } catch (error) {
        console.error('❌ 评论发表失败:', error)
        ElMessage.error('评论失败: ' + (error.message || '未知错误'))
    } finally {
        commentLoading.value = false
    }
}

// 点赞评论
const handleLikeComment = async (comment) => {
    try {
        const wasLiked = comment.isLike === 'Y'
        
        console.log('📤 [点赞评论]', {
            commentId: comment.id,
            action: wasLiked ? '取消点赞' : '点赞'
        })
        
        const response = await likeComment(comment.id)
        
        console.log('📥 [点赞评论响应]', response)
        
        // 兼容返回格式
        if (response.code === 200 || response.code === 0 || response.success) {
            // 切换点赞状态
            if (wasLiked) {
                comment.isLike = 'N'
                comment.likeNum = Math.max(0, (comment.likeNum || 0) - 1)
            } else {
                comment.isLike = 'Y'
                comment.likeNum = (comment.likeNum || 0) + 1
            }
            
            console.log('✅ 点赞评论成功')
        } else {
            ElMessage.error(response.message || '操作失败')
        }
    } catch (error) {
        console.error('❌ 点赞评论失败:', error)
        ElMessage.error('操作失败: ' + (error.message || '未知错误'))
    }
}

// 删除评论
const handleDeleteComment = async (comment) => {
    try {
        await ElMessageBox.confirm('确定要删除这条评论吗？', '删除评论', {
            confirmButtonText: '删除',
            cancelButtonText: '取消',
            type: 'warning'
        })
        
        console.log('📤 [删除评论]', comment.id)
        
        const response = await deleteComment(comment.id)
        
        console.log('📥 [删除评论响应]', response)
        
        // 兼容返回格式
        if (response.code === 200 || response.code === 0 || response.success) {
            ElMessage.success('评论已删除')
            
            // 更新评论数
            if (currentArticle.value) {
                currentArticle.value.commentNum = Math.max(0, (currentArticle.value.commentNum || 0) - 1)
            }
            
            // 重新加载评论列表
            if (currentArticle.value) {
                await loadComments(currentArticle.value.id)
            }
            
            console.log('✅ 评论删除成功')
        } else {
            ElMessage.error(response.message || '删除失败')
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.error('❌ 删除评论失败:', error)
            ElMessage.error('删除失败: ' + (error.message || '未知错误'))
        }
    }
}

// 格式化评论时间
const formatCommentTime = (timeString) => {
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
        month: '2-digit',
        day: '2-digit'
    })
}

// 转发操作
const handleForward = async (article) => {
    try {
        const { value: forwardComment } = await ElMessageBox.prompt('说说你的想法...', '转发动态', {
            confirmButtonText: '转发',
            cancelButtonText: '取消',
            inputType: 'textarea',
            inputPlaceholder: '分享你对这条动态的看法（可选）'
        })
        
        loading.value = true
        
        console.log('📤 [转发作品]', {
            articleId: article.id,
            forwardComment: forwardComment || ''
        })
        
        const response = await forwardArticle(article.id, forwardComment || '')
        
        // 兼容返回格式
        let data = response
        if (response.code === 200 && response.data) {
            data = response.data
        }
        
        if (response.code === 200 || response.success || data) {
            ElMessage.success('转发成功！')
            
            // 更新原文章的转发数
            article.forwardNum = (article.forwardNum || 0) + 1
            
            // 刷新列表
            await getArticles(1, pagination.value.size)
            
            console.log('✅ 转发成功')
        } else {
            ElMessage.error(response.message || '转发失败')
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.error('❌ 转发失败:', error)
            ElMessage.error('转发失败: ' + (error.message || '未知错误'))
        }
    } finally {
        loading.value = false
    }
}

// 发布作品
const handlePublish = async () => {
    // 验证内容
    if (!publishContent.value.trim()) {
        ElMessage.warning('请输入动态内容')
        return
    }
    
    try {
        loading.value = true
        
        // 处理图片列表（使用上传后的URL，转换为逗号分隔的字符串）
        const imagesStr = imgList.value.length > 0 
            ? imgList.value.map(img => img.url || img.path).join(',') 
            : ''
        
        const articleData = {
            topic: publishTopic.value,
            title: publishTitle.value,
            content: publishContent.value,
            images: imagesStr,
            videos: '',
            originalArticleId: '',
            forwardComment: ''
        }
        
        console.log('📤 [发布作品]', articleData)
        
        const response = await publishArticle(articleData)
        
        if (response.code === 200) {
            ElMessage.success('发布成功！')
            
            // 清空输入
            publishContent.value = ''
            publishTopic.value = ''
            publishTitle.value = ''
            imgList.value = []
            openUploadPic.value = false
            
            // 刷新列表
            await getArticles(1, pagination.value.size)
            
            console.log('✅ 作品发布成功')
        } else {
            ElMessage.error(response.message || '发布失败')
        }
    } catch (error) {
        console.error('❌ 发布作品失败:', error)
        ElMessage.error('发布失败: ' + (error.message || '未知错误'))
    } finally {
        loading.value = false
    }
}

// 添加话题
const handleAddTopic = async () => {
    try {
        const { value } = await ElMessageBox.prompt('请输入话题标签', '添加话题', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputPlaceholder: '例如：求职经验'
        })
        
        if (value) {
            publishTopic.value = value
            ElMessage.success('话题已添加')
        }
    } catch (error) {
        // 用户取消
    }
}

// 组件挂载时获取数据
onMounted(() => {
    getArticles()
})
</script>

<style lang="scss" scoped>
.dynamic-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #ffffff;
    border-radius: 20px;
    padding: 32px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    .set-msg-box {
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 32px;
        gap: 18px;
        min-height: 181px;
        background: #f2f2f2;
        border-radius: 20px;

        .set-mag {
            font-size: 20px;
            width: 100%;
            min-height: 68px;
            font-family: 'PingFang SC', 'PingFang SC-400';
            background-color: transparent;
            border: none;
            outline: none;
            resize: none;

            &::-webkit-scrollbar {
                width: 6px;
            }

            &::-webkit-scrollbar-track {
                background: #f1f1f1;
                border-radius: 3px;
            }

            &::-webkit-scrollbar-thumb {
                background: #c4c4c4;
                border-radius: 3px;

                &:hover {
                    background: #a8a8a8;
                }
            }
            
            &:disabled {
                opacity: 0.6;
                cursor: not-allowed;
            }
        }
        
        .topic-tag {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            background: rgba(181, 133, 66, 0.1);
            border-radius: 8px;
            width: fit-content;
            
            .tag {
                color: #b58542;
                font-size: 16px;
                font-weight: 500;
            }
            
            .remove {
                cursor: pointer;
                color: #999;
                font-size: 20px;
                line-height: 1;
                transition: color 0.3s;
                
                &:hover {
                    color: #f44336;
                }
            }
        }

        .control {
            display: flex;
            justify-content: space-between;
            flex: 1;
            flex-shrink: 0;
            align-items: center;

            .left {
                display: flex;
                gap: 24px;
                font-size: 18px;

                .item {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    cursor: pointer;
                    transition: all 0.3s;
                    user-select: none;

                    img.icon {
                        width: 24px;
                        height: 24px;
                    }
                    
                    .count {
                        font-size: 14px;
                        color: #b58542;
                    }
                    
                    &:hover {
                        color: #b58542;
                    }
                }
            }

            .right {
                .btn {
                    font-size: 18px;
                    padding: 10px 48px;
                    border-radius: 8px;
                    color: #fff;
                    background-image: var(--background-golden);
                    cursor: pointer;
                    transition: all 0.3s;
                    user-select: none;
                    
                    &:hover:not(.disabled) {
                        opacity: 0.9;
                        transform: translateY(-1px);
                        box-shadow: 0 2px 8px rgba(181, 133, 66, 0.3);
                    }
                    
                    &:active:not(.disabled) {
                        transform: translateY(0);
                    }
                    
                    &.disabled {
                        opacity: 0.6;
                        cursor: not-allowed;
                    }
                }
            }
        }
    }

    .dynamic-list-box {
        display: flex;
        flex-direction: column;
        flex: 1;
        overflow: auto;
        gap: 24px;
        margin-top: 24px;

        &::-webkit-scrollbar {
            display: none;
        }
        
        .loading-box,
        .empty-box {
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 60px 0;
            color: #999;
            font-size: 16px;
        }
        
        .load-more-box {
            display: flex;
            justify-content: center;
            padding: 20px 0;
            
            .load-more-btn {
                padding: 10px 40px;
                background: #fff;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                cursor: pointer;
                font-size: 16px;
                transition: all 0.3s;
                
                &:hover {
                    background: #f5f5f5;
                    border-color: #b58542;
                }
                
                &:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }
            }
        }
        
        .no-more {
            display: flex;
            justify-content: center;
            padding: 20px 0;
            color: #999;
            font-size: 14px;
        }
    }
}

// 评论弹窗样式
:deep(.el-dialog) {
    .comment-dialog {
        max-height: 70vh;
        display: flex;
        flex-direction: column;
        
        .comment-input-box {
            margin-bottom: 24px;
            padding-bottom: 16px;
            border-bottom: 1px solid #e8e8e8;
            
            .comment-actions {
                margin-top: 12px;
                display: flex;
                justify-content: flex-end;
            }
        }
        
        .comment-list {
            flex: 1;
            overflow-y: auto;
            max-height: 50vh;
            
            .comment-loading,
            .comment-empty {
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 40px 0;
                color: #999;
                font-size: 14px;
            }
            
            .comment-items {
                display: flex;
                flex-direction: column;
                gap: 16px;
                
                .comment-item {
                    padding: 16px;
                    background: #fafafa;
                    border-radius: 12px;
                    
                    .comment-header {
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        margin-bottom: 12px;
                        
                        .comment-avatar {
                            width: 40px;
                            height: 40px;
                            border-radius: 50%;
                            object-fit: cover;
                        }
                        
                        .comment-author-info {
                            flex: 1;
                            display: flex;
                            flex-direction: column;
                            gap: 4px;
                            
                            .comment-author-name {
                                font-size: 16px;
                                font-weight: 600;
                                color: #333;
                            }
                            
                            .comment-time {
                                font-size: 12px;
                                color: #999;
                            }
                        }
                        
                        .comment-actions-right {
                            display: flex;
                            gap: 8px;
                        }
                    }
                    
                    .comment-content {
                        font-size: 16px;
                        line-height: 1.6;
                        color: #333;
                        margin-bottom: 12px;
                        word-break: break-word;
                    }
                    
                    .comment-footer {
                        display: flex;
                        align-items: center;
                        gap: 16px;
                        
                        .comment-like {
                            display: flex;
                            align-items: center;
                            gap: 4px;
                            font-size: 14px;
                            color: #666;
                            cursor: pointer;
                            transition: color 0.3s;
                            
                            &:hover {
                                color: #b58542;
                            }
                            
                            &.active {
                                color: #b58542;
                                font-weight: 600;
                            }
                        }
                        
                        .comment-reply {
                            font-size: 14px;
                            color: #666;
                            cursor: pointer;
                            
                            &:hover {
                                color: #b58542;
                            }
                        }
                    }
                    
                    .comment-children {
                        margin-top: 16px;
                        padding-left: 20px;
                        border-left: 2px solid #e8e8e8;
                        
                        .comment-child-item {
                            padding: 12px;
                            background: #fff;
                            border-radius: 8px;
                            margin-bottom: 8px;
                            
                            &:last-child {
                                margin-bottom: 0;
                            }
                            
                            .comment-header {
                                margin-bottom: 8px;
                                
                                .comment-avatar {
                                    width: 32px;
                                    height: 32px;
                                }
                                
                                .comment-author-info {
                                    .comment-author-name {
                                        font-size: 14px;
                                    }
                                    
                                    .comment-time {
                                        font-size: 12px;
                                    }
                                }
                            }
                            
                            .comment-content {
                                font-size: 14px;
                                margin-bottom: 8px;
                            }
                            
                            .comment-footer {
                                .comment-like {
                                    font-size: 12px;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
</style>