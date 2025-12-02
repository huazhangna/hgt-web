<template>
    <div class="base-exp-box">
        <div class="menu-box">
            <el-menu :default-active="activeIndex" class="custom-menu" background-color="#fff" text-color="#333"
                active-text-color="#b58542" router>
                <el-menu-item index="/compsystem/square">
                    <span>广场主页</span>
                </el-menu-item>
                <el-sub-menu index="/compsystem/square/sub">
                    <template #title>
                        <span>发布管理</span>
                    </template>
                    <el-menu-item index="/compsystem/square/sub"><span>作品管理</span></el-menu-item>
<!--                    <el-menu-item index="/compsystem/square/sub/comment"><span>评论管理</span></el-menu-item>-->
<!--                    <el-menu-item index="/compsystem/square/sub/like"><span>点赞管理</span></el-menu-item>-->
                </el-sub-menu>

                <!-- <el-menu-item index="/compsystem/square/data">
                    <span>数据中心</span>
                </el-menu-item> -->

                <el-menu-item index="/compsystem/square/favorites">
                    <span>我的收藏</span>
                </el-menu-item>

                <el-menu-item index="/compsystem/square/following">
                    <span>我的关注</span>
                </el-menu-item>

                <!-- <el-menu-item index="/compsystem/square/support">
                    <span>客服帮助</span>
                </el-menu-item> -->

                <el-menu-item index="/compsystem/square/settings">
                    <span>设 置</span>
                </el-menu-item>
            </el-menu>
        </div>
        <div class="router-exp-box">
            <router-view></router-view>
        </div>
        
        <!-- 聊天窗口 -->
        <ChatDrawer v-model="chatRef" :isHRMode="true"></ChatDrawer>
    </div>
</template>

<script setup>
import { ref, onMounted, provide, inject } from 'vue'
import { useRoute } from 'vue-router'
import ChatDrawer from '@/views/Other/Chat/ChatDrawer.vue'

const route = useRoute()
const activeIndex = ref('/square')

// 尝试从父级获取 chatCtx，如果没有则创建一个
const parentChatCtx = inject('chatCtx', null)
const chatRef = ref(false)

// 提供 chatCtx 给子组件
provide('chatCtx', parentChatCtx || {
    chatRef,
    openChat: () => {
        chatRef.value = true
        console.log('📞 [企业端-打开聊天窗口]')
    }
})

// 根据当前路由设置激活状态
onMounted(() => {
    activeIndex.value = route.path
})

// 监听路由变化
import { watch } from 'vue'
watch(() => route.path, (newPath) => {
    activeIndex.value = newPath
})
</script>

<style lang="scss" scoped>
.base-exp-box {
    display: flex;
    height: 100%;
    overflow: auto;

    background-color: #fff;

    .menu-box {
        display: flex;
        flex-shrink: 0;
        padding: 10px 8px;
        padding-left: 21px;
        flex-direction: column;
        width: 140px;
        height: 100%;

        .custom-menu {
            display: flex;
            flex-direction: column;
            gap: 20px;
            width: 100%;
            border: none;

            .el-menu-item {
                height: 44px;
                line-height: 44px;
                display: flex;
                align-items: center;
                margin: 0;
                border-radius: 8px;
                transition: all 0.3s ease;

                &:hover {
                    background-color: #f5f5f5;
                }

                span {
                    font-size: 16px;
                }
            }

            .el-sub-menu {
                .el-sub-menu__title {
                    height: 44px;
                    line-height: 44px;
                    display: flex;
                    align-items: center;
                    padding: 0 16px;
                    margin: 0;
                    border-radius: 8px;
                    transition: all 0.3s ease;

                    &:hover {
                        background-color: #f5f5f5;
                    }

                    span {
                        font-size: 16px;
                    }
                }

                .el-menu-item {
                    height: 36px;
                    line-height: 36px;
                    padding-left: 32px !important;
                    min-width: auto;
                    margin: 8px 0;

                    span {
                        font-size: 16px;
                    }

                    &:hover {
                        background-color: #f8f8f8;
                    }

                    &.is-active {
                        color: #4e4e4e;
                        background-image: var(--background-lightGolden3);

                        span {
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                        }
                    }
                }
            }
        }
    }

    .router-exp-box {
        flex: 1;
        flex-shrink: 0;
        overflow: auto;
        height: 100%;
        background: #f5f6fa;
        border-radius: 24px 0px 0px 0px;
    }
}

:deep(.el-menu) {
    flex-direction: column;
}

:deep(.el-sub-menu .el-menu) {
    background-color: #fff;
    border: none;
}

:deep(.el-sub-menu__icon-arrow) {
    transform: translateX(10px) !important;
    /* 向右偏移4px */
    margin-left: 4px;
}

:deep(.is-opened .el-sub-menu__icon-arrow) {
    transform: translateX(10px) rotate(-180deg) !important;
    /* 向右偏移4px */
    margin-left: 4px;
}
</style>
