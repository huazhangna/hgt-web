<template>
    <div class="base-content">
        <div class="left">
            <div class="search-box">
                <img src="@/assets/images/搜索 icon@2x.png" alt="" class="search-icon">
                <input type="text" placeholder="搜索30天内的联系人">
            </div>
            <div class="tags">
                <div class="tag"><span>全部</span></div>
                <div class="tag unread"><span>未读</span><span>[99+]</span>
                </div>
                <div class="tag"><span>新招呼</span></div>
                <div class="tag"><span>沟通中</span></div>
                <div class="tag"><img src="@/assets/images/更多_icon@2x.png" class="more"></div>
            </div>
            <div class="users-box">
                <UserItem v-for="(item, index) in 22" :select="selectUser == index" @click="selectUser = index"></UserItem>
            </div>
        </div>
        <div class="right">

        </div>
    </div>
</template>

<script setup>
import UserItem from './components/UserItem.vue';
import { ref } from 'vue';

const selectUser = ref(0)
const closeFn = () => {
    const openDrawer = defineModel()
}
</script>

<style lang="scss" scoped>
.base-content {
    display: flex;
    width: 100%;
    height: 100%;


    .left {
        flex: 1;
        display: flex;
        height: 100%;
        flex-shrink: 0;
        flex-direction: column;
        background-color: #fff;

        .search-box {
            position: relative;
            display: flex;
            padding: 24px;

            img.search-icon {
                position: absolute;
                width: 20px;
                height: 20px;
                left: 40px;
                top: 50%;
                transform: translateY(-50%);
            }

            input[type="text"] {
                box-sizing: border-box;
                font-size: 14px;
                width: 100%;
                height: 45px;
                padding: 12px;
                padding-left: 48px;
                border: none;
                outline: none;
                border-radius: 4px;
                background: #f7f8fa;
            }
        }

        .tags {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 0 23px;



            .tag {
                position: relative;
                display: flex;
                height: 30px;
                padding: 4px 10px;
                background: #f0f0f0;
                border-radius: 4px;

                img.more {
                    width: 20px;
                    height: 20px;
                }

                span {
                    font-size: 16px;
                }

                &.unread::after {
                    position: absolute;
                    display: block;
                    content: '';
                    top: -2px;
                    right: -2px;
                    height: 8px;
                    width: 8px;
                    background-color: #FF383C;
                    border-radius: 50%;
                }
            }
        }

        .users-box {
            flex: 1;
            width: 100%;
            display: flex;
            flex-direction: column;
            overflow: auto;
            flex-shrink: 0;
            gap: 12px;
            padding: 26px 12px;


        }
    }

    .right {
        flex: 2;
        flex-shrink: 0;
        height: 100%;
        background: #f7f8fa;
    }
}
</style>