<template>
    <div class="dynamic-box">
        <!-- 发布动态区域 -->
        <div class="set-msg-box">
            <textarea 
                v-model="publishContent"
                placeholder="分享招聘与职场的动态、经验..." 
                class="set-mag"
                :disabled="loading"
            ></textarea>
            <div class="control">
                <div class="left">
                    <div class="item" @click="handleAddTopic">
                        <img src="@/assets/images/加话题 icon@2x.png" class="icon">
                        话题
                    </div>
                    <div class="item" @click="openUploadPic = !openUploadPic">
                        <img src="@/assets/images/加图片 icon@2x.png" class="icon">
                        图片
                    </div>
                    <div class="item" title="暂未开放" style="opacity: 0.5; cursor: not-allowed;">
                        <img src="@/assets/images/加视频 icon@2x.png" class="icon">
                        视频
                    </div>
                    <div class="item" title="暂未开放" style="opacity: 0.5; cursor: not-allowed;">
                        <img src="@/assets/images/加表情 icon@2x.png" class="icon">
                        表情
                    </div>
                </div>
                <div class="right">
                    <div 
                        class="btn"
                        :class="{ disabled: !canPublish }"
                        @click="handlePublish">
                        {{ loading ? '发布中...' : '发布' }}
                    </div>
                </div>
            </div>
            <UploadPicView v-show="openUploadPic" v-model="imgList"></UploadPicView>
        </div>
        
        <!-- 文章列表 -->
        <div class="dynamic-list-box">
            <!-- 加载状态 -->
            <div v-if="articlesLoading && articles.length === 0" class="loading-box">
                <span>加载中...</span>
            </div>
            
            <!-- 空状态 -->
            <div v-else-if="articles.length === 0" class="empty-box">
                <span>暂无动态，快来发布第一条吧~</span>
            </div>
            
            <!-- 文章列表 -->
            <template v-else>
                <DynamicItem 
                    v-for="article in articles"
                    :key="article.id"
                    :article="article"
                    @like="handleLike(article)"
                    @comment="handleComment(article)"
                    @forward="handleForward(article)"
                    @favorite="handleFavorite(article)"
                ></DynamicItem>
                
                <!-- 加载更多 -->
                <div v-if="hasMore" class="load-more-box">
                    <div 
                        class="load-more-btn"
                        :disabled="articlesLoading"
                        @click="loadMore">
                        {{ articlesLoading ? '加载中...' : '加载更多' }}
                    </div>
                </div>
                <div v-else class="no-more">
                    <span>没有更多了</span>
                </div>
            </template>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { getArticleList, publishArticle, likeArticle, favoriteArticle, forwardArticle } from '@/apis/square';
import { ElMessage, ElMessageBox } from 'element-plus';
import UploadPicView from './UploadPicView.vue';
import DynamicItem from './DynamicItem.vue';

// 发布相关
const publishContent = ref('');
const openUploadPic = ref(false);
const imgList = ref([]);
const publishTopic = ref('');
const loading = ref(false);

// 文章列表
const articles = ref([]);
const articlesLoading = ref(false);
const pagination = ref({
    page: 1,
    size: 10,
    total: 0
});

// 计算属性：是否可以发布
const canPublish = computed(() => {
    return publishContent.value.trim() || imgList.value.length > 0;
});

// 计算属性：是否还有更多
const hasMore = computed(() => {
    return articles.value.length < pagination.value.total;
});

onMounted(() => {
    getArticles();
});

// 获取文章列表
const getArticles = async (page = 1, size = 10) => {
    try {
        articlesLoading.value = true;
        const response = await getArticleList(page, size);
        
        console.log('📋 [企业端-文章列表-原始响应]', response);
        
        // 兼容返回格式
        let data = response;
        if (response.code === 200 && response.data) {
            data = response.data;
        }
        
        if (data && (data.items || Array.isArray(data))) {
            const newArticles = data.items || data || [];
            
            // 如果是第一页，替换；否则追加
            if (page === 1) {
                articles.value = newArticles;
            } else {
                articles.value = [...articles.value, ...newArticles];
            }
            
            // 更新分页信息
            pagination.value = {
                page: data.page || page,
                size: data.count || size,
                total: data.total || newArticles.length
            };
            
            console.log('✅ 文章列表加载成功，共', articles.value.length, '篇');
        } else {
            console.warn('⚠️ 数据格式异常:', response);
            articles.value = [];
        }
    } catch (error) {
        console.error('❌ 获取文章列表失败:', error);
        ElMessage.error('获取文章列表失败');
    } finally {
        articlesLoading.value = false;
    }
};

// 加载更多
const loadMore = () => {
    if (articlesLoading.value || !hasMore.value) return;
    getArticles(pagination.value.page + 1, pagination.value.size);
};

// 发布文章
const handlePublish = async () => {
    if (!canPublish.value || loading.value) return;
    
    try {
        loading.value = true;
        
        // 处理图片
        const imagesStr = imgList.value.length > 0 
            ? imgList.value.map(img => img.url || img.path).join(',') 
            : '';
        
        const articleData = {
            topic: publishTopic.value,
            title: '',
            content: publishContent.value,
            images: imagesStr,
            videos: '',
            originalArticleId: 0,
            forwardComment: ''
        };
        
        console.log('📤 [企业端-发布文章]', articleData);
        
        const response = await publishArticle(articleData);
        
        if (response.code === 200 || response.success) {
            ElMessage.success('发布成功！');
            
            // 清空输入
            publishContent.value = '';
            imgList.value = [];
            publishTopic.value = '';
            openUploadPic.value = false;
            
            // 刷新列表
            await getArticles(1, pagination.value.size);
            
            console.log('✅ 发布成功');
        } else {
            ElMessage.error(response.message || '发布失败');
        }
    } catch (error) {
        console.error('❌ 发布失败:', error);
        ElMessage.error('发布失败: ' + (error.message || '未知错误'));
    } finally {
        loading.value = false;
    }
};

// 添加话题
const handleAddTopic = async () => {
    try {
        const { value } = await ElMessageBox.prompt('请输入话题标签', '添加话题', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputPlaceholder: '例如：招聘技巧'
        });
        
        if (value) {
            publishTopic.value = value;
            // 将话题添加到内容中
            if (publishContent.value) {
                publishContent.value = `#${value}# ${publishContent.value}`;
            } else {
                publishContent.value = `#${value}# `;
            }
            ElMessage.success('话题已添加');
        }
    } catch (error) {
        // 用户取消
    }
};

// 点赞
const handleLike = async (article) => {
    try {
        console.log('👍 [企业端-点赞文章]', article.id);
        
        const response = await likeArticle(article.id);
        
        if (response.code === 200 || response.success) {
            // 切换点赞状态
            article.isLike = article.isLike === '1' ? '0' : '1';
            article.likeNum = article.isLike === '1' 
                ? (article.likeNum || 0) + 1 
                : Math.max(0, (article.likeNum || 0) - 1);
            
            console.log('✅ 点赞操作成功');
        } else {
            ElMessage.error(response.message || '操作失败');
        }
    } catch (error) {
        console.error('❌ 点赞失败:', error);
        ElMessage.error('点赞失败');
    }
};

// 评论（暂时只是提示，可以后续扩展）
const handleComment = (article) => {
    ElMessage.info('评论功能开发中...');
    console.log('💬 [企业端-评论文章]', article.id);
};

// 转发（暂时只是提示，可以后续扩展）
const handleForward = (article) => {
    ElMessage.info('转发功能开发中...');
    console.log('🔄 [企业端-转发文章]', article.id);
};

// 收藏
const handleFavorite = async (article) => {
    try {
        console.log('⭐ [企业端-收藏文章]', article.id);
        
        const response = await favoriteArticle(article.id);
        
        if (response.code === 200 || response.success) {
            // 切换收藏状态
            article.isFavorite = article.isFavorite === '1' ? '0' : '1';
            article.favoriteNum = article.isFavorite === '1' 
                ? (article.favoriteNum || 0) + 1 
                : Math.max(0, (article.favoriteNum || 0) - 1);
            
            ElMessage.success(article.isFavorite === '1' ? '收藏成功' : '取消收藏');
            console.log('✅ 收藏操作成功');
        } else {
            ElMessage.error(response.message || '操作失败');
        }
    } catch (error) {
        console.error('❌ 收藏失败:', error);
        ElMessage.error('收藏失败');
    }
};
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

                    img.icon {
                        width: 24px;
                        height: 24px;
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
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 80px 0;
            color: #999;
            font-size: 16px;
        }
        
        .load-more-box {
            display: flex;
            justify-content: center;
            padding: 20px 0;
            
            .load-more-btn {
                padding: 12px 48px;
                background: #ffffff;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                font-size: 16px;
                cursor: pointer;
                transition: all 0.3s;
                
                &:hover {
                    background: #f5f5f5;
                }
                
                &:disabled,
                &[disabled] {
                    opacity: 0.6;
                    cursor: not-allowed;
                }
            }
        }
        
        .no-more {
            text-align: center;
            padding: 20px 0;
            font-size: 14px;
            color: #999;
        }
    }
    
    .disabled {
        opacity: 0.6;
        cursor: not-allowed !important;
        pointer-events: none;
    }
}
</style>