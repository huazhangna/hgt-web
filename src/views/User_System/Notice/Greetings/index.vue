<template>
    <div class="greetings-box">
        <div class="top-title">
            <h3>常用语</h3>
            <div class="btn">
                <img src="@/assets/images/添加常用语  icon@2x.png" class="icon" />
                <span>添加常用语</span>
            </div>
        </div>
        <div class="greetings-list">
            <div class="item" v-for="(item, index) in messageList" :key="index">
                <span class="text">{{ item }}</span>
                <div class="btn-box">
                    <div class="btn">
                        <span>编辑</span>
                    </div>
                    <div class="btn">
                        <span>删除</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getGreetingList } from '@/apis/greeting';
const messageList = ref([])
onMounted(()=>{
    getGreetingLists()
})
const getGreetingLists = async() => {
    const res = await getGreetingList()
    console.log("问候语", res)
}
// const messageList = ref([
//     '您好！很高兴认识您',
//     '早上好！祝您有美好的一天',
//     '下午好！希望您工作顺利',
//     '晚上好！忙碌一天辛苦了',
//     '嗨！最近怎么样？',
//     'Hello！很高兴与您联系',
//     '您好，我是[姓名]，很高兴认识您',
//     '您好！期待与您的合作',
//     'Hi there！有什么我可以帮助您的吗？',
//     '您好！在吗?',
//     '早上好！新的一天充满机会',
//     '下午好！希望您一切顺利',
//     '晚上好！放松一下，明天会更好',
//     '您好！感谢您的关注和支持',
//     '嗨！很高兴与您交流'
// ])

</script>

<style lang="scss" scoped>
.greetings-box {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 27px;
    padding: 28px 32px;
    padding-right: 0;

    .top-title {
        margin-right: 32px;
        flex-shrink: 0;
        display: flex;
        justify-content: space-between;
        align-items: center;

        h3 {
            font-size: 24px;
            font-weight: 400;
        }

        .btn {
            display: flex;
            align-items: center;
            justify-content: center;
            background-image: var(--background-lightGolden3);
            padding: 8px 24px;
            border-radius: 4px;

            img.icon {
                width: 20px;
                height: 20px;
            }

            span {
                font-weight: 800;
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                background-image: var(--background-golden);
                font-size: 14px;
            }
        }
    }

    .greetings-list {
        flex-shrink: 0;
        padding-right: 32px;
        flex: 1;
        overflow: auto;
        display: flex;
        flex-direction: column;

        .item {
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid #F2F2F2;
            border-bottom-color: transparent;
            height: 70px;
            padding: 0 16px;

            &:last-child {
                border-bottom-color: #F2F2F2;
            }

            &:hover {
                background-color: #fcfaf7;
            }

            span.text {
                font-size: 16px;
            }

            .btn-box {
                display: flex;
                gap: 16px;

                .btn {

                    padding: 8px 16px;
                    border-radius: 8px;

                    &:hover {
                        background-image: var(--background-lightGolden3);

                        span {
                            font-weight: 800;
                            color: transparent;
                            background-clip: text;
                            -webkit-background-clip: text;
                            background-image: var(--background-golden);
                        }
                    }

                    span {
                        font-size: 16px;
                    }
                }
            }
        }
    }
}
</style>