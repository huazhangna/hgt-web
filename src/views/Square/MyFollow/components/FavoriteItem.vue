<template>
    <div class="follow-card-box">
        <!-- 更多选项按钮 -->
        <el-dropdown placement="bottom" trigger="click" class="more-dropdown">
            <div class="more-btn">
                <span>...</span>
            </div>
            <template #dropdown>
                <el-dropdown-menu>
                    <el-dropdown-item @click="cancelFollowFn">取消关注</el-dropdown-item>
                    <el-dropdown-item @click="reportFn">举报他</el-dropdown-item>
                </el-dropdown-menu>
            </template>
        </el-dropdown>
        
        <!-- 用户头像 -->
        <div class="avatar-box">
            <img :src="favoriteItem.avatar || '@/assets/images/头像5@2x.png'" class="avatar" />
        </div>
        
        <!-- 用户昵称 -->
        <div class="nickname">{{ favoriteItem.nickName || '用户' }}</div>
        
        <!-- 职位信息 -->
        <div class="position-info">
            <span v-if="favoriteItem.position && favoriteItem.workYears">
                {{ favoriteItem.position }}·{{ formatWorkYears(favoriteItem.workYears) }}
            </span>
            <span v-else-if="favoriteItem.hrTitle">
                {{ favoriteItem.hrTitle }}
            </span>
            <span v-else>-</span>
        </div>
        
        <!-- 发消息按钮 -->
        <div class="action-btn" @click="sendMessage">
            发消息
        </div>
    </div>
</template>

<script setup>
import { ElMessageBox, ElMessage } from 'element-plus'

const props = defineProps({
    favoriteItem: { 
        type: Object, 
        default: () => ({}) 
    }
})

const emit = defineEmits(['cancel-follow', 'report'])

// 取消关注
const cancelFollowFn = () => {
    emit('cancel-follow', props.favoriteItem?.id)
}

// 发起举报
const reportFn = () => {
    ElMessageBox.confirm('确定要举报该用户吗?', '举报', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        emit('report', props.favoriteItem?.id)
        ElMessage.success('举报成功')
    }).catch(() => {
        // 用户取消
    })
}

// 发消息
const sendMessage = () => {
    ElMessage.info('发消息功能开发中...')
}

// 格式化工作年限
const formatWorkYears = (workYears) => {
    const yearsMap = {
        'ONE_TO_THREE': '1-3年',
        'THREE_TO_FIVE': '3-5年',
        'FIVE_TO_EIGHT': '5-8年',
        'EIGHT_TO_TEN': '8-10年',
        'TEN_PLUS': '10年以上'
    }
    return yearsMap[workYears] || workYears
}
</script>

<style lang="scss" scoped>
.follow-card-box {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px 16px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    transition: all 0.3s;
    
    &:hover {
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        transform: translateY(-2px);
    }
    
    .more-dropdown {
        position: absolute;
        top: 12px;
        right: 12px;
        
        .more-btn {
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 20px;
            font-weight: bold;
            color: #666;
            transition: all 0.2s;
            
            &:hover {
                color: #333;
                background: #f5f5f5;
                border-radius: 4px;
            }
        }
    }
    
    .avatar-box {
        margin-bottom: 12px;
        
        .avatar {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            object-fit: cover;
        }
    }
    
    .nickname {
        font-size: 16px;
        font-weight: 600;
        color: #333;
        margin-bottom: 8px;
        text-align: center;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    
    .position-info {
        font-size: 13px;
        color: #999;
        margin-bottom: 16px;
        text-align: center;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    
    .action-btn {
        width: 100%;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f5f5f5;
        border-radius: 18px;
        font-size: 14px;
        color: #333;
        cursor: pointer;
        transition: all 0.2s;
        user-select: none;
        
        &:hover {
            background: #e8e8e8;
        }
        
        &:active {
            transform: scale(0.98);
        }
    }
}
</style>
