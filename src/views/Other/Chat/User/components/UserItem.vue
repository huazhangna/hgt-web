<template>
    <div class="user" :class="{ select: select }">
        <div class="user-pic">
            <img :src="conversation.avatar || 'https://foruda.gitee.com/avatar/1677158053675527853/8997850_smmcat_1647827708.png!avatar200'">
            <span class="online-status" 
                  :class="{ online: conversation.isOnline, offline: !conversation.isOnline }"
                  :title="conversation.isOnline ? '在线' : '离线'"></span>
        </div>
        <div class="user-info">
            <div class="sub">
                <div class="user-detail">
                    <div class="username">{{ conversation.userName || '未知用户' }}</div>
                    <div class="for" v-if="conversation.displayInfo">{{ conversation.displayInfo }}</div>
                    <div class="for empty" v-else>暂无信息</div>
                </div>
                <div class="time">{{ formatTime(conversation.lastMessageTime) }}</div>
            </div>
            <div class="msg-box">
                <div class="msg">{{ conversation.lastMessage || '暂无消息' }}</div>
                <div class="num" v-if="conversation.unreadCount > 0" 
                     @click="debugUnreadCount">
                     {{ conversation.unreadCount > 99 ? '99+' : conversation.unreadCount }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted} from 'vue';
// UserItem组件只负责显示数据，不需要API调用
const props = defineProps({
    select: { type: Boolean, default: false },
    conversation: { type: Object, default: () => ({}) }
})

// 调试未读数量
const debugUnreadCount = () => {
  console.log('=== UserItem 未读数量调试 ===');
  console.log('会话ID:', props.conversation.conversationId);
  console.log('未读数量:', props.conversation.unreadCount);
  console.log('完整会话信息:', props.conversation);
};


onMounted(()=>{
   
    
   // getChatList();
})

// 格式化时间显示
const formatTime = (timeString) => {
  if (!timeString) return '--';
  
  const date = new Date(timeString);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  // 获取今天的开始时间（00:00:00）
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const isToday = date >= todayStart;
  
  // 如果是今天，显示时:分
  if (isToday) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }
  
  // 如果是今年，显示月/日
  if (date.getFullYear() === now.getFullYear()) {
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${month}/${day}`;
  }
  
  // 如果是往年，显示年/月/日
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}/${month}/${day}`;
};
</script>

<style lang="scss" scoped>
.user {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px;
    width: 100%;
    height: 66px;
    border-radius: 6px;
    background-color: #fff;

    &.select {
        background-color: #f2f2f2;
    }

    .user-pic {
        position: relative;
        width: 42px;
        height: 42px;
        border-radius: 50%;
        overflow: visible;

        img {
            width: 100%;
            height: 100%;
            border-radius: 50%;
        }
        
        .online-status {
            position: absolute;
            bottom: 0;
            right: 0;
            width: 12px;
            height: 12px;
            border: 2px solid #fff;
            border-radius: 50%;
            box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
            
            &.online {
                background-color: #52c41a; /* 在线：绿色 */
            }
            
            &.offline {
                background-color: #ff4d4f; /* 离线：红色 */
            }
        }
    }

    .user-info {
        flex: 1;
        height: 100%;
        display: flex;
        flex-direction: column;

        .sub {
            display: flex;
            justify-content: space-between;

            .user-detail {
                display: flex;
                align-items: center;
                gap: 8px;

                .username {
                    font-size: 16px;
                    font-weight: 500;
                }

                .for {
                    font-size: 12px;
                    color: #999999;
                    
                    &.empty {
                        color: #cccccc;
                        font-style: italic;
                    }
                }
            }

            .time {
                font-size: 14px;
                color: #666666;
            }
        }

        .msg-box {
            display: flex;
            gap: 20px;
            justify-content: space-between;
            align-items: center;

            .msg {
                flex: 1;
                flex-shrink: 0;
                height: 22px;
                font-size: 14px;
                min-width: 100px;
                max-width: 285px;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }

            .num {
                display: flex;
                flex-shrink: 0;
                justify-content: center;
                align-items: center;
                font-size: 12px;
                color: #fff;
                min-width: 18px;
                height: 18px;
                padding: 2px 5px;
                border-radius: 10px;
                background-color: #ff383c;
                font-weight: 500;
            }
        }
    }
}
</style>