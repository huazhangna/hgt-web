<template>
    <div class="user" :class="{ select: select }">
        <div class="user-pic">
            <img :src="conversation.avatar || 'https://foruda.gitee.com/avatar/1677158053675527853/8997850_smmcat_1647827708.png!avatar200'">
        </div>
        <div class="user-info">
            <div class="sub">
                <div class="user-detail">
                    <div class="username">{{ conversation.userName || '未知用户' }}</div>
                    <div class="for">{{ conversation.company || '未知公司' }} | {{ conversation.position || '未知职位' }}</div>
                </div>
                <div class="time">{{ formatTime(conversation.lastMessageTime) }}</div>
            </div>
            <div class="msg-box">
                <div class="msg">{{ conversation.lastMessage || '暂无消息' }}</div>
                <div class="num" v-if="conversation.unreadCount > 0" 
                     @click="debugUnreadCount">{{ conversation.unreadCount }}</div>
            </div>
        </div>
    </div>
</template>

<script setup>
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

<<<<<<< HEAD
onMounted(()=>{
   
    
   // getChatList();
})
=======
// 格式化时间显示
const formatTime = (timeString) => {
  if (!timeString) return '--';
  
  const date = new Date(timeString);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  // 如果是今天
  if (diffDays === 0) {
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  }
  
  // 如果是昨天
  if (diffDays === 1) {
    return '昨天';
  }
  
  // 如果是本周内
  if (diffDays < 7) {
    return date.toLocaleDateString('zh-CN', { weekday: 'short' });
  }
  
  // 超过一周显示具体日期
  return date.toLocaleDateString('zh-CN', { 
    month: '2-digit', 
    day: '2-digit' 
  });
};
>>>>>>> 2eab85b2860d66b5a5553c897d94fb435188d054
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
        width: 42px;
        height: 42px;
        border-radius: 50%;
        overflow: hidden;

        img {
            width: 100%;
            height: 100%;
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

                .username {
                    font-size: 16px;
                }

                .for {
                    font-size: 14px;
                    color: #666666;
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
                width: 22px;
                height: 22px;
                border-radius: 50%;
                background-color: #ff383c;
            }
        }
    }
}
</style>