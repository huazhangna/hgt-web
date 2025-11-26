<template>
    <div class="base-msg-box">
        <div class="msg-box">
            <!-- 选择框 -->
            <input 
                v-if="showSelect" 
                type="checkbox" 
                class="select-box" 
                :checked="isSelect"
                @change="handleSelectChange"
            />
            
            <!-- 作者信息 -->
            <div class="user-box">
                <div class="user">
                    <img 
                        :src="favoriteItem.authorAvatar || '@/assets/images/头像5@2x.png'" 
                        :alt="favoriteItem.authorNickName"
                        class="pic"
                    />
                    <div class="name">
                        <h3>{{ favoriteItem.authorNickName || '未知用户' }}</h3>
                        <span>{{ formatTime(favoriteItem.createTime) }}</span>
                    </div>
                </div>
                
                <!-- 更多操作 -->
                <el-dropdown trigger="click" @command="handleCommand">
                    <img src="@/assets/images/更多_icon@2x.png" class="more" />
                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item command="cancel">取消收藏</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>
            
            <!-- 文章内容 -->
            <div class="msg-content">
                <h3 v-if="favoriteItem.articleTitle" class="msg-title">
                    {{ favoriteItem.articleTitle }}
                </h3>
                <div class="msg-text">
                    {{ favoriteItem.articleContent || '暂无内容' }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ElDropdown, ElDropdownMenu, ElDropdownItem } from 'element-plus';

const props = defineProps({
    favoriteItem: {
        type: Object,
        required: true,
        default: () => ({})
    },
    showSelect: {
        type: Boolean,
        default: false
    },
    isSelect: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['select-change', 'cancel-follow']);

// 处理选择框变化
const handleSelectChange = (e) => {
    emit('select-change', {
        id: props.favoriteItem.id,
        value: e.target.checked
    });
};

// 处理下拉菜单命令
const handleCommand = (command) => {
    if (command === 'cancel') {
        emit('cancel-follow', props.favoriteItem);
    }
};

// 格式化时间
const formatTime = (timeString) => {
    if (!timeString) return '';
    
    const date = new Date(timeString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return '今天';
    if (days === 1) return '昨天';
    if (days < 7) return `${days}天前`;
    if (days < 30) return `${Math.floor(days / 7)}周前`;
    if (days < 365) return `${Math.floor(days / 30)}个月前`;
    
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
};
</script>

<style lang="scss" scoped>
.base-msg-box {
    display: flex;
    flex-direction: column;
    padding: 32px;
    background: #fafafa;
    border-radius: 20px;

    .select-box {
        margin-right: 16px;
        width: 18px;
        height: 18px;
        cursor: pointer;
    }

    .msg-box {
        display: flex;
        flex-direction: column;
        gap: 16px;

        .user-box {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .user {
                display: flex;
                gap: 12px;
                align-items: center;

                img.pic {
                    border-radius: 50%;
                    height: 44px;
                    width: 44px;
                    object-fit: cover;
                }

                .name {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;

                    h3 {
                        font-size: 16px;
                        font-weight: 600;
                        color: #333;
                    }

                    span {
                        font-size: 14px;
                        color: #999;
                    }
                }
            }

            img.more {
                width: 24px;
                height: 24px;
                cursor: pointer;
                transition: all 0.3s;

                &:hover {
                    opacity: 0.7;
                }
            }
        }

        .msg-content {
            display: flex;
            flex-direction: column;
            gap: 12px;

            h3.msg-title {
                font-size: 18px;
                font-weight: 600;
                color: #333;
            }

            .msg-text {
                font-size: 16px;
                color: #666;
                line-height: 1.6;
                word-break: break-word;
            }
        }
    }
}
</style>
