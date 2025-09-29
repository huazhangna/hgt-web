<template>
    <div class="reminder-box">
        <h3>设置打招呼用语 <el-switch v-model="openReminder" /></h3>
        <div class="sub-tip">
            <span class="b">未设置时，将使用：</span>
            <span>对你的简历很感兴趣，期待与你交流</span>
        </div>
        <template v-if="!openReminder">
            <div class="simulation-mac-box">
                <div class="top">
                    <div class="left">
                        设置打招呼用语
                    </div>
                </div>
                <div class="bottom">
                    <div class="chat-msg right">
                        <div class="avatar">
                            <img src="@/assets/images/头像2222@2x.png" alt="">
                        </div>
                        <div class="msg">
                            <span class="tip">打招呼用语，提高招聘效率</span>
                            <span>请问在考虑新的工作机会吗?</span>
                        </div>
                    </div>
                    <div class="chat-msg left">
                        <div class="avatar">
                            <img src="@/assets/images/头像2222@2x.png" alt="">
                        </div>
                        <div class="msg">
                            老板你好，可以聊聊吗~🙂
                        </div>
                    </div>
                    <div class="chat-msg right">
                        <div class="avatar">
                            <img src="@/assets/images/头像2222@2x.png" alt="">
                        </div>
                        <div class="msg">
                            你有相关的工作经验吗？
                        </div>
                    </div>
                </div>
            </div>
        </template>
        <template v-else>
            <div class="template-msg">
                <div class="table-top">
                    <div class="left">
                        <div :class="{ item: true, select: selectMsgType == item }" @click="selectMsgType = item"
                            v-for="item in msgTypeList">
                            <span>{{ item }}</span>
                        </div>
                    </div>
                    <div class="add-custom" v-show="isCustom">
                        +&nbsp;添加招呼用语
                    </div>
                </div>
                <div class="table-content">
                    <div :class="{ item: true, select: selectMsg.includes(item) }" v-for="item in selectMsgList">
                        <div class="title">
                            <input type="checkbox" class="golden" :checked="selectMsg.includes(item)"
                                @change="changeMsg(item)">
                            <span>{{ item }}</span>
                        </div>
                        <div class="table-menu" v-show="isCustom">
                            <div class="btn">编辑</div>
                            <div class="btn">删除</div>
                        </div>
                    </div>
                </div>
            </div>
        </template>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const openReminder = ref(false)
const selectMsg = ref([])
const selectMsgType = ref('常规') // 选中自定义回复类型

const changeMsg = (str) => {
    if (selectMsg.value.includes(str)) {
        selectMsg.value = selectMsg.value.filter(i => i !== str)
    } else {
        selectMsg.value.push(str)
    }
}

// 是否为自定义
const isCustom = computed(() => {
    return selectMsgType.value == '自定义'
})

// 选中自定义回复
const selectMsgList = computed(() => {
    const selectItem = autoMsgTemplate.value.find(item => item.name == selectMsgType.value)
    return selectItem?.list || []
})

// 过滤自定义回复标题
const msgTypeList = computed(() => {
    return autoMsgTemplate.value.map((item) => item.name)
})

// 自定义回复库
const autoMsgTemplate = ref([
    {
        name: '常规',
        list: [
            '请问可以聊聊吗',
            '赵飞翔(示例姓名)，你好',
            '请问在考虑新的工作机会吗?',
            '你好，看了你的简历，方便聊聊吗？',
            'Hi，有兴趣来职畅35+(示例公司)吗?',
            '小多(示例姓名)，你好，有意向换份工作吗',
            '想与你沟通下我们在招的这个职位，现在方便吗?',
            '你好，我们正在诚聘产品经理(示例职位)，有兴趣聊聊吗'
        ]
    },
    {
        name: '礼貌',
        list: []
    },
    {
        name: '诚恳',
        list: []
    },
    {
        name: '幽默',
        list: []
    },
    {
        name: '自定义',
        list: [
            '有意向加入我们团队吗？',
            '高薪诚聘人才，你是你就来~',
            '你好!在吗?方便沟通一下吗',
            '请问在考虑新的工作机会吗?',
            '我们正在诚聘产品经理，有兴趣聊聊吗',
            '小多(示例姓名)，你好，有意向换份工作吗',
            '看了你的简历，非常适合我们公司，不知道可否深入聊聊？'
        ]
    }
])
</script>

<style lang="scss" scoped>
.reminder-box {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px;

    h3 {
        display: flex;
        align-items: center;
        gap: 24px;
        font-size: 20px;
    }

    .sub-tip {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 16px;
        background: #f2f2f2;
        border-radius: 8px;

        span {
            font-size: 16px;
            color: #666666;

            &.b {
                color: #000;
            }
        }
    }

    .template-msg {
        display: flex;
        flex-direction: column;
        height: 560px;

        .table-top {
            display: flex;
            justify-content: space-between;
            background: #f2f2f2;
            border-radius: 8px 8px 0px 0px;
            padding: 16px;
            height: 70px;

            .left {
                display: flex;
                gap: 16px;

                .item {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: 8px;
                    padding: 8px 16px;

                    &.select {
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
            }

            .add-custom {
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 16px;
                width: 164px;
                height: 38px;
                color: #fff;
                background: var(--background-golden);
                border-radius: 4px;
            }
        }

        .table-content {
            flex: 1;
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            overflow: auto;
            position: relative;

            &::-webkit-scrollbar {
                position: absolute;
                right: 0;
                top: 0;
                background-color: #ededed;
                border-radius: 5px;
            }

            .item {
                flex-shrink: 0;
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0 20px;
                height: 70px;
                font-size: 16px;
                border: 1px solid #f2f2f2;
                border-top: none;

                &.select {
                    background-image: var(--background-lightGolden3);
                }

                .title {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .table-menu {
                    display: flex;
                    gap: 16px;

                    .btn {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        width: 65px;
                        height: 42px;
                        border-radius: 8px;

                        &:hover {
                            background-color: #f2f2f2;
                        }
                    }
                }
            }
        }
    }

    .simulation-mac-box {
        display: flex;
        flex-direction: column;
        height: 360px;
        border: 1px solid #e0e0e0;
        border-radius: 8px;

        .top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #f2f2f2;
            border-radius: 8px 8px 0 0;
            height: 57px;
            padding: 0 16px;

            .left,
            .right {
                display: flex;
                align-items: center;
                font-size: 16px;
            }
        }

        .bottom {
            flex: 1;
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            padding: 40px;

            .chat-msg {
                display: flex;
                align-items: start;
                width: 100%;
                gap: 8px;

                .msg {
                    padding: 12px 14px;
                    font-size: 16px;
                }

                &.left {
                    justify-content: start;

                    .msg {
                        background-color: #f2f2f2;
                        border-radius: 8px 0px 8px 8px;
                    }
                }

                &.right {
                    flex-direction: row-reverse;
                    justify-content: end;

                    .msg {
                        display: flex;
                        flex-direction: column;
                        min-width: 574px;
                        background-image: var(--background-lightGolden4);
                        border-radius: 8px 0px 8px 8px;

                        span.tip {
                            color: #666666;
                            font-size: 14px;
                            padding-bottom: 8px;
                            border-bottom: 1px solid #f2f2f2;
                        }

                        span:nth-child(2) {
                            padding-top: 8px;
                        }
                    }
                }

                .avatar {
                    width: 42px;
                    height: 42px;
                    border-radius: 50%;
                    overflow: hidden;

                    img {
                        width: 100%;
                        height: 100%;
                    }
                }
            }
        }
    }
}
</style>