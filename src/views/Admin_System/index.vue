<!-- 管理员系统后台 访问根页面 -->
<template>
    <div class="admin-content">
        <div class="nav-admin-title" :class="{ 'nav-theme-black': $route.meta.theme === 'black' }">
            <div class="nav-bar">
                <div class="logo-container">
                    <img src="@/assets/images/和光通35@2x.png" @click="$router.push('/home')" alt="和光通" class="logo">
                </div>
                <div class="nav-links">
                    <RouterLink class="item dashboard" to="/admin/dashboard">
                        <span>数据看板</span>
                    </RouterLink>
                    <RouterLink class="item users" to="/admin/users"
                        :class="{ 'router-link-exact-active': $route.path.split('/')[2]?.includes('users') }">
                        <span>用户管理</span>
                    </RouterLink>
                    <RouterLink class="item roles" to="/admin/roles">
                        <span>角色权限</span>
                    </RouterLink>
                    <RouterLink class="item complaints" to="/admin/complaints">
                        <span>投诉管理</span>
                    </RouterLink>
                    <RouterLink class="item feedback" to="/admin/feedback">
                        <span>意见反馈</span>
                    </RouterLink>
                    <RouterLink class="item customer-service" to="/admin/customer-service">
                        <span>客服管理</span>
                    </RouterLink>
                    <RouterLink class="item dict" to="/admin/dict">
                        <span>字典管理</span>
                    </RouterLink>
                    <RouterLink class="item system" to="/admin/system">
                        <span>系统设置</span>
                    </RouterLink>
                </div>
            </div>
        </div>
        <div class="content">
            <div class="nav-admin-bar">
                <div class="now_path" @click="() => $route.path.split('/').length > 3 ? $router.back() : null">
                    <img v-show="$route.path.split('/').length > 3" src="@/assets/images/前 icon@2x.png" class="left"> {{
                        routeName }}
                </div>
                <div class="control">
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
            <div class="router-content">
                <RouterView></RouterView>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue';
import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { ElMessageBox, ElMessage } from 'element-plus';

const route = useRoute()
const router = useRouter()
const routeName = ref('')
const openUserFn = ref(false)

const userStore = useUserStore()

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
        background-color: #fff;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        position: sticky;
        top: 0;
        z-index: 100;

        &.nav-theme-black {
            background-color: #1a1a1a;
            color: #fff;
        }

        .nav-bar {
            display: flex;
            align-items: center;
            padding: 0 24px;
            height: 64px;

            .logo-container {
                margin-right: 40px;
                cursor: pointer;

                .logo {
                    height: 40px;
                }
            }

            .nav-links {
                display: flex;
                gap: 8px;
                flex: 1;

                .item {
                    padding: 8px 16px;
                    border-radius: 4px;
                    text-decoration: none;
                    color: #666;
                    font-size: 14px;
                    transition: all 0.3s;
                    position: relative;

                    &:hover {
                        background-color: #f0f0f0;
                        color: #1890ff;
                    }

                    &.router-link-exact-active {
                        background-color: #1890ff;
                        color: #fff;
                    }

                    span {
                        white-space: nowrap;
                    }
                }
            }
        }
    }

    .content {
        flex: 1;
        display: flex;
        flex-direction: column;

        .nav-admin-bar {
            display: flex;
            justify-content: space-between;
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

            .control {
                display: flex;
                align-items: center;
                gap: 16px;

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
                        background-color: #f0f0f0;
                    }

                    span {
                        font-size: 14px;
                        color: #333;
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
            }
        }

        .router-content {
            flex: 1;
            padding: 24px;
            overflow-y: auto;
        }
    }
}
</style>

