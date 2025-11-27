<template>
    <div class="follow-item-box">
        <div class="user-info">
            <img src="@/assets/images/头像2222@2x.png" class="avatar" />
            <div class="user-info-sub">
                <h3>李小龙</h3>
                <span>丑团工程师·10年+</span>
            </div>
        </div>
        <div class="submit-btn" @click="sendChat">
            <span>发消息</span>
        </div>
        <div class="more-box">
            <el-dropdown placement="bottom" trigger="click">
                <div class="more-icon">
                    <img src="@/assets/images/更多2 icon@2x.png" />
                </div>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item @click="cancelFollowfn">取消收藏</el-dropdown-item>
                        <el-dropdown-item @click="reportFn">举报他</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
        <div class="select-item" v-show="showSelect">
            <input class="golden" type="checkbox" :checked="_isSelect" @change="selectChangeFn" />
        </div>
    </div>
</template>

<script setup>
import { watch, ref, computed, inject } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { chatAPI } from '@/apis/chat'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// 注入chatCtx来打开聊天抽屉
const chatCtx = inject('chatCtx', null)

const props = defineProps({
    followItem: {
        type: Object,
        default: () => ({})
    }, showSelect: { type: Boolean, default: false }, isSelect: { type: Boolean, default: false }
})
const emit = defineEmits(['cancel-follow', 'report', 'send-chat', 'select-change'])

const _isSelect = ref(false)
watch(() => props.isSelect, (value) => {
    _isSelect.value = value
})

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
            'TEN_PLUS': '10年以上'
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

// 取消收藏
const cancelFollowfn = () => {
    ElMessageBox.confirm('确定要取消Ta的关注吗?').then(() => {
        emit('cancel-follow', props.followItem?.id)
    })
}
// 发起举报
const reportFn = () => {
    ElMessageBox.confirm('确定要举报Ta吗?').then(() => {
        emit('report', props.followItem?.id)
    })
}
// 发起对话
const sendChat = () => {
    emit('send-chat', props.followItem?.id)
}
// 选择框状态改变
const selectChangeFn = (e) => {
    emit('select-change', { id: props.followItem.id, value: e.target.checked })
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
            object-fit: contain;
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
            }

            span {
                font-size: 18px;
                color: #666666;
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
    }

    .more-box {
        position: absolute;
        right: 24px;
        top: 24px;

        .more-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            border-radius: 8px;

            &:hover {
                background-color: #e0e0e0;
            }

            img {
                width: 24px;
                height: 24px;
            }
        }
    }

    .select-item {
        position: absolute;
        left: 24px;
        top: 24px;
    }
}
</style>