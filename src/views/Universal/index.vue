<template>
    <div class="nav-title" :class="{ 'nav-theme-black': $route.meta.theme === 'black' }">
        <div class="nav-bar w">
            <div class="left-nav">
                <div class="logo-container">
                    <img src="@/assets/images/和光通35@2x.png" @click="$router.push('/home')" alt="和光通" class="logo">
                </div>
                <div class="nav-links">
                    <RouterLink to="/home">首页</RouterLink>
                    <RouterLink to="/position">职位</RouterLink>
                    <!-- <RouterLink to="/talent">人才</RouterLink> -->
                    <RouterLink to="/together">共创</RouterLink>
                    <RouterLink to="/square">广场</RouterLink>
                </div>
            </div>
            <div class="right-actions">
                <template v-if="!userStore.userInfo">
                    <span>我要招聘</span>
                    <a class="gold-outline-button" @click="modelRef = true">登录/注册</a>
                </template>
                <template v-else>
                    <span class="msg" @click="openChat" style="cursor: pointer;">
                        消息
                        <a href="JavaScript:;" class="num" v-if="totalUnreadCount > 0">
                            {{ totalUnreadCount > 99 ? '99+' : totalUnreadCount }}
                        </a>
                    </span>
                    <div class="user" @click.stop="userControl = !userControl">
                    
                        <span v-if="userStore.userInfo">{{ userStore.userInfo.nickname || userStore.userInfo.user.nickname }}</span>
                        <span v-else>{{ userStore.userInfo.nickname }}</span>
                        <img src="@/assets/images/头像7_1@2x.png" class="pic">
                        <div class="user-control-bar" v-show="userControl" v-click-outside="() => userControl = false">
                            <div class="control-item" @click="gotoUser">
                                <div class="control-item-left">
                                    <img src="@/assets/images/_个人中心icon hover@2x.png" class="control-icon dark" />
                                    <img src="@/assets/images/个人中心icon hover@2x.png" class="control-icon golden" />
                                    <span>个人中心</span>
                                </div>
                                <div class="control-item-right">
                                    <img src="@/assets/images/arrow _ chevron_right@2x.png">
                                </div>
                            </div>
                            <div class="control-item" @click="$router.push({ path: '/user' })">
                                <div class="control-item-left">
                                    <img src="@/assets/images/我的简历 icon@2x.png" class="control-icon dark" />
                                    <img src="@/assets/images/我的简历 icon@2x.png" class="control-icon golden" />
                                    <span>我的简历</span>
                                </div>
                                <div class="control-item-right">
                                    <img src="@/assets/images/arrow _ chevron_right@2x.png">
                                </div>
                            </div>
                            <div class="control-item" @click="$router.push({ path: '/home/safety' })">
                                <div class="control-item-left">
                                    <img src="@/assets/images/账号与安全 icon@2x.png" class="control-icon dark" />
                                    <img src="@/assets/images/_账号与安全 icon@2x.png" class="control-icon golden" />
                                    <span>账号与安全</span>
                                </div>
                                <div class="control-item-right">
                                    <img src="@/assets/images/arrow _ chevron_right@2x.png">
                                </div>
                            </div>
                            <div class="control-item" @click="$router.push({ path: '/home/privacy' })">
                                <div class="control-item-left">
                                    <img src="@/assets/images/隐私保护 icon@2x.png" class="control-icon dark" />
                                    <img src="@/assets/images/_隐私保护 icon@2x.png" class="control-icon golden" />
                                    <span>隐私保护</span>
                                </div>
                                <div class="control-item-right">
                                    <img src="@/assets/images/arrow _ chevron_right@2x.png">
                                </div>
                            </div>
                            <div class="control-item" @click="$router.push({ path: '/home/notice' })">
                                <div class="control-item-left">
                                    <img src="@/assets/images/消息通知 icon@2x.png" class="control-icon dark" />
                                    <img src="@/assets/images/_消息通知 icon@2x.png" class="control-icon golden" />
                                    <span>消息通知</span>
                                </div>
                                <div class="control-item-right">
                                    <img src="@/assets/images/arrow _ chevron_right@2x.png">
                                </div>
                            </div>
                            <div class="control-item" @click="gotoEnterprise">
                                <div class="control-item-left">
                                    <img src="@/assets/images/切换为招聘者 icon@2x.png" class="control-icon dark" />
                                    <img src="@/assets/images/_切换为招聘者 icon@2x.png" class="control-icon golden" />
                                    <span>切换为招聘者</span>
                                </div>
                            </div>
                            <div class="control-item" @click="logout">
                                <div class="control-item-left">
                                    <img src="@/assets/images/退出登录 icon@2x.png" class="control-icon dark" />
                                    <img src="@/assets/images/_退出登录 icon@2x.png" class="control-icon golden" />
                                    <span class="exit">退出登录</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </div>
    <div class="router-content" ref="content">
        <RouterView></RouterView>
    </div>
    <GeneralModel v-model="logoutModel">
        <template #default>
            <div style="text-align: center;display: flex;flex-direction: column;align-items: center;gap: 20px;">
                <button @click="logout" style="height: 30px;width: 100px;">测试登出按钮</button>
                <button @click="gotoEnterprise" style="height: 30px;width: 100px;">前往企业端</button>
                <button @click="gotoUser" style="height: 30px;width: 100px;">前往个人信息</button>
            </div>
        </template>
    </GeneralModel>
    <LoginModel @getInfo="getInfo" v-model="modelRef"></LoginModel>
    <ChatDrawer v-model="chatRef"></ChatDrawer>

</template>

<script setup>
import { nextTick, provide, ref, onMounted, onUnmounted } from 'vue';
import LoginModel from '@/components/LoginModel.vue';
import { useUserStore } from '@/stores/user';
import GeneralModel from '@/components/GeneralModel.vue';
import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router';
import ChatDrawer from '../Other/Chat/ChatDrawer.vue';
import { chatAPI } from '@/apis/chat';
import { changeUserRole, GetUserDetailAPI } from '@/apis/user';
import { ElMessage, ElLoading } from 'element-plus';

const modelRef = ref(false) // 登录
const chatRef = ref(false) // 聊天
const totalUnreadCount = ref(0) // 总未读消息数量
const userControl = ref(false)
const emit = defineEmits(['getInfo'])
const logoutModel = ref(false)
const userInfos = ref({})
const userStore = useUserStore()

const router = useRouter()
const route = useRoute()

// 获取未读消息数量
const getUnreadCount = async () => {
    if (!userStore.userInfo) {
        totalUnreadCount.value = 0;
        return;
    }

    try {
        const response = await chatAPI.getUnreadCount();
        totalUnreadCount.value = response.data || 0;
        console.log('Universal - 获取未读消息数量:', totalUnreadCount.value);
    } catch (error) {
        console.error('Universal - 获取未读消息数量失败:', error);
        totalUnreadCount.value = 0;
    }
};

const chats = (e) => {
        console.log("获取聊天信息", e)
}

//个人信息
const getInfo = (e) => {
  //  userStore = useUserStore()
   // userStore.value.userInfo = e.userInfo
   userInfos.value = e.userInfo
  
    console.log(userInfos, userStore,  e.userInfo, e.userInfo.value)
}

// 打开聊天抽屉
const openChat = () => {
    console.log('点击消息按钮，打开聊天抽屉');
    chatRef.value = true;
};

// 模拟登出
const logout = () => {
    userStore.clearInfo()
    logoutModel.value = false
    router.push({
            path: '/home',
            query: {
              ...route.query,
              refresh: Math.random().toString(36).substring(7)
            }
          }).then(() => {
            if (route.query.refresh) {
              const query = { ...route.query };
              delete query.refresh;
              router.replace({ ...route, query });
            }
            emit("getInfo", userStore)
          });
}

// 新窗口打开企业端页面
const gotoEnterprise = async () => {
    // 根据当前用户类型判断要切换到的类型
    const currentUserType = userStore.userInfo?.userType || userStore.userInfo?.user?.userType;
    const targetUserType = currentUserType === 'recruiter' ? 'jobseeker' : 'recruiter';
    
    // 如果已经是目标类型，直接跳转
    if (currentUserType === 'recruiter') {
        const _route = router.resolve({ path: '/compsystem' });
        window.open(_route.href, '_blank');
        return;
    }
    
    // 调用后端接口切换用户身份
    let loadingInstance = null;
    try {
        // 显示加载提示
        loadingInstance = ElLoading.service({
            lock: true,
            text: '正在切换用户类型...',
            background: 'rgba(0, 0, 0, 0.7)'
        });
        
        const response = await changeUserRole(targetUserType);
        
        // 切换成功后，重新获取用户信息以获取最新的角色和权限
        try {
            const userInfoResponse = await GetUserDetailAPI();
            if (userInfoResponse?.data) {
                userStore.setInfo(userInfoResponse.data);
            }
        } catch (infoError) {
            console.warn('Universal - 获取用户信息失败，使用接口返回的数据:', infoError);
            // 如果获取用户信息失败，至少更新用户类型
            if (response?.data) {
                userStore.setInfo(response.data);
            }
        }
        
        // 关闭加载提示
        if (loadingInstance) {
            loadingInstance.close();
        }
        
        ElMessage.success('用户类型切换成功');
        
        // 切换成功后打开企业端页面
        const _route = router.resolve({ path: '/compsystem' });
        window.open(_route.href, '_blank');
    } catch (error) {
        // 关闭加载提示
        if (loadingInstance) {
            loadingInstance.close();
        }
        
        const errorMessage = error?.response?.data?.message || error?.message || '切换用户身份失败，请稍后重试';
        ElMessage.error(errorMessage);
        console.error('Universal - 切换用户身份失败:', error);
    }
}

const gotoUser = () => {
    const _route = router.resolve({ path: '/home/my' })
    window.open(_route.href, '_blank')
}

// 实现子页面开启登录窗口
provide('loginCtx', {
    modelRef, openLogin: () => {
        modelRef.value = true
    }
})
// 实现子页面开启聊天窗口
provide('chatCtx', {
    chatRef, openChat: () => {
        chatRef.value = true
    }
})

// 监听全局未读消息数量变化事件
const handleUnreadCountUpdate = (event) => {
    console.log('Universal - 收到未读消息数量更新事件:', event.detail);
    totalUnreadCount.value = event.detail.count || 0;
};

// 组件挂载时获取未读消息数量
onMounted(() => {
    getUnreadCount();
    // 监听全局未读消息数量变化事件
    window.addEventListener('unreadCountUpdate', handleUnreadCountUpdate);
});

// 组件卸载时清理事件监听
onUnmounted(() => {
    window.removeEventListener('unreadCountUpdate', handleUnreadCountUpdate);
});

// 路由切换更新回调
const content = ref(null)
onBeforeRouteUpdate(async (to) => {
    nextTick(() => {
        content.value.scrollTo(0, 0)
    })
})
</script>

<style lang="scss" scoped>
.nav-title {
    user-select: none;
    width: 100%;
    height: 64px;
    background-color: #fff;

    .nav-bar {
        height: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .left-nav {
            display: flex;
            align-items: center;
            height: 100%;

            .logo-container {
                height: 42px;
                width: 124px;
                margin-right: 90px;

                img {
                    width: 100%;
                    height: 100%;
                }
            }
        }

        .nav-links {
            a {
                display: inline-block;
                padding: 0 5px;
                line-height: 64px;
                height: 64px;
                font-size: 20px;
                font-family: "PingFang SC", "PingFang SC-400";
                font-weight: 400;
                text-align: left;
                color: #666666;
                margin: 0 20px;

                &.router-link-active {
                    position: relative;
                    background: var(--background-golden);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;

                    &::after {
                        position: absolute;
                        display: block;
                        content: '';
                        bottom: 0;
                        left: 0;
                        width: 100%;
                        height: 3px;
                        border-radius: 3px;
                        background-color: #b58542;
                    }
                }
            }
        }

        .right-actions {
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            font-weight: 400;
            text-align: left;
            color: #666666;
            gap: 40px;

            span.msg {
                a {
                    font-size: 18px;
                    display: inline-block;
                    color: #fff;
                    padding: 1px 8px;
                    background: #ed5959;
                    border-radius: 34px;
                }
            }

            .user {
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;

                img.pic {
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
                }

                .user-control-bar {
                    position: absolute;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    padding: 10px 0;
                    font-size: 18px;
                    z-index: 9999;
                    top: 60px;
                    right: 0;
                    width: 240px;
                    overflow: hidden;
                    background-color: rgba(255, 255, 255, 0.70);
                    backdrop-filter: blur(12px);
                    border-radius: 12px;
                    box-shadow: 1px 4px 17px 5px rgba(0, 0, 0, 0.05);

                    .control-item {
                        display: flex;
                        justify-content: space-between;
                        padding: 0 22px;
                        align-items: center;
                        height: 42px;

                        &:hover {
                            .control-item-left {
                                img.control-icon {
                                    &.dark {
                                        display: none;
                                    }

                                    &.golden {
                                        display: block;
                                    }
                                }

                                span,
                                span.exit {
                                    font-weight: 800;
                                    color: transparent !important;
                                    background-clip: text;
                                    -webkit-background-clip: text;
                                    background-image: var(--background-golden);
                                }
                            }
                        }

                        .control-item-left {
                            display: flex;
                            align-items: center;
                            gap: 4px;

                            img.control-icon {
                                width: 18px;
                                height: 18px;

                                &.dark {
                                    display: block;
                                }

                                &.golden {
                                    display: none;
                                }
                            }

                            span {
                                font-size: 16px;
                                color: #000 !important;

                                &.exit {
                                    color: #9E9E9E !important;
                                }
                            }
                        }

                        .control-item-right {
                            img {
                                width: 20px;
                                height: 20px;
                            }
                        }
                    }
                }
            }

        }

        .gold-outline-button {
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 18px;
            color: #fff;
            width: 120px;
            height: 45px;
            background-image: linear-gradient(90deg, #b58542, #dfbd81 100%);
            border-radius: 45px;
            &:hover{
                opacity: 0.9;
            }
        }
    }
}

.router-content {
    box-sizing: border-box;
    width: 100vw;
    overflow: auto;
    height: calc(100vh - 64px);
}

.router-content::-webkit-scrollbar {
    display: none;
}
</style>
