<template>
    <div class="dynamic-box">
        <div class="set-msg-box">
            <textarea 
                v-model="publishContent"
                placeholder="分享招聘与职场的动态、经验..." 
                class="set-mag"
                :disabled="publishLoading">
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
                        :class="{ disabled: publishLoading || !publishContent.trim() }"
                        :disabled="publishLoading || !publishContent.trim()">
                        {{ publishLoading ? '发布中...' : '发布' }}
                    </div>
                </div>
            </div>
            <UploadPicView v-show="openUploadPic" v-model="imgList"></UploadPicView>
        </div>
        <div class="dynamic-list-box">
            <div v-if="loading" class="loading-text">加载中...</div>
            <template v-else-if="dynamicList.length > 0">
                <DynamicItem 
                    v-for="item in dynamicList" 
                    :key="item.id"
                    :article="item"
                    @like="handleLike(item)"
                    @favorite="handleFavorite(item)"
                    @comment="handleComment(item)"
                    @forward="handleForward(item)"
                />
            </template>
            <div v-else class="empty-text">暂无动态</div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getArticleList, publishArticle, likeArticle, favoriteArticle, postComment, forwardArticle } from '@/apis/square'
import { ElMessage, ElMessageBox } from 'element-plus'
import UploadPicView from './UploadPicView.vue'
import DynamicItem from '@/views/Square/Home/components/DynamicItem.vue'  // 直接引用广场组件

const openUploadPic = ref(false)
const imgList = ref([])
const dynamicList = ref([])
const loading = ref(false)
const publishLoading = ref(false)
const pagination = ref({
    page: 1,
    size: 10,
    total: 0
})

// 发布相关数据
const publishContent = ref('')
const publishTopic = ref('')
const publishTitle = ref('')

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

// 获取动态列表
const getDynamics = async () => {
    try {
        loading.value = true
        const response = await getArticleList(pagination.value.page, pagination.value.size)
        
        console.log('📋 [企业端首页-动态]', response)
        
        // 兼容返回格式
        let data = response
        if (response.code === 200 && response.data) {
            data = response.data
        }
        
        if (data && (data.items || Array.isArray(data))) {
            const items = data.items || data || []
            dynamicList.value = items.slice(0, 3) // 首页只显示前3条
            
            pagination.value = {
                page: data.page || 1,
                size: pagination.value.size,
                total: data.total || 0
            }
            
            console.log('✅ 动态列表加载成功:', {
                总数: pagination.value.total,
                显示数量: dynamicList.value.length
            })
        } else {
            console.warn('⚠️ 数据格式异常:', response)
        }
    } catch (error) {
        console.error('❌ 获取动态列表失败:', error)
        ElMessage.error('获取动态失败')
    } finally {
        loading.value = false
    }
}

// 发布动态
const handlePublish = async () => {
    if (!publishContent.value || !publishContent.value.trim()) {
        ElMessage.warning('请输入要发布的内容')
        return
    }
    
    try {
        publishLoading.value = true
        
        const articleData = {
            topic: publishTopic.value || '',
            title: publishTitle.value || '',
            content: publishContent.value.trim(),
            images: imgList.value.join(','),  // 图片URL逗号分隔
            videos: '',
            originalArticleId: '',
            forwardComment: ''
        }
        
        console.log('📤 [发布动态]', articleData)
        
        const response = await publishArticle(articleData)
        
        console.log('📥 [发布响应]', response)
        
        if (response.code === 200 || response.code === 0 || response.success) {
            ElMessage.success('发布成功！')
            
            // 清空表单
            publishContent.value = ''
            publishTopic.value = ''
            publishTitle.value = ''
            imgList.value = []
            openUploadPic.value = false
            
            // 刷新列表
            getDynamics()
        } else {
            ElMessage.error(response.message || '发布失败')
        }
    } catch (error) {
        console.error('❌ 发布失败:', error)
        ElMessage.error('发布失败: ' + (error.message || '未知错误'))
    } finally {
        publishLoading.value = false
    }
}

// 点赞
const handleLike = async (article) => {
    try {
        await likeArticle(article.id)
        ElMessage.success(article.isLiked ? '已取消点赞' : '点赞成功')
        // 刷新列表
        getDynamics()
    } catch (error) {
        console.error('❌ 点赞失败:', error)
        ElMessage.error('操作失败')
    }
}

// 收藏
const handleFavorite = async (article) => {
    try {
        await favoriteArticle(article.id)
        ElMessage.success(article.isFavorited ? '已取消收藏' : '收藏成功')
        // 刷新列表
        getDynamics()
    } catch (error) {
        console.error('❌ 收藏失败:', error)
        ElMessage.error('操作失败')
    }
}

// 评论
const handleComment = (article) => {
    console.log('评论文章:', article)
    ElMessage.info('评论功能开发中')
}

// 转发
const handleForward = (article) => {
    console.log('转发文章:', article)
    ElMessage.info('转发功能开发中')
}

// 初始化
onMounted(() => {
    getDynamics()
})
</script>

<style lang="scss" scoped>
.dynamic-box {
    background: #ffffff;
    border-radius: 20px;
    padding: 32px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    .set-msg-box {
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

        .topic-tag {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 12px;
            margin-bottom: 12px;
            background: #f5f5f5;
            border-radius: 4px;
            width: fit-content;
            
            .tag {
                font-size: 14px;
                color: #666;
            }
            
            .remove {
                cursor: pointer;
                font-size: 18px;
                color: #999;
                line-height: 1;
                transition: color 0.3s;
                
                &:hover {
                    color: #333;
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
                    cursor: pointer;
                    transition: opacity 0.3s;
                    
                    &:hover:not([style*="cursor: not-allowed"]) {
                        opacity: 0.7;
                    }

                    img.icon {
                        width: 24px;
                        height: 24px;
                    }
                    
                    .count {
                        font-size: 14px;
                        color: #666;
                        margin-left: 4px;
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
                    
                    &:hover:not(.disabled) {
                        opacity: 0.9;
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
        gap: 24px;
        margin-top: 24px;
        
        .loading-text,
        .empty-text {
            text-align: center;
            padding: 40px 0;
            font-size: 16px;
            color: #999;
        }
    }
}
</style>