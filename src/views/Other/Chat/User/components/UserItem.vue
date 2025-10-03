<template>
    <div class="user" :class="{ select: select }">
        <div class="user-pic">
            <img src="https://foruda.gitee.com/avatar/1677158053675527853/8997850_smmcat_1647827708.png!avatar200">
        </div>
        <div class="user-info">
            <div class="sub">
                <div class="user-detail">
                    <div class="username">王先生</div>
                    <div class="for">清宇科技 | CEO</div>
                </div>
                <div class="time">9:30</div>
            </div>
            <div class="msg-box">
                <div class="msg">你现在上班了没有呀？如没有呀？如没有呀？？如没有呀？？如没有呀？如</div>
                <div class="num">3</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { getChatAPI } from '@/apis/chat'
import { useUserStore } from '@/stores/user';

const userStore = useUserStore()
const props = defineProps({
    select: { typeof: Boolean, default: false }
})

 const getChatList = () => {
    console.log("useUserStore:", userStore.userInfo)
    getChatAPI(userStore.userInfo.id).then((res)=>{
        console.log("列表", res)
    }).catch((err)=>{
        
    })
}

onMounted(()=>{
   
    
   // getChatList();
})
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