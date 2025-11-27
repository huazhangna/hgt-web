<template>
    <div class="follow-page-container">
        <div class="top-nav">
            <div class="batch-btn" @click="toggleBatchMode">{{ openSelect ? '取消批量' : '批量选择' }}</div>
        </div>
        
        <!-- 批量操作栏 -->
        <div v-if="openSelect" class="batch-actions">
            <label class="select-all">
                <input type="checkbox" v-model="isAllSelected" />
                <span>全选</span>
            </label>
            <div class="batch-btn-group">
                <div 
                    class="action-btn" 
                    @click="batchUnfollow"
                    :class="{ disabled: currentSelect.length === 0 }">
                    取消关注 {{ currentSelect.length > 0 ? `(${currentSelect.length})` : '' }}
                </div>
            </div>
        </div>
        
        <!-- 加载状态 -->
        <div v-if="loading && followList.length === 0" class="loading-box">
            <span>加载中...</span>
        </div>
        
        <!-- 关注列表 - 网格布局 -->
        <div v-else-if="followList.length > 0" class="favorite-grid-box">
            <FollowItem 
                v-for="item in followList" 
                :key="item.id"
                :follow-item="item"
                @unfollow="handleItemUnfollow"
            />
        </div>
        
        <!-- 空状态 -->
        <div v-else class="empty-box">
            <span>暂无关注</span>
        </div>
        
        <!-- 加载更多 -->
        <div v-if="followList.length > 0 && followList.length < pagination.total" class="load-more-box">
            <div class="load-more-btn" @click="loadMore" :disabled="loading">
                {{ loading ? '加载中...' : '加载更多' }}
            </div>
        </div>
        
        <!-- 没有更多 -->
        <div v-if="followList.length > 0 && followList.length >= pagination.total" class="no-more">
            已加载全部关注
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getFollowList, unfollowUser, batchUnfollowUsers } from '@/apis/square'
import FollowItem from './components/FollowItem.vue'

const followList = ref([])
const loading = ref(false)
const openSelect = ref(false)
const currentSelect = ref([])
const pagination = ref({
    page: 1,
    size: 10,
    total: 0
})

// 是否全选
const isAllSelected = computed({
    get: () => {
        return followList.value.length > 0 && currentSelect.value.length === followList.value.length
    },
    set: (value) => {
        if (value) {
            currentSelect.value = followList.value.map(item => item.id)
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
        
        // 兼容返回格式
        let data = response
        if (response.code === 200 && response.data) {
            data = response.data
        }
        
        if (data && (data.items || Array.isArray(data))) {
            const items = data.items || data || []
            
            // 如果是第一页，直接替换；否则追加
            if (page === 1) {
                followList.value = items
            } else {
                followList.value = [...followList.value, ...items]
            }
            
            pagination.value = {
                page: data.page || page,
                size: size,
                total: data.total || 0
            }
            
            console.log('✅ 关注列表加载成功:', {
                总数: pagination.value.total,
                当前页: pagination.value.page,
                本页数量: items.length
            })
        } else {
            console.warn('⚠️ 数据格式异常:', response)
            ElMessage.warning('数据格式异常')
        }
    } catch (error) {
        console.error('❌ 获取关注列表失败:', error)
        ElMessage.error('获取关注列表失败')
    } finally {
        loading.value = false
    }
}

// 加载更多
const loadMore = async () => {
    if (loading.value) return
    
    const nextPage = pagination.value.page + 1
    await getFollowData(nextPage, pagination.value.size)
}

// 切换批量模式
const toggleBatchMode = () => {
    openSelect.value = !openSelect.value
    if (!openSelect.value) {
        currentSelect.value = []
    }
}

// 处理项目点击（批量选择模式下）
const handleItemClick = (itemId) => {
    if (!openSelect.value) return
    
    const index = currentSelect.value.indexOf(itemId)
    if (index > -1) {
        currentSelect.value.splice(index, 1)
    } else {
        currentSelect.value.push(itemId)
    }
}

// 批量取消关注
const batchUnfollow = async () => {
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
        
        // 使用批量API
        const response = await batchUnfollowUsers(selectedIds)
        
        console.log('📥 [批量取消关注响应]', response)
        
        if (response.code === 200 || response.code === 0 || response.success) {
            ElMessage.success(`已取消关注 ${selectedIds.length} 位用户`)
            
            // 从列表中移除
            followList.value = followList.value.filter(item => !selectedIds.includes(item.id))
            
            // 更新总数
            pagination.value.total = Math.max(0, pagination.value.total - selectedIds.length)
            
            // 清空选中
            currentSelect.value = []
            
            console.log('✅ 批量取消关注成功')
        } else {
            ElMessage.error(response.message || '批量取消关注失败')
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

// 处理单个卡片的取消关注（从子组件emit）
const handleItemUnfollow = (itemId) => {
    // 从列表中移除
    followList.value = followList.value.filter(item => item.id !== itemId)
    
    // 更新总数
    pagination.value.total = Math.max(0, pagination.value.total - 1)
    
    // 如果在选中列表中，也移除
    currentSelect.value = currentSelect.value.filter(id => id !== itemId)
    
    console.log('✅ 已从列表中移除:', itemId)
}

// 初始化
onMounted(() => {
    getFollowData()
})
</script>

<style lang="scss" scoped>
.follow-page-container {
    width: 100%;
}

.top-nav {
    display: flex;
    justify-content: end;
    align-items: center;
    margin-bottom: 24px;

    .batch-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 18px;
        padding: 8px 16px;
        background: #ffffff;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s;
        
        &:hover {
            background: #f5f5f5;
        }
    }
}

.batch-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    background: #ffffff;
    border-radius: 8px;
    margin-bottom: 20px;
    
    .select-all {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        
        input[type="checkbox"] {
            width: 18px;
            height: 18px;
            cursor: pointer;
        }
        
        span {
            font-size: 16px;
        }
    }
    
    .batch-btn-group {
        display: flex;
        gap: 12px;
        
        .action-btn {
            padding: 8px 16px;
            background: #f5f5f5;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.2s;
            
            &:hover:not(.disabled) {
                background: #e8e8e8;
            }
            
            &.disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }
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

.favorite-grid-box {
    flex: 1;
    overflow: auto;
    padding-right: 40px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    align-content: start;

    &::-webkit-scrollbar {
        display: none;
    }
}

.follow-box {
    display: grid;
    gap: 25px;
    grid-template-columns: repeat(3, 1fr);
    
    .follow-item-wrapper {
        position: relative;
        cursor: pointer;
        
        &.selected {
            outline: 3px solid #b58542;
            border-radius: 30px;
        }
        
        .checkbox-overlay {
            position: absolute;
            top: 20px;
            left: 20px;
            z-index: 10;
            
            input[type="checkbox"] {
                width: 24px;
                height: 24px;
                cursor: pointer;
            }
        }
    }
}

.load-more-box {
    display: flex;
    justify-content: center;
    padding: 24px 0;
    
    .load-more-btn {
        padding: 12px 32px;
        background: #ffffff;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        font-size: 16px;
        cursor: pointer;
        transition: all 0.3s;
        
        &:hover:not(:disabled) {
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
    text-align: center;
    padding: 24px 0;
    font-size: 14px;
    color: #999;
}
</style>