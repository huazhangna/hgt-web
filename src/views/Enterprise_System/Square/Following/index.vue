<template>
    <div class="base-follow-box">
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
        <div v-if="loading && followList.length === 0" class="loading-box">
            <span>加载中...</span>
        </div>
        
        <!-- 关注列表 -->
        <div v-else-if="followList.length > 0" class="follow-list-box">
            <FollowItem 
                v-for="item in followList" 
                :key="item.id"
                :follow-item="item"
                :showSelect="openSelect"
                :isSelect="currentSelect.includes(item.id)"
                @cancel-follow="handleCancelFollow"
                @report="reportFn"
                @send-chat="sendChatFn" 
                @select-change="selectChange"
            ></FollowItem>
            
            <!-- 加载更多按钮 -->
            <div v-if="followList.length < pagination.total" class="load-more-wrapper">
                <div class="load-more-btn" @click="loadMore" :disabled="loading">
                    {{ loading ? '加载中...' : '加载更多' }}
                </div>
            </div>
            
            <!-- 没有更多 -->
            <div v-if="followList.length >= pagination.total && followList.length > 0" class="no-more">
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
import { getFollowList, unfollowUser, batchUnfollowUsers } from '@/apis/square';
import FollowItem from './components/FollowItem.vue';

const openSelect = ref(false) // 是否显示选中框
const currentSelect = ref([]) // 当前被选中的关注id列表
const followList = ref([]) // 关注列表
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
        return followList.value.length > 0 && 
               currentSelect.value.length === followList.value.length
    },
    set: (value) => {
        if (value) {
            currentSelect.value = followList.value.map((i) => i.id)
        } else {
            currentSelect.value = []
        }
    }
})

onMounted(() => {
    getFollowData()
})

// 获取关注列表
const getFollowData = async (page = 1, size = 10) => {
    try {
        loading.value = true
        const response = await getFollowList(page, size)
        
        console.log('📋 [企业端-关注列表]', response)
        
        // 兼容两种返回格式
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
                total: data.total || items.length,
                count: data.count || items.length
            }
            
            console.log('✅ 关注列表加载成功，共', followList.value.length, '位')
        } else {
            console.warn('⚠️ 数据格式异常:', response)
            followList.value = []
        }
    } catch (error) {
        console.error('❌ 获取关注列表失败:', error)
        ElMessage.error('获取关注列表失败')
    } finally {
        loading.value = false
    }
}

// 加载更多
const loadMore = () => {
    if (loading.value || followList.value.length >= pagination.value.total) return
    getFollowData(pagination.value.page + 1, pagination.value.size)
}

// 取消关注（单个）
const handleCancelFollow = async (id) => {
    try {
        await ElMessageBox.confirm('确定要取消关注吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        })
        
        console.log('📤 [企业端-取消关注]', id)
        
        const response = await unfollowUser(id)
        
        if (response.code === 200 || response.success) {
            // 从列表中移除
            followList.value = followList.value.filter(item => item.id !== id)
            pagination.value.total = Math.max(0, pagination.value.total - 1)
            
            ElMessage.success('已取消关注')
            console.log('✅ 取消关注成功')
        } else {
            ElMessage.error(response.message || '取消关注失败')
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.error('❌ 取消关注失败:', error)
            ElMessage.error('取消关注失败')
        }
    }
}

// 批量取消关注
const batchCancelFollow = async () => {
    if (currentSelect.value.length === 0) {
        ElMessage.warning('请选择要取消关注的用户')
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
        console.log('📤 [企业端-批量取消关注]', currentSelect.value)
        
        // 使用批量取消关注接口
        const response = await batchUnfollowUsers(currentSelect.value)
        
        console.log('📥 [批量取消关注响应]', response)
        
        if (response.code === 200 || response.success) {
            const selectedCount = currentSelect.value.length
            
            // 从列表中移除成功取消的
            followList.value = followList.value.filter(
                item => !currentSelect.value.includes(item.id)
            )
            pagination.value.total = Math.max(0, pagination.value.total - selectedCount)
            
            ElMessage.success(`成功取消关注 ${selectedCount} 位用户`)
            console.log('✅ 批量取消关注完成')
            
            // 清空选择
            currentSelect.value = []
        } else {
            ElMessage.error(response.message || '批量取消关注失败')
        }
    } catch (error) {
        if (error !== 'cancel') {
            console.error('❌ 批量取消关注失败:', error)
            ElMessage.error('批量取消关注失败')
        }
    } finally {
        loading.value = false
    }
}

// 发起举报
const reportFn = (id) => {
    ElMessage.info('举报功能开发中...')
    console.log('🚨 [企业端-举报]', id)
}

// 发送消息（此函数已由 FollowItem 组件内部处理）
const sendChatFn = (id) => {
    console.log('💬 [企业端-发送消息]', id)
    // 发消息功能已在 FollowItem 组件中实现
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
        currentSelect.value = followList.value.map((i) => i.id)
    } else {
        clearSelect()
    }
}
</script>

<style lang="scss" scoped>
.base-follow-box {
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

    .follow-list-box {
        flex: 1;
        flex-shrink: 0;
        overflow: auto;
        padding-right: 40px;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 24px;
        
        .load-more-wrapper {
            grid-column: 1 / -1;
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
            grid-column: 1 / -1;
            text-align: center;
            padding: 20px 0;
            font-size: 14px;
            color: #999;
        }
    }
}
</style>