<template>
    <div class="base-gc-box">
        <div class="w">
            <div class="left">
                <div class="user-box card">
                    <div class="avatar">
                        <img src="@/assets/images/大头像@2x.png">
                    </div>
                    <div class="user-title">
                        <h3>钱小多</h3>
                        <img src="@/assets/images/企业认证icon@2x.png" class="rz-icon">
                    </div>
                    <span class="sub">成名在线教育 · HR</span>
                    <div class="btn-box">
                        <div class="btn master">招聘大师</div>
                        <div class="btn diligent">尽职认证</div>
                    </div>
                    <div class="sub-btn" @click="$router.push('/square')">我的主页</div>
                </div>

                <!-- 替换为 el-menu -->
                <div class="router-list card">
                    <el-menu :default-active="activeMenu" class="custom-menu" @select="handleMenuSelect">
                        <el-sub-menu index="1">
                            <template #title>
                                <div class="menu-item-content">
                                    <img src="@/assets/images/发布管理 icon@2x.png" />
                                    <span>发布管理</span>
                                </div>
                            </template>
                            <el-menu-item index="1-1" @click="$router.push('/square/sub/works')">
                                <div class="submenu-item">作品管理</div>
                            </el-menu-item>
                            <el-menu-item index="1-2" @click="$router.push('/square/sub/comments')">
                                <div class="submenu-item">评论管理</div>
                            </el-menu-item>
                            <el-menu-item index="1-3" @click="$router.push('/square/sub/likes')">
                                <div class="submenu-item">点赞管理</div>
                            </el-menu-item>
                        </el-sub-menu>

                        <el-menu-item index="2" @click="$router.push('/square/follow')">
                            <div class="menu-item-content">
                                <img src="@/assets/images/我的关注 icon@2x.png" />
                                <span>我的关注</span>
                                <div class="num">22</div>
                            </div>
                        </el-menu-item>

                        <el-menu-item index="3" @click="openHelpChat">
                            <div class="menu-item-content">
                                <img src="@/assets/images/客服帮助 icon@2x.png" />
                                <span>帮助与客服</span>
                            </div>
                        </el-menu-item>

                        <el-menu-item index="4" @click="$router.push('/square/settings')">
                            <div class="menu-item-content">
                                <img src="@/assets/images/设 置 icon@2x.png" />
                                <span>我的设置</span>
                                <div class="num">1</div>
                            </div>
                        </el-menu-item>
                    </el-menu>
                </div>

                <div class="contact-box card">
                    <div class="top">
                        <h3>最近联系人</h3>
                        <div class="all">
                            全部
                            <img src="@/assets/images/icon2.png" class="more-icon">
                        </div>
                    </div>
                    <div class="chat-box">
                        <div class="item" v-for="item in 9">
                            <img src="@/assets/images/头像333@2x.png" class="chat-avatar">
                            <div class="chat-sub">
                                <div class="chat-item-top">
                                    <h3>李晓飞</h3>
                                    <span>西安鼎盛千帆</span>
                                </div>
                                <div class="chat-status online">在线</div>
                            </div>
                            <div class="num">1</div>
                        </div>
                    </div>
                </div>
                <div class="tip-box card"></div>
            </div>
            <div class="right">
                <router-view></router-view>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, inject } from 'vue'
import { useRoute } from 'vue-router'
import { getSquareUserInfo } from '@/apis/square'

const route = useRoute()

onMounted(()=>{
    getUserInfo()
})

// 获取经验广场用户信息
const getUserInfo = async() => {
    const res = await getSquareUserInfo()
    console.log("用户信息", res)
}

// 计算当前激活的菜单项
const activeMenu = computed(() => {
    const path = route.path
    if (path.includes('/square/sub')) return '1'
    if (path.includes('/square/follow')) return '2'
    if (path.includes('/square/help')) return '3'
    if (path.includes('/square/settings')) return '4'
    return ''
})

const handleMenuSelect = (index, indexPath) => {
    console.log('菜单选择:', index, indexPath)
}

const { CustormerCtx, openCustormer } = inject('custormer')

// 打开自助客服面板
const openHelpChat = () => {
    openCustormer()
}
</script>

<style lang="scss" scoped>
.base-gc-box {
    background-color: #f1f3f8;
    height: 100%;

    .w {
        display: flex;
        height: 100%;
        align-items: start;
        padding: 32px 40px;
        padding-bottom: 0;
        gap: 32px;

        .left {
            display: flex;
            flex-direction: column;
            flex-shrink: 0;
            width: 360px;
            gap: 32px;
            height: 100%;
            flex-shrink: 0;
            overflow: auto;

            &::-webkit-scrollbar {
                display: none;
            }

            .card {
                flex-shrink: 0;
                background: #ffffff;
                border-radius: 30px;
                box-shadow: 5px 6px 15.3px 0px #eaecf5;
            }

            .user-box {
                display: flex;
                flex-direction: column;
                padding: 40px;
                // height: 365px;
                background-image: url(@/assets/images/bj@2x.png);
                background-size: contain;
                background-repeat: no-repeat;

                .avatar {
                    height: 132px;
                    width: 132px;
                    border-radius: 50%;

                    img {
                        width: 100%;
                        height: 100%;
                    }
                }

                .user-title {
                    display: flex;
                    align-items: center;
                    margin-top: 16px;
                    margin-bottom: 8px;
                    gap: 8px;

                    h3 {
                        font-size: 24px;
                    }

                    .rz-icon {
                        width: 22px;
                        height: 24px;
                    }
                }

                .sub {
                    font-size: 20px;
                }

                .btn-box {
                    margin-top: 24px;
                    display: flex;
                    gap: 15px;

                    .btn {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 16px;
                        gap: 2px;
                        height: 38px;
                        width: 120px;
                        background: #f7f7f7;
                        border-radius: 28px;

                        &.master {
                            color: #f39d27;
                            background-color: #fdf5e9;

                            &::before {
                                display: flex;
                                content: '';
                                width: 22px;
                                height: 22px;
                                background-image: url('@/assets/images/招聘大师 icon@2x.png');
                                background-size: 100% 100%;
                            }
                        }

                        &.diligent {
                            color: #27ae60;
                            background-color: #e9f6ef;

                            &::before {
                                display: flex;
                                content: '';
                                width: 22px;
                                height: 22px;
                                background-image: url('@/assets/images/尽职认证 icon@2x.png');
                                background-size: 100% 100%;
                            }
                        }
                    }
                }

                .sub-btn {
                    margin-top: 24px;
                    flex-shrink: 0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 60px;
                    border-radius: 4px;
                    background-color: #f7f7f7;
                    font-size: 18px;
                }
            }

            .router-list {
                padding: 24px;

                :deep(.custom-menu) {
                    border: none;
                    background: transparent;

                    .el-menu-item,
                    .el-sub-menu__title {
                        height: 60px;
                        line-height: 60px;
                        display: flex;
                        align-items: center;
                    }

                    .el-menu-item.is-active {
                        background-color: #fdf3e386;
                        border-radius: 8px;

                        span {
                            font-weight: 800;
                            color: transparent;
                            background-clip: text;
                            background-image: var(--background-golden);
                        }
                    }

                    .menu-item-content {
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        width: 100%;

                        img {
                            width: 22px;
                            height: 22px;
                        }

                        span {
                            font-size: 16px;
                            flex: 1;
                        }

                        .num {
                            display: flex;
                            background-color: #ff5f57;
                            border-radius: 50%;
                            justify-content: center;
                            align-items: center;
                            color: #fff;
                            width: 22px;
                            height: 22px;
                            font-size: 12px;
                        }
                    }

                    .submenu-item {
                        padding-left: 30px;
                        font-size: 14px;
                    }

                    .el-sub-menu {
                        .el-sub-menu__title {
                            .el-icon {
                                color: #666;
                            }
                        }

                        .el-menu-item {
                            height: 50px;
                            line-height: 50px;
                            min-width: 0;
                        }
                    }
                }
            }

            .contact-box {
                display: flex;
                flex-direction: column;
                overflow: hidden;
                height: 402px;

                .top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 40px 24px;
                    padding-bottom: 16px;

                    h3 {
                        font-size: 24px;
                    }

                    .all {
                        display: flex;
                        align-items: center;
                        font-size: 16px;
                        color: #666666;
                        gap: 2px;

                        img.more-icon {
                            width: 20px;
                            height: 20px;
                        }
                    }
                }

                .chat-box {
                    flex: 1;
                    overflow: auto;
                    padding: 0 24px;
                    margin-bottom: 38px;
                    gap: 8px;

                    .item {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        padding: 11px 16px;
                        gap: 8px;

                        &:hover {
                            border-radius: 6px;
                            background-color: #f2f2f2;
                        }

                        img.chat-avatar {
                            border-radius: 50%;
                            height: 42px;
                            width: 42px;
                        }

                        .chat-sub {
                            flex: 1;
                            display: flex;
                            flex-direction: column;
                            gap: 2px;

                            .chat-item-top {
                                display: flex;
                                align-items: center;
                                gap: 4px;

                                h3 {
                                    font-size: 16px;
                                }

                                span {
                                    font-size: 14px;
                                    color: #666666;
                                }
                            }

                            .chat-status {
                                display: flex;
                                align-items: center;
                                gap: 2px;
                                font-size: 14px;
                                color: #9e9e9e;

                                &::before {
                                    content: '';
                                    display: flex;
                                    width: 8px;
                                    height: 8px;
                                    border-radius: 50%;
                                    background-color: #27ae60;
                                }
                            }
                        }

                        .num {
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            font-size: 12px;
                            color: #fff;
                            border-radius: 50%;
                            background-color: #FF5F57;
                            width: 22px;
                            height: 22px;
                        }
                    }
                }
            }

            .tip-box {
                height: 154px;
                background-image: url('@/assets/images/创作者守则 banner@2x.png');
                background-size: 100% 100%;
            }
        }

        .right {
            flex: 1;
            height: 100%;
            flex-shrink: 0;
            overflow: auto;

            &::-webkit-scrollbar {
                display: none;
            }
        }
    }
}
</style>
