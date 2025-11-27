<template>
    <div class="msg-box">
        <div class="user-box">
            <div class="user">
                <img :src="author.avatar || '@/assets/images/头像5@2x.png'" alt="" class="pic">
                <div class="name">
                    <h3>{{ author.nickName || '用户' }}</h3>
                    <span>{{ positionText }}</span>
                </div>
            </div>
            <img src="@/assets/images/更多_icon@2x.png" class="more">
        </div>
        <div class="msg-content">
            <h3 class="msg-title">{{ article.title || '无标题' }}</h3>
            <div class="msg-text">
                {{ article.content || '暂无内容' }}
            </div>
            <div class="operation-box">
                <div class="item"><img class="icon" src="@/assets/images/点赞 icon@2x.png">点赞</div>
                <div class="item"><img class="icon" src="@/assets/images/评论 icon@2x.png">评论</div>
                <div class="item"><img class="icon" src="@/assets/images/转发 icon@2x.png">转发</div>
                <div class="item"><img class="icon" src="@/assets/images/收藏 icon@2x.png">收藏</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    article: {
        type: Object,
        default: () => ({})
    }
})

// 从article中提取author信息
const author = computed(() => {
    return props.article?.author || props.article || {}
})

// 计算职位文本
const positionText = computed(() => {
    const user = author.value
    
    // 求职者：职位·工作年限
    if (user.position && user.workYears) {
        const yearsMap = {
            'ONE_TO_THREE': '1-3年',
            'THREE_TO_FIVE': '3-5年',
            'FIVE_TO_EIGHT': '5-8年',
            'EIGHT_TO_TEN': '8-10年',
            'TEN_PLUS': '10年+'
        }
        const years = yearsMap[user.workYears] || user.workYears
        return `${user.position}·${years}`
    }
    
    // HR：公司·职位
    if (user.companyName && user.hrTitle) {
        return `${user.companyName} · ${user.hrTitle}`  
    }
    
    // 只有职位
    if (user.position) {
        return user.position
    }
    
    return '职场人'
})
</script>

<style lang="scss" scoped>
.msg-box {
    padding: 32px;
    background: #fafafa;
    border-radius: 20px;
    display: flex;
    flex-direction: column;

    .user-box {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .user {
            display: flex;
            gap: 6px;

            img.pic {
                border-radius: 50%;
                height: 44px;
                width: 44px;
            }

            .name {
                display: flex;
                flex-direction: column;
                font-size: 16px;

                span {
                    font-size: 14px;
                }
            }

        }

        img.more {
            width: 24px;
            height: 24px;
        }
    }

    .msg-content {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 24px;

        h3.msg-title {
            font-size: 20px;
        }

        .msg-text {
            font-size: 18px;
        }
    }

    .operation-box {
        margin-top: 35px;
        display: flex;
        gap: 33px;
        font-size: 16px;

        .item {
            display: flex;
            align-items: center;

            img.icon {
                width: 20px;
                height: 20px;
            }
        }
    }
}
</style>