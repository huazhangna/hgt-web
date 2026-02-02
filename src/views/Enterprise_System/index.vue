<!-- 企业端后台 访问根页面 -->
<template>
    <div class="enterprise-content">
        <div class="nav-enterprise-title" :class="{ 'nav-theme-black': $route.meta.theme === 'black' }">
            <div class="nav-bar">
                <div class="logo-container">
                    <img src="@/assets/images/和光通35@2x.png"  alt="和光通" class="logo">
                </div>
             
                <div class="nav-links">
                    <RouterLink class="item home" to="/compsystem/home">
                        <span>首页</span>
                    </RouterLink>
                    <a class="item position" @click="gotoPosition"
                        :class="{ 'router-link-exact-active': $route.path.split('/')[2]?.includes('position') }">
                        <span>职位管理</span>
                    </a>
                    <a class="item create" @click="createPosition"
                    :class="{ 'router-link-exact-active': $route.path.split('/')[2]?.includes('position/Create') }">
                    <span>发布岗位</span>
                </a>                    <a class="item expert" @click="gotoExpert"
                    :class="{ 'router-link-exact-active': $route.path.split('/')[2]?.includes('expert') }">
                        <span>搜索人才</span>
                    </a>
                    <a class="item dialogue" @click="gotoCounselor"
                    :class="{ 'router-link-exact-active': $route.path.split('/')[2]?.includes('counselor') }">
                        <span>专属顾问</span>
                    
                    </a>   
                    <div style="padding-top: 200px;" @click="gotoHelp">
                        <a class="item dialogue" style="color:#fff !important"
                        :class="{ 'router-link-exact-active': $route.path.split('/')[2]?.includes('counselor') }">
                            <span>使用帮助</span>
                        
                        </a>                         
                    </div>
                   
                    <!-- <a class="item dialogue" @click="gotoDialogue">
                        <span>正在沟通</span>
                    
                    </a> -->
                    <!-- <a class="item together" @click="gotoTogether"
                    :class="{ 'router-link-exact-active': $route.path.split('/')[2]?.includes('together') }">
                        <span>我的客服</span>
                    </a> -->
                    <!-- <a class="item square" @click="gotoSquare">
                        <span>经验广场</span>
                    </a> -->
                    <!-- <RouterLink class="item management" to="/compsystem/management">
                        <span>公司管理</span>
                    </RouterLink> -->
                </div>
            </div>
        </div>
        <div class="content">
            <div class="nav-enterprise-bar">
                <div class="now_path" @click="() => $route.path.split('/').length > 3 ? $router.back() : null">
                    <img v-show="$route.path.split('/').length > 3" src="@/assets/images/前 icon@2x.png" class="left"> {{
                        routeName }}
                </div>
                <div class="control">
                    <div class="notify" @click="openNotify" style="cursor: pointer;">
                        通知
                        <a href="JavaScript:;" class="num" v-if="totalNotifyUnreadCount > 0">
                            {{ totalNotifyUnreadCount > 99 ? '99+' : totalNotifyUnreadCount }}
                        </a>
                    </div>
                    <!-- <div class="message" @click="handleMessageClick" style="cursor: pointer;">
                        <span>消息</span>
                        <span class="num" v-if="totalUnreadCount && totalUnreadCount > 0">
                            {{ totalUnreadCount > 99 ? '99+' : totalUnreadCount }}
                        </span>
                    </div> -->
                    <!-- <div class="interview">
                        <span>面试</span>
                    </div> -->
                    <div class="myCustomer" @click="handleCustomerServiceClick" style="cursor: pointer;">
                        我的客服
                    </div>
                    <div class="userBox" @click.stop="openUserFn = !openUserFn">
                        <span>{{userInfo?.nickname || userInfo?.username || '用户'}}</span>
                        <div class="pic">
                            <img 
                                :src="userInfo?.avatar || defaultAvatar" 
                                class="picImg"
                                @error="handleAvatarError"
                            >
                        </div>
                        <div class="show-user-detail" v-show="openUserFn" @click.stop
                            v-click-outside="() => openUserFn = false">
                            <div class="show-top">
                                <img 
                                    :src="userInfo?.avatar || defaultAvatar" 
                                    class="show-pic"
                                    @error="handleAvatarError"
                                >
                                <div class="show-user">
                                    <h3>{{userInfo.nickname}}</h3>
                                    <span>{{userInfo.hrTitle}}</span>
                                </div>
                            </div>
                            <div class="show-content">
                                <!-- <div class="item">
                                    <div class="menu-text">
                                        <img src="@/assets/images/个人中心 icon@2x.png" class="menu-icon">
                                        个人中心
                                    </div>
                                    <img src="@/assets/images/后@2x.png" class="goto">
                                </div> -->
                                <div class="item" @click="gotoHomes">
                                    <div class="menu-text">
                                        <img src="@/assets/images/公司主页1 icon@2x.png" class="menu-icon">
                                        公司主页
                                    </div>
                                    <img src="@/assets/images/后@2x.png" class="goto">
                                </div>
                                <div class="item">
                                    <div class="menu-text"
                                        @click="(openUserFn = false) || $router.push('/compsystem/home/setting')">
                                        <img src="@/assets/images/我的设置 icon@2x.png" class="menu-icon">
                                        我的设置
                                    </div>
                                    <img src="@/assets/images/后@2x.png" class="goto">
                                </div>
                                <div class="item">
                                    <div class="menu-text logout" @click="logoutFn">
                                        <img src="@/assets/images/退出登录 icon@2x.png" class="menu-icon">
                                        退出登录
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="router-content">
                <RouterView></RouterView>
                <!-- <div style="margin-top: 12px;">
                  <FooterView></FooterView>  
                </div> -->
                
            </div>
        </div>
        <CompanyProofDrawer v-model="proofDeawer"></CompanyProofDrawer>
        <CustormerDrawer v-model="customerServiceDrawer"></CustormerDrawer>
        <NotifyDrawer v-model="notifyRef" @unreadCountChange="handleNotifyUnreadCountChange"></NotifyDrawer>
    </div>
</template>

<script setup>
import { onMounted, ref, provide, inject, computed, watch } from 'vue';
import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router';
import { ElMessageBox, ElMessage } from 'element-plus';
import CompanyProofDrawer from '../Other/CompanyProof/CompanyProofDrawer.vue';
import CustormerDrawer from './Feedback/Custormer/CustormerDrawer.vue';
import NotifyDrawer from '../Other/Notify/NotifyDrawer.vue';
import FooterView from '@/components/FooterView.vue'
import { getBasicInfoAPI, getCurrentRoleInfo } from '@/apis/user';
import { useUserStore } from '@/stores/user';
import { notifyAPI } from '@/apis/notify';
// 导入默认头像图片
import defaultAvatar from '@/assets/images/头像7_1@2x.png';
const userInfo = ref({})
const companyInfo = ref({})
const userStore = useUserStore()


// 安全地获取用户信息
if (userStore.userInfo && userStore.userInfo.user) {
userInfo.value = userStore.userInfo.user
} else if (userStore.userInfo) {
  // 如果 userInfo 直接就是用户对象
  userInfo.value = userStore.userInfo
}

const route = useRoute()
const router = useRouter()
const routeName = ref('')
const proofDeawer = ref(false)
const openUserFn = ref(false)
const customerServiceDrawer = ref(false)
const notifyRef = ref(false) // 通知抽屉
const totalNotifyUnreadCount = ref(0) // 总未读通知数量

// 注入聊天功能
const globalChat = inject('chat');
const { openChat, totalUnreadCount } = globalChat || {};

// 获取路由名
onMounted(() => {
    routeName.value = route.meta.title || ''
    
    // 初始化当前角色（如果为空）
    initCurrentRole()
    
    // 初始化通知未读数量
    initNotifyUnreadCount()
    
    // 监听 userStore 中的用户信息变化，同步更新本地 userInfo
    watch(() => userStore.userInfo, (newUserInfo) => {
        if (newUserInfo && newUserInfo.user) {
            userInfo.value = newUserInfo.user
        } else if (newUserInfo) {
            userInfo.value = newUserInfo
        }
    }, { immediate: true, deep: true })
})

// 头像加载失败时的处理
const handleAvatarError = (event) => {
    // 防止无限循环：如果已经设置过默认头像，就不再处理
    if (event.target.dataset.fallbackSet) return
    event.target.dataset.fallbackSet = 'true'
    event.target.src = defaultAvatar
}

// 初始化通知未读数量
const initNotifyUnreadCount = async () => {
    const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id;
    if (!userId) return;

    try {
        // 获取当前角色类型，映射到客户端类型
        const roleType = userStore.currentRole || 
                        userStore.userInfo?.currentRole || 
                        userStore.userInfo?.user?.currentRole;
        
        // 将角色类型映射到客户端类型
        const mapRoleToClientType = (roleType) => {
            if (!roleType) return null;
            const roleMap = {
                'JOBSEEKER': 'JOBSEEKER',
                'ENTERPRISE': 'ENTERPRISE',
                'ADMIN': 'ADMIN'
            };
            return roleMap[roleType] || null;
        };
        
        const clientType = mapRoleToClientType(roleType);
        const res = await notifyAPI.getUnreadCount(userId, clientType);
        if (res.code === 200) {
            totalNotifyUnreadCount.value = res.data || 0;
        }
    } catch (error) {
        console.error('获取通知未读数量失败:', error);
    }
};

// 初始化当前角色
const initCurrentRole = async () => {
    // 如果当前角色为空，但有可用角色，尝试获取或设置
    if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
        try {
            // 尝试从后端获取当前角色信息
            const response = await getCurrentRoleInfo()
            if (response && response.code === 200 && response.data) {
                const roleInfo = response.data
                if (roleInfo.currentRole) {
                    userStore.setCurrentRole(roleInfo.currentRole)
                } else if (userStore.roles.length > 0) {
                    // 如果没有currentRole，使用第一个可用角色作为默认值
                    userStore.setCurrentRole(userStore.roles[0])
                }
            }
        } catch (error) {
            console.warn('获取当前角色信息失败:', error)
            // 如果获取失败，使用第一个可用角色作为默认值
            if (userStore.roles.length > 0) {
                userStore.setCurrentRole(userStore.roles[0])
            }
        }
    }
}
const gotoHome = async(userType) => {
    const res = await getBasicInfoAPI(userType)
    companyInfo.value = res.data
    console.log('首页', companyInfo)
    return res
}
provide('gotoHome', gotoHome)



//职位管理
const gotoPosition = () => {
    if(companyInfo.value.jobseekerIdentityVerified == 0){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/position')
    }
}

//发布职位
const createPosition = () => {
    if(companyInfo.value.jobseekerIdentityVerified == 0){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/position/create')
    }
}

//公司主页
const gotoHomes = () => {
    openUserFn.value = false
   // router.push('/compsystem/home/info/1')
    if(companyInfo.value.jobseekerIdentityVerified == 0){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/home/info/1')
    }
}

//搜索年人
const gotoExpert= () => {
    if(companyInfo.value.jobseekerIdentityVerified == 0){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/expert')
    }
}

//正在沟通
const gotoDialogue= () => {
    if(companyInfo.value.jobseekerIdentityVerified == 0){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/dialogue')
    }
}

//使用帮助
const gotoHelp= () => {
    if(companyInfo.value.jobseekerIdentityVerified == 0){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/help')
    }
}

//共创合作
const gotoTogether= () => {
    if(companyInfo.value.jobseekerIdentityVerified == 0){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/together')
    }
}

const gotoCounselor = () => {
    if(companyInfo.value.jobseekerIdentityVerified == 0){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/counselor')
    }
}

//经验广场
const gotoSquare= () => {
    if(companyInfo.value.jobseekerIdentityVerified == 0){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/square')
    }
}

onBeforeRouteUpdate(async (to) => {
    routeName.value = to.meta.title || ''
})


// 打开客服聊天
const handleCustomerServiceClick = () => {
  // 直接打开客服抽屉，抽屉内部会自动检查并创建会话
  customerServiceDrawer.value = true
}

// 打开消息抽屉
const handleMessageClick = () => {
    console.log('========================================');
    console.log('💬 [企业端-消息] 点击消息按钮');
    console.log('💬 [企业端-消息] 未读数量:', totalUnreadCount?.value);
    
    if (openChat) {
        openChat();
        console.log('💬 [企业端-消息] 聊天抽屉已打开');
    } else {
        console.error('💬 [企业端-消息] openChat 函数不存在');
    }
    
    console.log('========================================');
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

const logoutFn = async () => {
    try {
        await ElMessageBox.confirm(
            '确定要退出登录吗?',
            '提示',
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }
        )
        
        // 显示加载提示
        const loadingMessage = ElMessage({
            message: '正在退出登录...',
            type: 'info',
            duration: 0
        })
        
        try {
            // 调用退出登录方法（会调用后端接口并清理用户信息）
            await userStore.logout()
            
            // 关闭加载提示
            loadingMessage.close()
            
            ElMessage.success('退出登录成功')
            
            // 跳转到首页
            router.replace({ name: 'home' })
        } catch (error) {
            loadingMessage.close()
            console.error('退出登录失败:', error)
            ElMessage.error('退出登录失败，请稍后重试')
        }
    } catch (error) {
        // 用户取消操作，不处理
        if (error !== 'cancel') {
            console.error('退出登录确认异常:', error)
        }
    }
}
//退出登录
provide('logoutFn', logoutFn)
</script>

<style lang="scss" scoped>
.enterprise-content {
    display: flex;
    background-color: #f5f6fa;

    .nav-enterprise-title {
        user-select: none;
        height: 100vh;
        width: 160px;

        .nav-bar {
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: start;
            align-items: center;

            .logo-container {
                display: flex;
                flex-shrink: 0;
                justify-content: center;
                align-items: center;
                height: 60px;
                width: 160px;

                img {
                    width: 107px;
                    height: 36px;
                }
            }

            .nav-links {
                display: flex;
                width: 100%;
                flex-direction: column;
                background-color: var(--themeBlack-enterprise-backagecolor);
                span{
                    color:#dfbd81;
                     font-weight: bold;      
                }
                a.item {
                   
                    display: flex;
                    padding-left: 36px;
                    font-size: 16px;
                    align-items: center;
                    height: 66px;
                    gap: 5px;
                    background-color: var(--themeBlack-enterprise-backagecolor);
                    &:hover,   &.active{
                        background-color: #fff;
                    }
    
                    
                    b.num {
                        color: #dfbd81;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 20px;
                        height: 20px;
                        font-size: 10px;
                        background-color: #FF5F57;
                        border-radius: 50%;
                    }

                    &::before {
                        display: block;
                        content: '';
                        width: 20px;
                        height: 20px;
                        background-size: 100% 100%;
                    }

                    &.home {
                        &::before {
                            background-image: url('@/assets/images/首页-选中icon.png');
                        }
                    }

                    &.position {
                        &::before {
                            background-image: url('@/assets/images/职位管理-选中icon.png');
                        }
                    }

                    &.create {
                        &::before {
                            background-image: url('@/assets/images/发布岗位 icon.png');
                        }
                    }

                    &.expert {
                        &::before {
                            background-image: url('@/assets/images/搜索人才 icon.png');
                        }
                    }

                    &.dialogue {
                        &::before {
                            background-image: url('@/assets/images/我的顾问 hover.png');
                        }
                    }

                    &.together {
                        &::before {
                            background-image: url('@/assets/images/我的客服 hover.png');
                        }
                    }

                    &.square {
                        &::before {
                            background-image: url('@/assets/images/经验广场1 icon@2x.png');
                        }
                    }

                    &.management {
                        &::before {
                            background-image: url('@/assets/images/公司管理 icon@2x.png');
                        }
                    }

                    &.router-link-exact-active {
                        background-color: inherit;

                        span {
                            background-clip: text;
                            -moz-background-clip: text;
                            color: transparent;
                            font-weight: 800;
                            background-image: var(--background-golden);
                        }

                        &+a {
                            border-radius: 0 10px 0 0;
                        }

                        &.home {
                            &::before {
                                background-image: url('@/assets/images/首页-选中icon@2x.png');
                            }
                        }

                        &.position {
                            &::before {
                                background-image: url('@/assets/images/职位管理-选中icon@2x.png');
                            }
                        }


                        &.expert {
                            &::before {
                                background-image: url('@/assets/images/搜索牛人-选中icon@2x.png');
                            }
                        }

                        &.dialogue {
                            &::before {
                                background-image: url('@/assets/images/正在沟通-选中icon@2x.png');
                            }
                        }

                        &.together {
                            &::before {
                                background-image: url('@/assets/images/共创合作-选中icon@2x.png');
                            }
                        }

                        &.square {
                            &::before {
                                background-image: url('@/assets/images/经验广场-选中icon@2x.png');
                            }
                        }

                        &.management {
                            &::before {
                                background-image: url('@/assets/images/公司管理-选中icon@2x.png');
                            }
                        }
                    }
                }
            }
        }
    }

    .content {
        flex: 1;
        height: 100vh;
        background-color: #f5f6fa;

        .nav-enterprise-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 40px;
            width: 100%;
            height: 64px;
            background-color: #ffffff;
            font-size: 18px;

            .now_path {
                display: flex;
                align-items: center;

                img.left {
                    width: 20px;
                }
            }

            .control {
                display: flex;
                gap: 36px;
                align-items: center;

                .message {
                    display: flex;
                    column-gap: 2px;
                    align-items: center;

                    span.num {
                        padding: 1px 8px;
                        border-radius: 34px;
                        background: #ff5f57;
                        color: #fff;
                    }
                }

                .userBox {
                    position: relative;
                    display: flex;
                    align-items: center;
                    gap: 10px;

                    .pic {
                        border-radius: 50%;
                        overflow: hidden;
                        width: 40px;
                        height: 40px;
                        background: #666666;

                        img.picImg {
                            width: 100%;
                            height: 100%;
                        }
                    }

                    .role-switch-wrapper {
                        padding: 12px 16px;
                        border-bottom: 1px solid #ebeef5;
                        background-color: #fafafa;
                    }

                    .show-user-detail {
                        position: absolute;
                        display: flex;
                        flex-direction: column;
                        z-index: 999;
                        top: 50px;
                        right: 0px;
                        width: 240px;
                        // height: 355px;
                        border-radius: 12px;
                        backdrop-filter: blur(12px);
                        background-color: inherit;
                        box-shadow: 5px 6px 15.3px 0px #eaecf5;

                        .show-top {
                            display: flex;
                            flex-direction: column;
                            justify-content: center;
                            align-items: center;
                            height: 142px;
                            color: #fff;
                            gap: 6px;
                            border-radius: 12px 12px 0 0;
                            background-image: var(--background-golden);

                            img.show-pic {
                                border-radius: 50%;
                                width: 60px;
                                height: 60px;
                            }

                            .show-user {
                                display: flex;
                                flex-direction: column;
                                align-items: center;

                                h3 {
                                    font-size: 20px;
                                }

                                span {
                                    font-size: 14px;
                                }
                            }

                        }

                        .show-content {
                            padding: 20px;
                            padding-bottom: 15px;
                            display: flex;
                            flex-direction: column;
                            gap: 25px;

                            .item {
                                display: flex;
                                justify-content: space-between;

                                .menu-text {
                                    display: flex;
                                    gap: 4px;
                                    align-items: center;
                                    font-size: 16px;

                                    img.menu-icon {
                                        width: 20px;
                                        height: 20px;
                                    }

                                    &.logout {
                                        color: #9E9E9E;
                                    }
                                }

                                img.goto {
                                    width: 20px;
                                    height: 20px;
                                }
                            }
                        }
                    }
                }
            }
        }

        .router-content {
            height: calc(100% - 64px);
            overflow: auto;

            &::-webkit-scrollbar {
                display: none;
            }
        }
    }
}
</style>