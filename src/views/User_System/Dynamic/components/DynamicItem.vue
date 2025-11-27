<template>
    <div class="msg-box">
        <div class="user-box">
            <div class="user">
                <img :src="authorAvatar" alt="" class="pic">
                <div class="name">
                    <h3>{{ authorName }}</h3>
                    <span>{{ authorLabel }}</span>
                </div>
            </div>
            <img src="@/assets/images/更多_icon@2x.png" class="more">
        </div>
        <div class="msg-content">
            <h3 v-if="data.title" class="msg-title">{{ data.title }}</h3>
            <div class="msg-text">{{ data.content }}</div>
            <div v-if="imageList.length > 0" class="imgBox">
                <ImgListView class="imgCtx" :width="180" :height="100" :img-list="imageList"></ImgListView>
            </div>
            <div class="operation-box">
                <div class="item" :class="{ active: isLiked }" @click="handleLike">
                    <img class="icon" src="@/assets/images/点赞 icon@2x.png">点赞 {{ likeCount || '' }}
                </div>
                <div class="item" :class="{ active: showComments }" @click="toggleComments">
                    <img class="icon" src="@/assets/images/评论 icon@2x.png">
                    {{ showComments ? '收起评论' : '评论' }} {{ commentCount || '' }}
                </div>
                <div class="item" @click="openForwardDialog">
                    <img class="icon" src="@/assets/images/转发 icon@2x.png">转发 {{ data.forwardNum || '' }}
                </div>
                <div class="item" :class="{ active: isFavorited }" @click="handleFavorite">
                    <img class="icon" src="@/assets/images/收藏 icon@2x.png">收藏 {{ favoriteCount || '' }}
                </div>
            </div>
        </div>

        <!-- 评论区域 -->
        <div v-if="showComments" class="comments-section">
            <div class="comments-header">{{ commentCount }}条评论</div>
            <div class="comments-list">
                <!-- 一级评论 -->
                <template v-for="comment in comments" :key="comment.id">
                    <div class="comment-item">
                        <img :src="comment.author?.avatar || defaultAvatar" class="comment-avatar">
                        <div class="comment-content">
                            <div class="comment-header">
                                <span class="comment-author">{{ comment.author?.nickName || '匿名用户' }}</span>
                                <span class="comment-time">{{ formatTime(comment.createTime) }}</span>
                            </div>
                            <div class="comment-text">{{ comment.content }}</div>
                        </div>
                        <div class="comment-actions">
                            <span @click="replyTo(comment)">回复</span>
                            <span :class="{ active: comment.isLike === 'Y' }" @click="likeCommentHandler(comment)">点赞</span>
                            <span>举报</span>
                        </div>
                    </div>
                    <!-- 子评论 -->
                    <div v-for="child in comment.children" :key="child.id" class="comment-item child-comment">
                        <img :src="child.author?.avatar || defaultAvatar" class="comment-avatar">
                        <div class="comment-content">
                            <div class="comment-header">
                                <span class="comment-author">{{ child.author?.nickName || '匿名用户' }}</span>
                                <span class="reply-to">
                                    <span class="reply-arrow">▸</span>
                                    <span>{{ comment.author?.nickName }}</span>
                                </span>
                                <span class="comment-time">{{ formatTime(child.createTime) }}</span>
                            </div>
                            <div class="comment-text">{{ child.content }}</div>
                        </div>
                        <div class="comment-actions">
                            <span @click="replyTo(child, comment)">回复</span>
                            <span :class="{ active: child.isLike === 'Y' }" @click="likeCommentHandler(child)">点赞</span>
                            <span>举报</span>
                        </div>
                    </div>
                </template>
            </div>

            <!-- 评论输入框 -->
            <div class="comment-input-box">
                <div class="input-wrapper">
                    <span v-if="replyTarget" class="reply-prefix">回复 {{ replyTarget.author?.nickName }}</span>
                    <input 
                        v-model="commentContent" 
                        :placeholder="replyTarget ? '' : '说点什么...'" 
                        @keyup.enter="submitComment"
                    />
                    <span v-if="replyTarget" class="cancel-reply" @click="replyTarget = null">×</span>
                </div>
            </div>
        </div>

        <!-- 转发弹窗 -->
        <el-dialog v-model="forwardDialogVisible" title="转发到我的动态" width="600px" :close-on-click-modal="false">
            <div class="forward-dialog">
                <div class="forward-input">
                    <el-input v-model="forwardComment" type="textarea" :rows="3" placeholder="说点什么..." />
                   
                </div>
                <div class="forward-original">
                    <div class="original-author">
                        <img :src="authorAvatar" class="author-avatar">
                        <span class="author-name">{{ authorName }}</span>
                        <span class="author-label">{{ authorLabel }}</span>
                    </div>
                    <div class="original-content">{{ data.content }}</div>
                    <div v-if="imageList.length > 0" class="original-images">
                        <img v-for="(img, idx) in imageList.slice(0, 4)" :key="idx" :src="img" class="original-img">
                    </div>
                </div>
            </div>
            <template #footer>
                <el-button class="forward-btn" type="primary" @click="submitForward">转发</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import defaultAvatar from '@/assets/images/头像5@2x.png'
import ImgListView from '@/components/ImgListView.vue'
import { likeArticle, favoriteArticle, getArticleComments, postComment, forwardArticle, likeComment } from '@/apis/square'

const props = defineProps({
    data: {
        type: Object,
        default: () => ({})
    }
});

const emit = defineEmits(['refresh']);

const userStore = useUserStore();

// 状态
const isLiked = ref(props.data.isLike === '1');
const isFavorited = ref(props.data.isFavorite === '1');
const likeCount = ref(props.data.likeNum || 0);
const favoriteCount = ref(props.data.favoriteNum || 0);
const commentCount = ref(props.data.commentNum || 0);
const showComments = ref(false);
const comments = ref([]);
const commentContent = ref('');
const replyTarget = ref(null);
const forwardDialogVisible = ref(false);
const forwardComment = ref('');

// 用户信息
const authorAvatar = computed(() => userStore.userInfo?.avatar || defaultAvatar);
const authorName = computed(() => userStore.userInfo?.nickName || userStore.userInfo?.name || '我');
const authorLabel = computed(() => {
    const user = userStore.userInfo;
    if (!user) return '';
    const parts = [user.position, user.workYears].filter(Boolean);
    return parts.join('·') || user.description || '';
});

const imageList = computed(() => {
    if (!props.data.images) return [];
    try {
        const parsed = JSON.parse(props.data.images);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return props.data.images.split(',').filter(Boolean);
    }
});

// 点赞
const handleLike = async () => {
    try {
        await likeArticle(props.data.id);
        isLiked.value = !isLiked.value;
        likeCount.value += isLiked.value ? 1 : -1;
    } catch (e) {
        console.error('点赞失败', e);
    }
};

// 收藏
const handleFavorite = async () => {
    try {
        await favoriteArticle(props.data.id);
        isFavorited.value = !isFavorited.value;
        favoriteCount.value += isFavorited.value ? 1 : -1;
    } catch (e) {
        console.error('收藏失败', e);
    }
};

// 评论相关
const toggleComments = async () => {
    showComments.value = !showComments.value;
    if (showComments.value && comments.value.length === 0) {
        await fetchComments();
    }
};

const fetchComments = async () => {
    try {
        const res = await getArticleComments(props.data.id);
        comments.value = res.data || res || [];
    } catch (e) {
        console.error('获取评论失败', e);
    }
};

const replyTo = (comment, parentComment = null) => {
    replyTarget.value = comment;
    replyTarget.value.parentId = parentComment?.id || comment.id;
};

const submitComment = async () => {
    if (!commentContent.value.trim()) return;
    try {
        await postComment({
            articleId: props.data.id,
            content: commentContent.value,
            parentId: replyTarget.value?.parentId || null
        });
        ElMessage.success('评论成功');
        commentContent.value = '';
        replyTarget.value = null;
        commentCount.value++;
        await fetchComments();
    } catch (e) {
        console.error('评论失败', e);
    }
};

const likeCommentHandler = async (comment) => {
    try {
        await likeComment(comment.id);
        ElMessage.success('操作成功');
    } catch (e) {
        console.error('点赞评论失败', e);
    }
};

// 转发相关
const openForwardDialog = () => {
    forwardDialogVisible.value = true;
    forwardComment.value = '';
};

const submitForward = async () => {
    try {
        await forwardArticle(props.data.id, forwardComment.value);
        ElMessage.success('转发成功');
        forwardDialogVisible.value = false;
        emit('refresh');
    } catch (e) {
        console.error('转发失败', e);
    }
};

const formatTime = (time) => {
    if (!time) return '';
    const date = new Date(time);
    return `${date.getMonth() + 1}-${date.getDate()}`;
};
</script>

<style lang="scss" scoped>
.msg-box {
    width: 100%;
    padding: 24px 32px;
    background-color: #fff;
    display: flex;
    flex-direction: column;

    .user-box {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .user {
            display: flex;
            gap: 12px;
            align-items: center;

            img.pic {
                border-radius: 50%;
                height: 40px;
                width: 40px;
                object-fit: cover;
            }

            .name {
                display: flex;
                flex-direction: column;
                gap: 4px;

                h3 {
                    font-size: 15px;
                    font-weight: 500;
                    color: #333;
                    margin: 0;
                }

                span {
                    font-size: 12px;
                    color: #999;
                }
            }
        }

        img.more {
            width: 20px;
            height: 20px;
            cursor: pointer;
            opacity: 0.5;
        }
    }

    .msg-content {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-top: 16px;

        h3.msg-title {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin: 0;
        }

        .msg-text {
            font-size: 14px;
            color: #333;
            line-height: 1.6;
        }
    }

    .operation-box {
        margin-top: 16px;
        display: flex;
        gap: 32px;
        font-size: 13px;
        color: #999;

        .item {
            display: flex;
            align-items: center;
            gap: 4px;
            cursor: pointer;

            &:hover {
                color: #666;
            }

            &.active {
                color: #d4a574;
            }

            img.icon {
                width: 18px;
                height: 18px;
                opacity: 0.6;
            }
        }
    }
}

// 评论区域样式
.comments-section {
    margin-top: 20px;
    border-top: 1px solid #f0f0f0;
    padding-top: 20px;

    .comments-header {
        font-size: 14px;
        color: #333;
        font-weight: 500;
        margin-bottom: 16px;
    }

    .comments-list {
        .comment-item {
            display: flex;
            gap: 12px;
            padding: 12px 0;
            border-bottom: 1px solid #f5f5f5;

            &:last-child {
                border-bottom: none;
            }

            &.child-comment {
                padding-left: 44px;
                background-color: #fafafa;
            }

            .comment-avatar {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                object-fit: cover;
                flex-shrink: 0;
            }

            .comment-content {
                flex: 1;

                .comment-header {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 6px;

                    .comment-author {
                        font-size: 13px;
                        color: #333;
                        font-weight: 500;
                    }

                    .reply-to {
                        font-size: 13px;
                        color: #999;

                        .reply-arrow {
                            margin: 0 4px;
                        }
                    }

                    .comment-time {
                        font-size: 12px;
                        color: #999;
                    }
                }

                .comment-text {
                    font-size: 14px;
                    color: #333;
                    line-height: 1.5;
                }
            }

            .comment-actions {
                display: flex;
                gap: 16px;
                font-size: 12px;
                color: #999;
                align-items: flex-start;
                padding-top: 4px;

                span {
                    cursor: pointer;

                    &:hover {
                        color: #666;
                    }

                    &.active {
                        color: #d4a574;
                    }
                }
            }
        }
    }

    .comment-input-box {
        margin-top: 16px;
        border: 1px solid #e8e8e8;
        border-radius: 8px;
        padding: 12px;

        .input-wrapper {
            display: flex;
            align-items: center;

            .reply-prefix {
                color: #d4a574;
                font-size: 14px;
                margin-right: 8px;
                white-space: nowrap;
            }

            input {
                flex: 1;
                border: none;
                outline: none;
                font-size: 14px;
                color: #333;

                &::placeholder {
                    color: #999;
                }
            }

            .cancel-reply {
                color: #999;
                cursor: pointer;
                font-size: 18px;
                padding: 0 8px;

                &:hover {
                    color: #666;
                }
            }
        }

        .input-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 12px;

            .emoji-btn {
                font-size: 13px;
                color: #999;
                cursor: pointer;
            }

            .el-button {
                background-color: #d4a574;
                border-color: #d4a574;

                &:disabled {
                    background-color: #e8ddd0;
                    border-color: #e8ddd0;
                }
            }
        }
    }
}

// 转发弹窗样式
.forward-dialog {
    .forward-input {
        margin-bottom: 16px;

        :deep(.el-textarea__inner) {
            border: none;
            resize: none;
            padding: 0;
            font-size: 14px;
        }

        .input-tools {
            display: flex;
            gap: 12px;
            margin-top: 8px;
            font-size: 16px;
            color: #999;

            .tool-item {
                cursor: pointer;
            }
        }
    }

    .forward-original {
        background-color: #f9f9f9;
        border-radius: 8px;
        padding: 16px;

        .original-author {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 8px;

            .author-avatar {
                width: 24px;
                height: 24px;
                border-radius: 50%;
            }

            .author-name {
                font-size: 13px;
                color: #333;
                font-weight: 500;
            }

            .author-label {
                font-size: 12px;
                color: #999;
            }
        }

        .original-content {
            font-size: 14px;
            color: #333;
            line-height: 1.5;
            margin-bottom: 12px;
        }

        .original-images {
            display: flex;
            gap: 8px;

            .original-img {
                width: 100px;
                height: 100px;
                object-fit: cover;
                border-radius: 4px;
            }
        }
    }
}

:deep(.el-dialog__footer) {
    text-align: right;

    .forward-btn {
        background-color: #d4a574;
        border-color: #d4a574;
        padding: 10px 32px;
    }
}
</style>
