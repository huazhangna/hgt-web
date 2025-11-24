<!-- 管理员系统后台 访问根页面 -->
<template>
    <div class="admin-content">
        <!-- 顶部导航栏 -->
        <div class="nav-admin-title" :class="{ 'nav-theme-black': $route.meta.theme === 'black' }">
            <div class="nav-bar">
                <div class="logo-container">
                    <img src="@/assets/images/和光通35@2x.png" @click="$router.push('/home')" alt="和光通" class="logo">
                </div>
                <div class="nav-title">管理后台</div>
                <div class="nav-control">
                    <div class="userBox" @click.stop="openUserFn = !openUserFn">
                        <span>{{ userInfo?.nickname || userInfo?.username || '管理员' }}</span>
                        <div class="pic">
                            <img :src="userInfo?.avatar || '@/assets/images/头像7_1@2x.png'" class="picImg">
                        </div>
                        <div class="show-user-detail" v-show="openUserFn" @click.stop
                            v-click-outside="() => openUserFn = false">
                            <div class="show-top">
                                <img :src="userInfo?.avatar || '@/assets/images/头像7_1@2x.png'" class="show-pic">
                                <div class="show-user">
                                    <h3>{{ userInfo?.nickname || userInfo?.username || '管理员' }}</h3>
                                    <span>系统管理员</span>
                                </div>
                            </div>
                            <div class="show-content">
                                <div class="item">
                                    <div class="menu-text" @click="() => { openUserFn = false; $router.push('/home') }">
                                        <img src="@/assets/images/个人中心 icon@2x.png" class="menu-icon">
                                        返回首页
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
        </div>
        
        <div class="admin-layout">
            <!-- 左侧菜单栏 -->
            <div class="sidebar" :class="{ 'collapsed': isCollapsed }">
                <el-menu
                    :default-active="activeMenu"
                    :collapse="isCollapsed"
                    :collapse-transition="false"
                    router
                    class="admin-menu"
                    background-color="#1a1a1a"
                    text-color="#fff"
                    active-text-color="#1890ff"
                >
                    <!-- 数据中心 -->
                    <el-sub-menu index="data-center">
                        <template #title>
                            <el-icon><DataAnalysis /></el-icon>
                            <span>数据中心</span>
                        </template>
                        <el-menu-item index="/admin/dashboard">
                            <el-icon><Odometer /></el-icon>
                            <span>数据看板</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- 账户治理 -->
                    <el-sub-menu index="account-governance">
                        <template #title>
                            <el-icon><UserFilled /></el-icon>
                            <span>账户治理</span>
                        </template>
                        <el-menu-item index="/admin/users">
                            <el-icon><User /></el-icon>
                            <span>用户管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/roles">
                            <el-icon><Lock /></el-icon>
                            <span>角色权限</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- 客服中心 -->
                    <el-sub-menu index="customer-service-center">
                        <template #title>
                            <el-icon><Service /></el-icon>
                            <span>客服中心</span>
                        </template>
                        <el-menu-item index="/admin/complaints">
                            <el-icon><Warning /></el-icon>
                            <span>投诉管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/feedback">
                            <el-icon><ChatDotRound /></el-icon>
                            <span>意见反馈</span>
                        </el-menu-item>
                        <el-sub-menu index="customer-service-management">
                            <template #title>
                                <el-icon><Headset /></el-icon>
                                <span>客服系统</span>
                            </template>
                            <el-menu-item index="/admin/customer-service/staff">
                                <el-icon><User /></el-icon>
                                <span>客服人员管理</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/customer-service/sessions">
                                <el-icon><ChatLineRound /></el-icon>
                                <span>客服会话管理</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/customer-service/workbench">
                                <el-icon><Monitor /></el-icon>
                                <span>客服工作台</span>
                            </el-menu-item>
                        </el-sub-menu>
                    </el-sub-menu>

                    <!-- 内容管理 -->
                    <el-sub-menu index="content-management">
                        <template #title>
                            <el-icon><Document /></el-icon>
                            <span>内容管理</span>
                        </template>
                        <el-menu-item index="/admin/content/articles">
                            <el-icon><DocumentCopy /></el-icon>
                            <span>文章管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/content/categories">
                            <el-icon><Folder /></el-icon>
                            <span>分类管理</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- 系统通知 -->
                    <el-sub-menu index="system-notification">
                        <template #title>
                            <el-icon><Bell /></el-icon>
                            <span>系统通知</span>
                        </template>
                        <el-menu-item index="/admin/notifications/list">
                            <el-icon><Message /></el-icon>
                            <span>通知列表</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/notifications/send">
                            <el-icon><Promotion /></el-icon>
                            <span>发送通知</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- CMS管理 -->
                    <el-sub-menu index="cms-management">
                        <template #title>
                            <el-icon><Setting /></el-icon>
                            <span>CMS管理</span>
                        </template>
                        <el-menu-item index="/admin/cms/pages">
                            <el-icon><Files /></el-icon>
                            <span>页面管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/cms/templates">
                            <el-icon><Grid /></el-icon>
                            <span>模板管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/cms/banners">
                            <el-icon><Picture /></el-icon>
                            <span>轮播图管理</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- 权限管理 -->
                    <el-sub-menu index="permission-management">
                        <template #title>
                            <el-icon><Key /></el-icon>
                            <span>权限管理</span>
                        </template>
                        <el-menu-item index="/admin/permissions/list">
                            <el-icon><List /></el-icon>
                            <span>权限列表</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/permissions/assign">
                            <el-icon><Connection /></el-icon>
                            <span>权限分配</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/permissions/statistics">
                            <el-icon><DataAnalysis /></el-icon>
                            <span>权限统计</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/permissions/audit">
                            <el-icon><Document /></el-icon>
                            <span>审计日志</span>
                        </el-menu-item>
                    </el-sub-menu>

                    <!-- 系统设置 -->
                    <el-sub-menu index="system-settings">
                        <template #title>
                            <el-icon><Tools /></el-icon>
                            <span>系统设置</span>
                        </template>
                        <el-menu-item index="/admin/dict">
                            <el-icon><Collection /></el-icon>
                            <span>字典管理</span>
                        </el-menu-item>
                        <el-menu-item index="/admin/system">
                            <el-icon><Setting /></el-icon>
                            <span>系统配置</span>
                        </el-menu-item>
                    </el-sub-menu>
                </el-menu>
                
                <!-- 折叠按钮 -->
                <div class="collapse-btn" @click="isCollapsed = !isCollapsed">
                    <el-icon>
                        <component :is="isCollapsed ? 'Expand' : 'Fold'" />
                    </el-icon>
                </div>
            </div>

            <!-- 右侧内容区域 -->
            <div class="content">
                <div class="nav-admin-bar">
                    <div class="now_path" @click="() => $route.path.split('/').length > 3 ? $router.back() : null">
                        <img v-show="$route.path.split('/').length > 3" src="@/assets/images/前 icon@2x.png" class="left"> {{
                            routeName }}
                    </div>
                </div>
                <div class="router-content">
                    <RouterView></RouterView>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref, computed, watch } from 'vue';
import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { ElMessageBox, ElMessage } from 'element-plus';
import {
    DataAnalysis,
    Odometer,
    UserFilled,
    User,
    Lock,
    Service,
    Warning,
    ChatDotRound,
    ChatLineRound,
    Monitor,
    Headset,
    Document,
    DocumentCopy,
    Folder,
    Bell,
    Message,
    Promotion,
    Setting,
    Files,
    Grid,
    Picture,
    Key,
    List,
    Connection,
    Tools,
    Collection,
    Expand,
    Fold
} from '@element-plus/icons-vue';

const route = useRoute()
const router = useRouter()
const routeName = ref('')
const openUserFn = ref(false)
const isCollapsed = ref(false)

const userStore = useUserStore()

// 计算当前激活的菜单
const activeMenu = computed(() => {
    const path = route.path
    // 处理子路由，返回父路由路径
    if (path.includes('/admin/users')) {
        return '/admin/users'
    }
    return path
})

// 获取用户信息
const userInfo = computed(() => {
    return userStore.userInfo?.user || userStore.userInfo || {}
})

// 获取路由名
onMounted(() => {
    routeName.value = route.meta.title || '管理后台'
})

onBeforeRouteUpdate(async (to) => {
    routeName.value = to.meta.title || '管理后台'
})

// 退出登录
const logoutFn = () => {
    ElMessageBox.confirm('确定要退出登录吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        userStore.clearInfo()
        ElMessage.success('已退出登录')
        router.replace({ name: 'home' })
    }).catch(() => {
        // 取消操作
    })
}
</script>

<style lang="scss" scoped>
.admin-content {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: #f5f5f5;

    .nav-admin-title {
        background-color: #1a1a1a;
        color: #fff;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        position: sticky;
        top: 0;
        z-index: 100;

        .nav-bar {
            display: flex;
            align-items: center;
            padding: 0 24px;
            height: 64px;

            .logo-container {
                margin-right: 24px;
                cursor: pointer;

                .logo {
                    height: 40px;
                }
            }

            .nav-title {
                flex: 1;
                font-size: 18px;
                font-weight: 500;
            }

            .nav-control {
                display: flex;
                align-items: center;
            }
        }
    }

    .admin-layout {
        display: flex;
        flex: 1;
        overflow: hidden;

        .sidebar {
            width: 240px;
            background-color: #1a1a1a;
            display: flex;
            flex-direction: column;
            transition: width 0.3s;
            position: relative;

            &.collapsed {
                width: 64px;

                .admin-menu {
                    :deep(.el-sub-menu__title),
                    :deep(.el-menu-item) {
                        padding-left: 20px !important;
                    }
                }
            }

            .admin-menu {
                flex: 1;
                border-right: none;
                overflow-y: auto;
                overflow-x: hidden;

                :deep(.el-menu-item),
                :deep(.el-sub-menu__title) {
                    height: 48px;
                    line-height: 48px;
                    color: rgba(255, 255, 255, 0.8);

                    &:hover {
                        background-color: rgba(255, 255, 255, 0.1);
                        color: #fff;
                    }

                    &.is-active {
                        background-color: rgba(24, 144, 255, 0.2);
                        color: #1890ff;
                    }
                }

                :deep(.el-sub-menu) {
                    .el-menu {
                        background-color: rgba(0, 0, 0, 0.3);
                    }
                }
            }

            .collapse-btn {
                height: 48px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
                color: rgba(255, 255, 255, 0.8);
                transition: all 0.3s;

                &:hover {
                    background-color: rgba(255, 255, 255, 0.1);
                    color: #fff;
                }

                .el-icon {
                    font-size: 18px;
                }
            }
        }

        .content {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;

            .nav-admin-bar {
                display: flex;
                align-items: center;
                padding: 16px 24px;
                background-color: #fff;
                border-bottom: 1px solid #e8e8e8;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

                .now_path {
                    display: flex;
                    align-items: center;
                    font-size: 16px;
                    font-weight: 500;
                    color: #333;
                    cursor: pointer;

                    .left {
                        width: 20px;
                        height: 20px;
                        margin-right: 8px;
                        cursor: pointer;
                    }
                }
            }

            .userBox {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 4px 12px;
                border-radius: 20px;
                cursor: pointer;
                transition: background-color 0.3s;
                position: relative;

                &:hover {
                    background-color: rgba(255, 255, 255, 0.1);
                }

                span {
                    font-size: 14px;
                    color: #fff;
                }

                .pic {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    overflow: hidden;

                    .picImg {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                    }
                }

                .show-user-detail {
                    position: absolute;
                    top: calc(100% + 8px);
                    right: 0;
                    width: 240px;
                    background-color: #fff;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    z-index: 1000;
                    overflow: hidden;

                    .show-top {
                        display: flex;
                        align-items: center;
                        padding: 16px;
                        border-bottom: 1px solid #e8e8e8;

                        .show-pic {
                            width: 48px;
                            height: 48px;
                            border-radius: 50%;
                            margin-right: 12px;
                        }

                        .show-user {
                            flex: 1;

                            h3 {
                                margin: 0 0 4px 0;
                                font-size: 16px;
                                font-weight: 500;
                                color: #333;
                            }

                            span {
                                font-size: 12px;
                                color: #999;
                            }
                        }
                    }

                    .show-content {
                        padding: 8px 0;

                        .item {
                            display: flex;
                            align-items: center;
                            justify-content: space-between;
                            padding: 12px 16px;
                            cursor: pointer;
                            transition: background-color 0.3s;

                            &:hover {
                                background-color: #f5f5f5;
                            }

                            .menu-text {
                                display: flex;
                                align-items: center;
                                font-size: 14px;
                                color: #333;

                                &.logout {
                                    color: #ff4d4f;
                                }

                                .menu-icon {
                                    width: 20px;
                                    height: 20px;
                                    margin-right: 8px;
                                }
                            }

                            .goto {
                                width: 16px;
                                height: 16px;
                            }
                        }
                    }
                }
            }

            .router-content {
                flex: 1;
                padding: 24px;
                overflow-y: auto;
                background-color: #f5f5f5;
            }
        }
    }
}
</style>

