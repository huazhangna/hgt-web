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
                    <div class="userBox" :class="{ active: openUserFn }" @click.stop="openUserFn = !openUserFn">
                        <span class="user-name">{{ userInfo?.nickname || userInfo?.username || '管理员' }}</span>
                        <el-avatar 
                            :size="32" 
                            :src="userInfo?.avatar" 
                            class="user-avatar"
                        >
                            {{ (userInfo?.nickname || userInfo?.username || '管理员')?.charAt(0) }}
                        </el-avatar>
                        <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
                        <div class="show-user-detail" v-show="openUserFn" @click.stop
                            v-click-outside="() => openUserFn = false">
                            <div class="show-top">
                                <el-avatar 
                                    :size="56" 
                                    :src="userInfo?.avatar" 
                                    class="show-pic"
                                >
                                    {{ (userInfo?.nickname || userInfo?.username || '管理员')?.charAt(0) }}
                                </el-avatar>
                                <div class="show-user">
                                    <h3>{{ userInfo?.nickname || userInfo?.username || '管理员' }}</h3>
                                    <div class="user-role">
                                        <el-tag size="small" type="info" effect="plain">
                                            <el-icon><UserFilled /></el-icon>
                                            系统管理员
                                        </el-tag>
                                    </div>
                                    <div class="user-email" v-if="userInfo?.email">
                                        <el-icon><Message /></el-icon>
                                        <span>{{ userInfo.email }}</span>
                                    </div>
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
                        <el-sub-menu index="obs-management">
                            <template #title>
                                <el-icon><FolderOpened /></el-icon>
                                <span>OBS管理</span>
                            </template>
                            <el-menu-item index="/admin/obs">
                                <el-icon><Setting /></el-icon>
                                <span>OBS配置</span>
                            </el-menu-item>
                            <el-menu-item index="/admin/obs/files">
                                <el-icon><Files /></el-icon>
                                <span>文件管理</span>
                            </el-menu-item>
                        </el-sub-menu>
                        <el-menu-item index="/admin/login-logs">
                            <el-icon><Document /></el-icon>
                            <span>登录日志</span>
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
    UserFilled,
    Message,
    ArrowDown,
    DataAnalysis,
    Odometer,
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
    FolderOpened,
    Bell,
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
                gap: 10px;
                padding: 6px 12px 6px 16px;
                border-radius: 24px;
                cursor: pointer;
                transition: all 0.3s ease;
                position: relative;
                background: rgba(255, 255, 255, 0.08);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);

                &:hover {
                    background: rgba(255, 255, 255, 0.15);
                    border-color: rgba(255, 255, 255, 0.2);
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                }

                .user-name {
                    font-size: 14px;
                    font-weight: 500;
                    color: #fff;
                    max-width: 120px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }

                .user-avatar {
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
                    transition: all 0.3s ease;
                    
                    &:hover {
                        border-color: rgba(255, 255, 255, 0.5);
                        transform: scale(1.05);
                    }
                }

                .dropdown-icon {
                    font-size: 12px;
                    color: rgba(255, 255, 255, 0.7);
                    transition: transform 0.3s ease;
                }

                &.active .dropdown-icon {
                    transform: rotate(180deg);
                }

                .show-user-detail {
                    position: absolute;
                    top: calc(100% + 12px);
                    right: 0;
                    width: 280px;
                    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
                    border-radius: 12px;
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08);
                    z-index: 1000;
                    overflow: hidden;
                    animation: slideDown 0.3s ease-out;
                    border: 1px solid rgba(0, 0, 0, 0.06);

                    @keyframes slideDown {
                        from {
                            opacity: 0;
                            transform: translateY(-10px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    .show-top {
                        display: flex;
                        align-items: flex-start;
                        padding: 20px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        border-bottom: none;
                        position: relative;
                        overflow: hidden;

                        &::before {
                            content: '';
                            position: absolute;
                            top: 0;
                            left: 0;
                            right: 0;
                            bottom: 0;
                            background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
                            opacity: 0.3;
                        }

                        .show-pic {
                            width: 56px;
                            height: 56px;
                            border-radius: 50%;
                            margin-right: 14px;
                            border: 3px solid rgba(255, 255, 255, 0.3);
                            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
                            position: relative;
                            z-index: 1;
                            flex-shrink: 0;
                        }

                        .show-user {
                            flex: 1;
                            position: relative;
                            z-index: 1;

                            h3 {
                                margin: 0 0 8px 0;
                                font-size: 18px;
                                font-weight: 600;
                                color: #fff;
                                text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                                line-height: 1.4;
                            }

                            .user-role {
                                margin-bottom: 8px;

                                :deep(.el-tag) {
                                    background: rgba(255, 255, 255, 0.2);
                                    border-color: rgba(255, 255, 255, 0.3);
                                    color: #fff;
                                    backdrop-filter: blur(10px);
                                    
                                    .el-icon {
                                        margin-right: 4px;
                                    }
                                }
                            }

                            .user-email {
                                display: flex;
                                align-items: center;
                                gap: 6px;
                                font-size: 13px;
                                color: rgba(255, 255, 255, 0.9);
                                margin-top: 4px;

                                .el-icon {
                                    font-size: 14px;
                                }

                                span {
                                    overflow: hidden;
                                    text-overflow: ellipsis;
                                    white-space: nowrap;
                                }
                            }
                        }
                    }

                    .show-content {
                        padding: 8px 0;
                        background: #fff;

                        .item {
                            display: flex;
                            align-items: center;
                            justify-content: space-between;
                            padding: 14px 20px;
                            cursor: pointer;
                            transition: all 0.3s ease;
                            position: relative;
                            margin: 0 8px;
                            border-radius: 8px;

                            &:hover {
                                background: linear-gradient(90deg, #f0f4ff 0%, #e8f0fe 100%);
                                transform: translateX(4px);
                                
                                .menu-text {
                                    color: #1890ff;
                                }
                            }

                            .menu-text {
                                display: flex;
                                align-items: center;
                                font-size: 14px;
                                font-weight: 500;
                                color: #333;
                                transition: color 0.3s ease;

                                &.logout {
                                    color: #ff4d4f;
                                    
                                    &:hover {
                                        color: #ff7875;
                                    }
                                }

                                .menu-icon {
                                    width: 20px;
                                    height: 20px;
                                    margin-right: 10px;
                                    transition: transform 0.3s ease;
                                }
                            }

                            &:hover .menu-text .menu-icon {
                                transform: scale(1.1);
                            }

                            .goto {
                                width: 16px;
                                height: 16px;
                                opacity: 0.5;
                                transition: opacity 0.3s ease;
                            }

                            &:hover .goto {
                                opacity: 1;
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

