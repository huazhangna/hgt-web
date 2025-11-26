<template>
    <div class="follow-item-box">
        <!-- 更多选项菜单 -->
        <el-dropdown placement="bottom" trigger="click" class="more-menu">
            <div class="more-btn">
                <span>...</span>
            </div>
            <template #dropdown>
                <el-dropdown-menu>
                    <el-dropdown-item @click="handleUnfollow">取消关注</el-dropdown-item>
                </el-dropdown-menu>
            </template>
        </el-dropdown>
        
        <div class="user-info">
            <img :src="followItem.avatar || '@/assets/images/头像2222@2x.png'" class="avatar" />
            <div class="user-info-sub">
                <h3>{{ followItem.nickName || '用户' }}</h3>
                <span>{{ positionText }}</span>
            </div>
        </div>
        <div class="submit-btn" @click="sendMessage">
            <span>发消息</span>
        </div>
    </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { chatAPI } from '@/apis/chat'
import { unfollowUser } from '@/apis/square'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// 注入chatCtx来打开聊天抽屉
const chatCtx = inject('chatCtx', null)

const props = defineProps({
    followItem: {
        type: Object,
        default: () => ({})
    }
})

const emit = defineEmits(['unfollow'])

// 计算职位文本
const positionText = computed(() => {
    const item = props.followItem
    
    // 求职者：职位·工作年限
    if (item.position && item.workYears) {
        const yearsMap = {
            'ONE_TO_THREE': '1-3年',
            'THREE_TO_FIVE': '3-5年',
            'FIVE_TO_EIGHT': '5-8年',
            'EIGHT_TO_TEN': '8-10年',
            'TEN_PLUS': '10年+'
        }
        const years = yearsMap[item.workYears] || item.workYears
        return `${item.position}·${years}`
    }
    
    // HR：公司·职位
    if (item.companyName && item.hrTitle) {
        return `${item.companyName}·${item.hrTitle}`
    }
    
    // 只有职位
    if (item.position) {
        return item.position
    }
    
    // 只有HR职位
    if (item.hrTitle) {
        return item.hrTitle
    }
    
    return '-'
})

// 发消息
const sendMessage = async () => {
    try {
        // 获取当前用户ID
        const currentUserId = userStore.userInfo?.id
        
        if (!currentUserId) {
            ElMessage.error('请先登录')
            return
        }
        
        // 创建或获取会话
        const response = await chatAPI.getOrCreateConversation(currentUserId, props.followItem.userId)
        
        console.log('📧 [创建会话响应]', response)
        
        // 获取会话ID
        const conversationId = response.data?.conversationId || response.conversationId || response.data?.id
        
        if (conversationId) {
            // 打开聊天抽屉
            if (chatCtx && chatCtx.openChat) {
                chatCtx.openChat()
                ElMessage.success('会话已创建')
            } else {
                ElMessage.warning('无法打开聊天窗口')
            }
        } else {
            ElMessage.warning('无法创建会话')
        }
    } catch (error) {
        console.error('❌ 创建会话失败:', error)
        ElMessage.error('发送消息失败')
    }
}

// 取消关注
const handleUnfollow = async () => {
    try {
        await ElMessageBox.confirm('确定要取消关注吗？', '取消关注', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        })
        
        console.log('📤 [取消关注]', props.followItem.id)
        
        const response = await unfollowUser(props.followItem.userId)
        
        console.log('📥 [取消关注响应]', response)
        
        if (response.code === 200 || response.code === 0 || response.success) {
            ElMessage.success('已取消关注')
            // 通知父组件刷新列表
            emit('unfollow', props.followItem.id)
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
</script>

<style lang="scss" scoped>
.follow-item-box {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    height: 361px;
    padding-bottom: 33px;
    background-color: #ffffff;
    background-image: url('@/assets/images/bj2@2x.png');
    background-repeat: no-repeat;
    background-size: 101% auto;
    background-position: center top;
    border-radius: 30px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    .more-menu {
        position: absolute;
        top: 20px;
        right: 20px;
        z-index: 10;
        
        .more-btn {
            width: 32px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 24px;
            font-weight: bold;
            color: #666;
            background: rgba(255, 255, 255, 0.8);
            border-radius: 50%;
            transition: all 0.2s;
            
            &:hover {
                color: #333;
                background: rgba(255, 255, 255, 1);
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            }
            
            span {
                transform: translateY(-3px);
                letter-spacing: 2px;
            }
        }
    }

    &:hover {
        .submit-btn {
            background-image: var(--background-lightGolden3);

            span {
                font-weight: 800;
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                background-image: var(--background-golden);
            }
        }
    }

    .user-info {
        display: flex;
        align-items: center;
        flex-direction: column;
        gap: 16px;
        margin-top: 48px;

        img.avatar {
            width: 108px;
            height: 108px;
            object-fit: cover;
            border-radius: 50%;
            overflow: hidden;
        }

        .user-info-sub {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;

            h3 {
                font-size: 22px;
                max-width: 200px;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            span {
                font-size: 18px;
                color: #666666;
                max-width: 220px;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
        }
    }

    .submit-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 225px;
        height: 57px;
        background: #f7f7f7;
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.3s;
        
        &:active {
            transform: scale(0.98);
        }
    }
}
</style>