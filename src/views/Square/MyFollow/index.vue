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
                <div class="item" @click="batchCancelFollow" :disabled="currentSelect.length === 0">
                    取消关注 {{ currentSelect.length > 0 ? `(${currentSelect.length})` : '' }}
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
        
        <!-- 关注列表 -->
        <div v-else-if="favoriteList.length > 0" class="favorite-list-box">
            <FavoriteItem 
                v-for="item in favoriteList" 
                :key="item.id"
                :show-select="openSelect" 
                :favorite-item="item"
                @select-change="selectChange" 
                @cancel-follow="handleCancelFollow"
                :is-select="currentSelect.includes(item.id)" 
            />
            
            <!-- 加载更多按钮 -->
            <div v-if="favoriteList.length < pagination.total" class="load-more-box">
                <div class="load-more-btn" @click="loadMore" :disabled="loading">
                    {{ loading ? '加载中...' : '加载更多' }}
                </div>
            </div>
            
            <!-- 没有更多 -->
            <div v-if="favoriteList.length >= pagination.total" class="no-more">
                已加载全部关注
            </div>
        </div>
        
        <!-- 空状态 -->
        <div v-else class="empty-box">
            <span>暂无关注</span>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { getFollowList, unfollowUser } from '@/apis/square';
import FavoriteItem from './components/FavoriteItem.vue';

const openSelect = ref(false) // 是否显示选中框
const currentSelect = ref([]) // 当前被选中的关注id列表
const favoriteList = ref([]) // 关注列表
const loading = ref(false) // 加载状态

// 分页信息
const pagination = ref({
    page: 1,
    size: 10,
    total: 0,
    count: 0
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

// 获取关注列表
const getFollowData = async (page = 1, size = 10) => {
    try {
        loading.value = true
        const response = await getFollowList(page, size)
        
        console.log('📋 [关注列表-原始响应]', response)
        
        // 兼容两种返回格式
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
                total: data.total || 0,
                count: data.count || 0
            }
            
            console.log('✅ 关注列表加载成功:', {
                总数: pagination.value.total,
                当前页: pagination.value.page,
                本页数量: items.length,
                累计数量: favoriteList.value.length
            })
        } else {
            console.warn('⚠️ 数据格式异常:', response)
            ElMessage.warning('数据格式异常')
        }
    } catch (error) {
        console.error('❌ 获取关注列表失败:', error)
        ElMessage.error('获取关注列表失败: ' + (error.message || '未知错误'))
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
        ElMessage.info('没有更多关注了')
        return
    }
    
    await getFollowData(nextPage, pagination.value.size)
}

// 取消单个关注
const handleCancelFollow = async (userId) => {
    try {
        await ElMessageBox.confirm('确定要取消关注吗？', '取消关注', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        })
        
        console.log('📤 [取消关注]', userId)
        
        const response = await unfollowUser(userId)
        
        console.log('📥 [取消关注响应]', response)
        
        if (response.code === 200 || response.code === 0 || response.success) {
            ElMessage.success('已取消关注')
            
            // 从列表中移除
            favoriteList.value = favoriteList.value.filter(item => item.id !== userId)
            
            // 更新总数
            pagination.value.total = Math.max(0, pagination.value.total - 1)
            
            // 如果当前被选中，也从选中列表移除
            currentSelect.value = currentSelect.value.filter(id => id !== userId)
            
            console.log('✅ 取消关注成功')
        } else {
            ElMessage.error(response.message || '取消关注失败')
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.error('❌ 取消关注失败:', error)
            ElMessage.error('取消关注失败: ' + (error.message || '未知错误'))
        }
    }
}

// 批量取消关注
const batchCancelFollow = async () => {
    if (currentSelect.value.length === 0) {
        ElMessage.warning('请先选择要取消关注的用户')
        return
    }
    
    try {
        await ElMessageBox.confirm(
            `确定要取消关注选中的 ${currentSelect.value.length} 位用户吗？`, 
            '批量取消关注', 
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }
        )
        
        loading.value = true
        const selectedIds = [...currentSelect.value]
        
        console.log('📤 [批量取消关注]', selectedIds)
        
        // 并发取消关注
        const promises = selectedIds.map(userId => unfollowUser(userId))
        const results = await Promise.allSettled(promises)
        
        // 统计成功和失败数量
        const successCount = results.filter(r => r.status === 'fulfilled').length
        const failCount = results.filter(r => r.status === 'rejected').length
        
        if (successCount > 0) {
            // 从列表中移除成功取消关注的用户
            favoriteList.value = favoriteList.value.filter(
                item => !selectedIds.includes(item.id)
            )
            
            // 更新总数
            pagination.value.total = Math.max(0, pagination.value.total - successCount)
            
            // 清空选中
            currentSelect.value = []
            
            if (failCount === 0) {
                ElMessage.success(`已取消关注 ${successCount} 位用户`)
            } else {
                ElMessage.warning(`成功取消 ${successCount} 位，失败 ${failCount} 位`)
            }
            
            console.log('✅ 批量取消关注完成:', { successCount, failCount })
        } else {
            ElMessage.error('批量取消关注失败')
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.error('❌ 批量取消关注失败:', error)
            ElMessage.error('操作失败')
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

// 关闭选择模式
const closeSelectMode = () => {
    openSelect.value = false
    clearSelect()
}

// 全选操作
const selectAll = () => {
    isAllSelected.value = !isAllSelected.value
}

// 组件挂载时获取数据
onMounted(() => {
    getFollowData()
})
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

            &.golden {
                background-image: var(--background-lightGolden4);
            }
        }
    }

    .loading-box,
    .empty-box {
        flex: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 18px;
        color: #999;
        padding: 60px 40px;
    }

    .favorite-list-box {
        flex: 1;
        flex-shrink: 0;
        overflow: auto;
        padding-right: 40px;
        display: flex;
        flex-direction: column;
        gap: 24px;

        &::-webkit-scrollbar {
            display: none;
        }

        .load-more-box {
            display: flex;
            justify-content: center;
            padding: 20px 0;

            .load-more-btn {
                padding: 12px 32px;
                background: #ffffff;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                font-size: 16px;
                cursor: pointer;
                transition: all 0.3s ease;

                &:hover {
                    background: #f5f5f5;
                }

                &:disabled {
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