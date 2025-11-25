<template>
    <div class="base-favorite-box">
        <div class="control-box">
            <template v-if="!openSelect">
                <div class="item" @click="openSelect = true">
                    批量选择
                </div>
            </template>
            <template v-else>
                <div class="item" @click="selectAll">
                    <input class="golden" type="checkbox" v-model="isAllSelected" />
                    全选
                </div>
                <div class="item" @click="batchCancelFavorite" :disabled="currentSelect.length === 0">
                    取消收藏 {{ currentSelect.length > 0 ? `(${currentSelect.length})` : '' }}
                </div>
                <div class="item golden" @click="closeSelectMode">
                    关闭批量选择
                </div>
            </template>
        </div>
        
        <!-- 加载状态 -->
        <div v-if="loading && favoriteList.length === 0" class="loading-box">
            <span>加载中...</span>
        </div>
        
        <!-- 收藏列表 -->
        <div v-else-if="favoriteList.length > 0" class="favorite-list-box">
            <FavoriteItem 
                :show-select="openSelect" 
                v-for="item in favoriteList" 
                :key="item.id"
                :favorite-item="item"
                :is-select="currentSelect.includes(item.id)" 
                @select-change="selectChange" 
                @cancel-follow="handleCancelFavorite"
            />
            
            <!-- 加载更多 -->
            <div v-if="favoriteList.length < pagination.total" class="load-more-wrapper">
                <div class="load-more-btn" @click="loadMore" :disabled="loading">
                    {{ loading ? '加载中...' : '加载更多' }}
                </div>
            </div>
            
            <!-- 没有更多 -->
            <div v-if="favoriteList.length >= pagination.total && favoriteList.length > 0" class="no-more">
                已加载全部收藏
            </div>
        </div>
        
        <!-- 空状态 -->
        <div v-else class="empty-box">
            <span>暂无收藏</span>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { getMyFavorites, favoriteArticle } from '@/apis/square';
import FavoriteItem from './components/FavoriteItem.vue';

const openSelect = ref(false) // 是否显示选中框
const currentSelect = ref([]) // 当前被选中的收藏id列表
const favoriteList = ref([]) // 收藏列表
const loading = ref(false) // 加载状态

// 分页信息
const pagination = ref({
    page: 1,
    size: 10,
    total: 0
})

// 是否全选
const isAllSelected = computed({
    get: () => {
        return favoriteList.value.length > 0 && 
               currentSelect.value.length === favoriteList.value.length
    },
    set: (value) => {
        if (value) {
            currentSelect.value = favoriteList.value.map((i) => i.id)
        } else {
            currentSelect.value = []
        }
    }
})

onMounted(() => {
    getFavorites()
})

// 获取收藏列表
const getFavorites = async (page = 1, size = 10) => {
    try {
        loading.value = true
        const response = await getMyFavorites(page, size)
        
        console.log('📋 [企业端-收藏列表]', response)
        
        // 兼容返回格式
        let data = response
        if (response.code === 200 && response.data) {
            data = response.data
        }
        
        if (data && (data.items || Array.isArray(data))) {
            const items = data.items || data || []
            
            // 如果是第一页，直接替换；否则追加
            if (page === 1) {
                favoriteList.value = items
            } else {
                favoriteList.value = [...favoriteList.value, ...items]
            }
            
            pagination.value = {
                page: data.page || page,
                size: size,
                total: data.total || items.length
            }
            
            console.log('✅ 收藏列表加载成功，共', favoriteList.value.length, '篇')
        } else {
            console.warn('⚠️ 数据格式异常:', response)
            favoriteList.value = []
        }
    } catch (error) {
        console.error('❌ 获取收藏列表失败:', error)
        ElMessage.error('获取收藏列表失败')
    } finally {
        loading.value = false
    }
}

// 加载更多
const loadMore = () => {
    if (loading.value || favoriteList.value.length >= pagination.value.total) return
    getFavorites(pagination.value.page + 1, pagination.value.size)
}

// 取消收藏（单个）
const handleCancelFavorite = async (item) => {
    try {
        await ElMessageBox.confirm('确定要取消收藏吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        })
        
        const articleId = item.articleId || item.id
        console.log('📤 [企业端-取消收藏]', articleId)
        
        // 调用收藏接口（取消）
        const response = await favoriteArticle(articleId)
        
        if (response.code === 200 || response.success) {
            // 从列表中移除
            favoriteList.value = favoriteList.value.filter(fav => fav.id !== item.id)
            pagination.value.total = Math.max(0, pagination.value.total - 1)
            
            ElMessage.success('已取消收藏')
            console.log('✅ 取消收藏成功')
        } else {
            ElMessage.error(response.message || '取消收藏失败')
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.error('❌ 取消收藏失败:', error)
            ElMessage.error('取消收藏失败')
        }
    }
}

// 批量取消收藏
const batchCancelFavorite = async () => {
    if (currentSelect.value.length === 0) {
        ElMessage.warning('请选择要取消收藏的文章')
        return
    }
    
    try {
        await ElMessageBox.confirm(
            `确定要取消收藏选中的 ${currentSelect.value.length} 篇文章吗？`, 
            '批量取消收藏', 
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }
        )
        
        loading.value = true
        console.log('📤 [企业端-批量取消收藏]', currentSelect.value)
        
        // 逐个取消收藏
        const selectedItems = favoriteList.value.filter(item => currentSelect.value.includes(item.id))
        const promises = selectedItems.map(item => {
            const articleId = item.articleId || item.id
            return favoriteArticle(articleId)
        })
        const results = await Promise.allSettled(promises)
        
        // 统计成功和失败数量
        const successCount = results.filter(r => r.status === 'fulfilled').length
        const failCount = results.filter(r => r.status === 'rejected').length
        
        if (successCount > 0) {
            // 从列表中移除成功取消的
            favoriteList.value = favoriteList.value.filter(
                item => !currentSelect.value.includes(item.id)
            )
            pagination.value.total = Math.max(0, pagination.value.total - successCount)
            
            ElMessage.success(`成功取消收藏 ${successCount} 篇文章${failCount > 0 ? `，失败 ${failCount} 篇` : ''}`)
            console.log('✅ 批量取消收藏完成')
        }
        
        // 清空选择
        currentSelect.value = []
    } catch (error) {
        if (error !== 'cancel') {
            console.error('❌ 批量取消收藏失败:', error)
            ElMessage.error('批量取消收藏失败')
        }
    } finally {
        loading.value = false
    }
}

// 选中状态改变 {id,value}
const selectChange = (item) => {
    if (item.value) {
        if (!currentSelect.value.includes(item.id)) {
            currentSelect.value.push(item.id)
        }
    } else {
        currentSelect.value = currentSelect.value.filter((i) => i !== item.id)
    }
    console.log('当前选中:', currentSelect.value)
}

// 取消全选
const clearSelect = () => {
    currentSelect.value = []
}

// 关闭批量选择模式
const closeSelectMode = () => {
    openSelect.value = false
    clearSelect()
}

// 全选操作
const selectAll = (e) => {
    if (e.target.checked) {
        currentSelect.value = favoriteList.value.map((i) => i.id)
    } else {
        clearSelect()
    }
}
</script>

<style lang="scss" scoped>
.base-favorite-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    gap: 24px;
    padding: 24px 40px;
    padding-right: 0;

    .control-box {
        flex-shrink: 0;
        display: flex;
        gap: 16px;

        .item {
            display: flex;
            align-items: center;
            font-size: 18px;
            gap: 7px;
            padding: 8px 16px;
            background: #ffffff;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s;
            user-select: none;

            &.golden {
                background-image: var(--background-lightGolden4);
            }
            
            &:disabled,
            &[disabled] {
                opacity: 0.5;
                cursor: not-allowed;
            }
            
            &:hover:not(:disabled) {
                opacity: 0.9;
            }
        }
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

    .favorite-list-box {
        flex: 1;
        flex-shrink: 0;
        overflow: auto;
        padding-right: 40px;
        display: flex;
        flex-direction: column;
        gap: 24px;
        
        .load-more-wrapper {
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
}
</style>