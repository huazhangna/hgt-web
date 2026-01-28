<template>
    <div class="nav-title" :class="{ 'nav-theme-black': $route.meta.theme === 'black' }">
      
        <div class="nav-bar w">
            <div class="left-nav">
                <div class="logo-container">
                    <img src="@/assets/images/和光通35@2x.png" @click="$router.push('/home')" alt="和光通" class="logo">
                </div>
            
                    <div  v-if="timer=='true'">
                        <ReLogin v-model="promptModel"></ReLogin>
                    </div> 
                    <div  v-if="isOtherDeviceLogin=='true'">
                        <Offline v-model="promptModel1"></Offline>
                    </div> 
                <div class="nav-links">
                    <RouterLink to="/home">首页</RouterLink>
                  
 
                    <RouterLink to="/position">职位</RouterLink>
                    <!-- <RouterLink to="/talent">人才</RouterLink> -->
                    <!-- <a v-if="!userStore.userInfo" @click="together">共创</a>
                   <RouterLink v-else to="/together">共创</RouterLink> 
                   <a v-if="!userStore.userInfo" @click="square">广场</a>
                    <RouterLink v-else to="/square">广场</RouterLink> -->
                    <a v-if="!userStore.userInfo" @click="resume">简历</a>
                    <RouterLink v-else to="/user">简历</RouterLink> 
                    <!-- <a v-if="!userStore.userInfo" @click="square">客服</a> -->
                     <RouterLink  to="/counselor">专属顾问</RouterLink>
                </div>
            </div>

            <div class="right-actions">
                <template v-if="!userStore.userInfo" >
                    <span @click="goToEnterpriseLogin">我要招聘</span>
                    <a class="gold-outline-button" @click="login">登录</a>
                </template>
                <template v-else>
                    <span class="notify" @click="openNotify" style="cursor: pointer;">
                        通知
                        <span class="notify" v-if="totalNotifyUnreadCount > 0">
                            {{ totalNotifyUnreadCount > 99 ? '99+' : totalNotifyUnreadCount }}
                        </span>
                    </span>
                    <span class="msg" @click="openHelpChat" style="cursor: pointer;">
                        客服
                        <!-- <a href="JavaScript:;" class="num" v-if="totalUnreadCount > 0">
                            {{ totalUnreadCount > 99 ? '99+' : totalUnreadCount }}
                        </a> -->
                    </span> 
                    <div class="user" @click.stop="userControl = !userControl">
                    
                        <span v-if="userStore.userInfo">{{ userStore.userInfo.nickname || userStore.userInfo.user?.nickname || '用户' }}</span>
                        <span v-else>用户</span>
                        <img 
                            :src="getUserAvatar()" 
                            class="pic"
                            @error="handleAvatarError"
                        >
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
                            <!-- <div class="control-item" @click="$router.push({ path: '/home/my/settings/basic-info' })">
                                <div class="control-item-left">
                                    <img src="@/assets/images/账号与安全 icon@2x.png" class="control-icon dark" />
                                    <img src="@/assets/images/_账号与安全 icon@2x.png" class="control-icon golden" />
                                    <span>基础信息设置</span>
                                </div>
                                <div class="control-item-right">
                                    <img src="@/assets/images/arrow _ chevron_right@2x.png">
                                </div>
                            </div> -->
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
                          <!--   <div class="control-item" @click="$router.push({ path: '/home/privacy' })">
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
                            </div> -->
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
    
    <LoginModel v-if="modelRef==true" @getInfo="getInfo" :status="status" v-model="modelRef"></LoginModel>
    <ChatDrawer v-model="chatRef"></ChatDrawer>
    <NotifyDrawer v-model="notifyRef" @unreadCountChange="handleNotifyUnreadCountChange"></NotifyDrawer>

</template>

<script setup>
import { nextTick, provide, ref, onMounted, onUnmounted, onBeforeUnmount, watch, inject } from 'vue';
import LoginModel from '@/components/LoginModel.vue';
import { useUserStore } from '@/stores/user';
import GeneralModel from '@/components/GeneralModel.vue';
import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router';
import ChatDrawer from '../Other/Chat/ChatDrawer.vue';
import NotifyDrawer from '../Other/Notify/NotifyDrawer.vue';
import ReLogin from '@/components/ReLogin.vue'
import Offline from '@/components/Offline.vue'
import { ElMessage } from 'element-plus';
// chatAPI 已移除，未读消息数量通过WebSocket推送更新
import { GetUserDetailAPI } from '@/apis/user';
import { switchUserTypeAndRedirect } from '@/utils/userTypeSwitch';
import { notifyAPI } from '@/apis/notify';
// 导入默认头像图片
import defaultAvatar from '@/assets/images/头像7_1@2x.png';
import { useFirstLoad } from '@/composables/useFirstLoad'

const { isFirstLoad, loadType } = useFirstLoad()
const modelRef = ref(false) // 登录
const promptModel = ref(false)
const promptModel1 = ref(false)
const chatRef = ref(false) // 聊天
const notifyRef = ref(false) // 通知
const totalUnreadCount = ref(0) // 总未读消息数量
const totalNotifyUnreadCount = ref(0) // 总未读通知数量
const userControl = ref(false)
const emit = defineEmits(['getInfo', 'status'])
const logoutModel = ref(false)
const status = ref(0)

const userInfos = ref({})
const userStore = useUserStore()

const router = useRouter()
const route = useRoute()
const timer = ref('')
const isOtherDeviceLogin = ref('')
if(localStorage.getItem('timer')){
    localStorage.removeItem('timer')
}
timer.value = sessionStorage.getItem('timer') 

console.log('timerr', timer)
if(timer.value==='true' && sessionStorage.getItem('pageClosed')){
    console.log('timer1', timer)
    //userStore.userInfo=null;
    userStore.clearInfo()
    if(sessionStorage.getItem('isOtherDeviceLogin')){
        sessionStorage.removeItem('isOtherDeviceLogin')
    }
  //  router.push({ path: '/home' })
    promptModel.value = true
    console.log("promptModel", promptModel)
}
isOtherDeviceLogin.value = sessionStorage.getItem('isOtherDeviceLogin') 
if(isOtherDeviceLogin.value==='true' && sessionStorage.getItem('pageClosed')){
    console.log('isOtherDeviceLogin', isOtherDeviceLogin)
    //userStore.userInfo=null;
    userStore.clearInfo()
    promptModel1.value = true
    console.log("promptModel", promptModel)
}

// const timers = setTimeout(()=>{
//     userStore.userInfo=null;
//     localStorage.setItem('timer', false)
//     router.push({ path: '/home' })
//     timer.value =  false
    
//   //  location.reload()
//     if(timer.value == false){
//         clearTimeout(timers)
//     }    
// }, 120000)

// if(userStore.userInfo==null){
   
//     promptModel.value = true
// }else{
   
//     promptModel.value = false
// }
// 页面关闭前的处理函数
const handleBeforeUnload = (event) => {
  // 执行一些同步操作，如保存数据
 alert('页面即将关闭');
  
  // 如果需要显示确认对话框，取消注释下面的代码
  // event.preventDefault();
  // event.returnValue = ''; // 浏览器需要这个设置才能显示确认框
};

// 页面关闭时的处理函数
const handleUnload = () => {
  // 执行一些清理操作
  alert('页面已经关闭');
};

// 组件挂载时添加事件监听
onMounted(() => {
  window.addEventListener('beforeunload', handleBeforeUnload);
  window.addEventListener('unload', handleUnload);
});

// 组件卸载时移除事件监听，避免内存泄漏
onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload);
  window.removeEventListener('unload', handleUnload);
});

const { CustormerCtx, openCustormer } = inject('custormer')

// 打开自助客服面板
const openHelpChat = () => {
    openCustormer()
}

//登录
const login = () => {
    status.value = 0
    modelRef.value = true
    if(sessionStorage.getItem('timer')){
        sessionStorage.removeItem('timer')
    }
    emit("status", status)
}

//共创登录
const resume = () => {
    status.value = 2
    modelRef.value = true
    if(sessionStorage.getItem('timer')){
        sessionStorage.removeItem('timer')
    }
    emit("status", status)
}
//广场登录
const square = () => {
    status.value = 3
    modelRef.value = true
    emit("status", status)
}
//登录
const hire = () => {
    status.value = 1
    modelRef.value = true
    if(sessionStorage.getItem('timer')){
        sessionStorage.removeItem('timer')
    }
    emit("status", status)
}

// 跳转到企业端登录页面（打开登录弹窗并自动选择"我要招人"）
const goToEnterpriseLogin = () => {
    status.value = 1  // 设置status为1，登录弹窗会自动选择"我要招人"
    modelRef.value = true  // 打开登录弹窗
    if(sessionStorage.getItem('timer')){
        sessionStorage.removeItem('timer')
    }
    emit("status", status)
}
// 注意：未读消息数量通过WebSocket推送更新，不再主动调用API
// 避免重复请求，减少服务器压力

const chats = (e) => {
        console.log("获取聊天信息", e)
}

//个人信息
const getInfo = (e) => {
  //  userStore = useUserStore()
   // userStore.value.userInfo = e.userInfo
   userInfos.value = e.userInfo
  
}

// 打开聊天抽屉
const openChat = () => {
    console.log('点击消息按钮，打开聊天抽屉');
    chatRef.value = true;
};

// 打开通知抽屉
const openNotify = () => {
    console.log('点击通知按钮，打开通知抽屉', { notifyRef: notifyRef.value, userInfo: userStore.userInfo });
    if (!userStore.userInfo) {
        ElMessage.warning('请先登录');
        return;
    }
    notifyRef.value = true;
};

// 处理通知未读数量变化
const handleNotifyUnreadCountChange = (count) => {
    console.log('通知未读数量变化:', count);
    totalNotifyUnreadCount.value = count;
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
              sessionStorage.removeItem('timer')
            }
            emit("getInfo", userStore)
          });
}

// 切换到企业端页面（当前窗口）
const gotoEnterprise = async () => {
    // 根据当前用户类型判断要切换到的类型
    const currentUserType = userStore.userInfo?.userType || userStore.userInfo?.user?.userType;
    const targetUserType = currentUserType === 'recruiter' ? 'jobseeker' : 'recruiter';
    
    // 如果已经是目标类型，直接跳转
    if (currentUserType === 'recruiter') {
        await router.push('/compsystem');
        return;
    }
    
    // 使用统一的切换函数
    await switchUserTypeAndRedirect(targetUserType, {
        redirectPath: '/compsystem',
        reload: true, // 刷新页面以确保权限生效
        router: router // 传入 router 实例
    });
}

const gotoUser = () => {
    const _route = router.resolve({ path: '/home/my/hunting' })
    window.open(_route.href, '_blank')
}

// 获取用户头像
const getUserAvatar = () => {
    try {
        const avatar = userStore.userInfo?.avatar || userStore.userInfo?.user?.avatar
        if (avatar && typeof avatar === 'string' && avatar.trim() !== '') {
            return avatar
        }
        // 返回默认头像路径
        return defaultAvatar
    } catch (error) {
        console.error('获取用户头像失败:', error)
        return defaultAvatar
    }
}

// 头像加载失败时的处理
const handleAvatarError = (event) => {
    // 如果头像加载失败，使用默认头像
    if (event && event.target) {
        event.target.src = defaultAvatar
    }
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

// 监听全局未读消息数量变化事件（来自WebSocket推送或App.vue）
const handleUnreadCountUpdate = (event) => {
    console.log('Universal - 收到未读消息数量更新事件:', event.detail);
    totalUnreadCount.value = event.detail.count || 0;
};

// 将角色类型映射到客户端类型（必须在所有使用之前定义）
const mapRoleToClientType = (roleType) => {
    if (!roleType) return null;
    const role = roleType.toUpperCase();
    // JOBSEEKER -> JOBSEEKER
    if (role === 'JOBSEEKER' || role === 'ROLE_JOBSEEKER') {
        return 'JOBSEEKER';
    }
    // RECRUITER -> RECRUITER
    if (role === 'RECRUITER' || role === 'ROLE_RECRUITER') {
        return 'RECRUITER';
    }
    // ADMIN, CONSULTANT, SUPPORT -> ADMIN
    if (role === 'ADMIN' || role === 'ROLE_ADMIN' ||
        role === 'CONSULTANT' || role === 'ROLE_CONSULTANT' ||
        role === 'SUPPORT' || role === 'ROLE_SUPPORT') {
        return 'ADMIN';
    }
    return null;
};

// 获取通知未读数量
const fetchNotifyUnreadCount = async () => {
    if (!userStore.userInfo) return;
    
    const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id;
    if (!userId) return;

    try {
        // 获取当前角色类型，映射到客户端类型
        const roleType = userStore.currentRole || 
                        userStore.userInfo?.currentRole || 
                        userStore.userInfo?.user?.currentRole;
        const clientType = mapRoleToClientType(roleType);
        const res = await notifyAPI.getUnreadCount(userId, clientType);
        if (res.code === 200) {
            totalNotifyUnreadCount.value = res.data || 0;
        }
    } catch (error) {
        console.error('获取通知未读数量失败:', error);
    }
};

// 通知未读数量定时器
let notifyInterval = null;

// 监听角色变化，刷新通知未读数量（通过客户端类型映射）
watch(() => userStore.currentRole, (newRole, oldRole) => {
    if (newRole !== oldRole && userStore.userInfo) {
        const oldClientType = mapRoleToClientType(oldRole);
        const newClientType = mapRoleToClientType(newRole);
        console.log('角色切换，刷新通知未读数量:', { oldRole, newRole, oldClientType, newClientType });
        fetchNotifyUnreadCount();
    }
});

// 组件挂载时监听全局未读消息数量变化事件
// 不再主动调用API，避免重复请求，依赖WebSocket推送和App.vue的统一管理
onMounted(() => {
    // 监听全局未读消息数量变化事件
    window.addEventListener('unreadCountUpdate', handleUnreadCountUpdate);
    
    // 如果用户已登录，获取通知未读数量
    if (userStore.userInfo) {
        fetchNotifyUnreadCount();
        // 定时刷新通知未读数量（每30秒）
        notifyInterval = setInterval(() => {
            if (userStore.userInfo) {
                fetchNotifyUnreadCount();
            } else {
                clearInterval(notifyInterval);
                notifyInterval = null;
            }
        }, 30000);
    }
});

// 组件卸载时清理事件监听和定时器
onUnmounted(() => {
    window.removeEventListener('unreadCountUpdate', handleUnreadCountUpdate);
    if (notifyInterval) {
        clearInterval(notifyInterval);
        notifyInterval = null;
    }
});
//onMounted(()=>{
//     const isFirstVisit = !localStorage.getItem('hasVisited')
//     console.log("isFirstVisit", isFirstVisit)
// })
onMounted(() => {
    console.log('sessionStarted',sessionStorage.getItem('sessionStarted'))
    if(sessionStorage.getItem('sessionStarted') && !sessionStorage.getItem('pageClosed')){
        if(sessionStorage.getItem('timer')){
            sessionStorage.removeItem('timer')
        }
    }
  // 直接添加 beforeunload 事件监听
//   window.addEventListener('beforeunload', () => {
//     sessionStorage.setItem('websiteWasClosed', 'true')
//   })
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
