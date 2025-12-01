<template>
    <div class="base-sub-box">
        <!-- 筛选按钮已注释 -->
        <!-- <div class="type-bar-box">
            <div class="item select">全部</div>
            <div class="item">动态</div>
            <div class="item">视频</div>
            <div class="item">转发</div>
        </div> -->
        
        <!-- 加载状态 -->
        <div v-if="loading && articleList.length === 0" class="loading-box">
            <span>加载中...</span>
        </div>
        
        <!-- 作品列表 -->
        <div v-else class="work-list-box">
            <WorkItem 
                v-for="item in articleList" 
                :key="item.id"
                :article="item"
                @delete="handleDelete"
            />
            
            <!-- 加载更多 -->
            <div v-if="articleList.length > 0 && articleList.length < pagination.total" class="load-more-box">
                <div class="load-more-btn" @click="loadMore" :class="{ disabled: loading }">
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
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getMyArticles } from '@/apis/square';
import { ElMessage } from 'element-plus';
import WorkItem from './components/WorkItem.vue';

// 作品列表数据
const articleList = ref([])
const loading = ref(false)
const pagination = ref({
    page: 1,
    size: 10,
    total: 0
})

onMounted(() => {
    getArticles()
})

// 获取我的作品列表
const getArticles = async (page = 1, size = 10) => {
    try {
        loading.value = true
        const response = await getMyArticles(page, size)
        
        console.log('📋 [企业端-我的作品列表]', response)
        
        // 兼容返回格式
        let data = response
        if (response.code === 200 && response.data) {
            data = response.data
        }
        
        if (data && (data.items || Array.isArray(data))) {
            articleList.value = data.items || data || []
            pagination.value = {
                page: data.page || page,
                size: size,
                total: data.total || 0
            }
            console.log('✅ 作品列表加载成功，共', pagination.value.total, '条')
        } else {
            console.warn('⚠️ 数据格式异常:', response)
            articleList.value = []
        }
    } catch (error) {
        console.error('❌ 获取作品列表失败:', error)
        ElMessage.error('获取作品列表失败')
        articleList.value = []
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
        const response = await getMyArticles(nextPage, pagination.value.size)
        
        let data = response
        if (response.code === 200 && response.data) {
            data = response.data
        }
        
        if (data && data.items) {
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

// 删除作品后刷新列表
const handleDelete = () => {
    getArticles(1, pagination.value.size)
}
</script>

<style lang="scss" scoped>
.base-sub-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 24px 40px;
    gap: 24px;

    .type-bar-box {
        flex-shrink: 0;
        display: flex;
        gap: 24px;

        .item {
            font-size: 18px;
            background-color: #fff;
            padding: 8px 16px;
            border-radius: 8px;
            cursor: pointer;

            &.select {
                color: #fff;
                background-image: var(--background-golden);
            }
        }
    }
    
    .loading-box {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 200px;
        color: #999;
        font-size: 16px;
    }

    .work-list-box {
        flex: 1;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        gap: 24px;
        overflow: auto;

        &::-webkit-scrollbar {
            display: none;
        }
        
        .load-more-box {
            display: flex;
            justify-content: center;
            padding: 20px 0;
            
            .load-more-btn {
                padding: 12px 40px;
                background: #fff;
                border-radius: 8px;
                cursor: pointer;
                font-size: 14px;
                color: #666;
                transition: all 0.3s;
                
                &:hover {
                    background: #f5f5f5;
                }
                
                &.disabled {
                    cursor: not-allowed;
                    opacity: 0.6;
                }
            }
        }
        
        .no-more {
            text-align: center;
            padding: 20px 0;
            color: #999;
            font-size: 14px;
        }
        
        .empty-box {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 200px;
            color: #999;
            font-size: 16px;
        }
    }
}
</style>