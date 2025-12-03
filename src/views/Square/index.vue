<template>
    <div class="base-gc-box">
        <div class="w">
            <div class="left">
                <div class="user-box card">
                    <!-- 加载状态 -->
                    <div v-if="loading" class="loading-state">
                        <span>加载中...</span>
                    </div>
                    
                    <!-- 用户信息 -->
                    <template v-else-if="userInfo">
                        <div class="avatar">
                            <img :src="userInfo.avatar || '@/assets/images/大头像@2x.png'" :alt="userInfo.nickName">
                        </div>
                        <div class="user-title">
                            <h3>{{ userInfo.nickName || '用户' }}</h3>
                            <img v-if="userInfo.userType === 'enterprise'" 
                                 src="@/assets/images/企业认证icon@2x.png" 
                                 class="rz-icon"
                                 title="企业认证">
                        </div>
                        
                        <!-- 根据用户类型显示不同信息 -->
                        <span class="sub" v-if="userInfo.userType === 'enterprise' && userInfo.companyName">
                            {{ userInfo.companyName }}
                            <template v-if="userInfo.hrTitle"> · {{ userInfo.hrTitle }}</template>
                        </span>
                        <span class="sub" v-else-if="userInfo.position">
                            {{ userInfo.position }}
                            <template v-if="userInfo.workYears"> · {{ userInfo.workYears }}</template>
                        </span>
                        
                        <!-- 用户描述 -->
                        <p v-if="userInfo.description" class="description">
                            {{ userInfo.description }}
                        </p>
                        
                        <!-- 标签 -->
                        <div v-if="userInfo.label" class="label-box">
                            <span class="label-tag" v-for="tag in (userInfo.label || '').split(',')" :key="tag">
                                {{ tag }}
                            </span>
                        </div>
                        
                        <div class="btn-box">
                            <div class="btn master">招聘大师</div>
                            <div class="btn diligent">尽职认证</div>
                        </div>
                        <div class="sub-btn" @click="$router.push('/square')">我的主页</div>
                    </template>
                    
                    <!-- 空状态 -->
                    <div v-else class="empty-state">
                        <span>暂无用户信息</span>
                    </div>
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
<!--                            <el-menu-item index="1-2" @click="$router.push('/square/sub/comments')">-->
<!--                                <div class="submenu-item">评论管理</div>-->
<!--                            </el-menu-item>-->
<!--                            <el-menu-item index="1-3" @click="$router.push('/square/sub/likes')">-->
<!--                                <div class="submenu-item">点赞管理</div>-->
<!--                            </el-menu-item>-->
                        </el-sub-menu>

                        <el-menu-item index="2" @click="$router.push('/square/follow')">
                            <div class="menu-item-content">
                                <img src="@/assets/images/我的关注 icon@2x.png" />
                                <span>我的关注</span>
<!--                                <div class="num">22</div>-->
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
<!--                                <div class="num">1</div>-->
                            </div>
                        </el-menu-item>
                    </el-menu>
                </div>

                <div class="contact-box card">
                    <div class="top">
                        <h3>最近联系人</h3>
                        <div class="all" @click="handleContactTypeChange('all')">
                            全部
                            <img src="@/assets/images/icon2.png" class="more-icon">
                        </div>
                    </div>
                    
                    <!-- 加载状态 -->
                    <div v-if="contactLoading" class="contact-loading">
                        <span>加载中...</span>
                    </div>
                    
                    <!-- 联系人列表 -->
                    <div v-else-if="contactList.length > 0" class="chat-box">
                        <div 
                            class="item" 
                            v-for="contact in contactList" 
                            :key="contact.userId"
                            :title="`${formatLastTime(contact.lastTime)} · ${contact.lastInteraction || '最近互动'}`">
                            <img 
                                :src="contact.avatar || '@/assets/images/头像333@2x.png'" 
                                class="chat-avatar"
                                :alt="contact.nickName">
                            <div class="chat-sub">
                                <div class="chat-item-top">
                                    <h3>{{ contact.nickName || '用户' }}</h3>
                                    <span class="contact-type">{{ contact.contactType === 'chat' ? '聊天' : '互动' }}</span>
                                </div>
                                <div class="chat-status" :class="{ online: contact.unreadCount > 0 }">
                                    {{ contact.lastInteraction || '最近联系' }}
                                </div>
                            </div>
                            <div v-if="contact.unreadCount > 0" class="num">{{ contact.unreadCount }}</div>
                        </div>
                    </div>
                    
                    <!-- 空状态 -->
                    <div v-else class="contact-empty">
                        <span>暂无联系人</span>
                    </div>
                </div>
                <div class="tip-box card"></div>
            </div>
            <div class="right">
                <router-view v-if="isLoggedIn"></router-view>
                <TouristCode v-else></TouristCode>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, inject, provide } from 'vue'
import { useRoute } from 'vue-router'
import { getSquareUserInfo, getRecentContacts } from '@/apis/square'
import TouristCode from './components/TouristCode.vue';
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user';
const userStore = useUserStore()

const route = useRoute()

// 用户信息
const userInfo = ref(null)
const loading = ref(false)

// 最近联系人
const contactList = ref([])
const contactLoading = ref(false)
const contactType = ref('all') // all, chat, interaction

// 向子组件提供用户信息
provide('squareUserInfo', userInfo)

onMounted(() => {
    if(userStore.userInfo){
        getUserInfo()
        getRecentContactList()
    }

})

// 使用计算属性确保响应式更新
const isLoggedIn = computed(() => {
  const userInfo = userStore.userInfo
  // 检查 userInfo 是否存在且有实际内容（至少有一个属性）
  return userInfo !== null && userInfo !== undefined && typeof userInfo === 'object' && Object.keys(userInfo).length > 0
})

// 获取经验广场用户信息
const getUserInfo = async () => {
    try {
        loading.value = true
        const response = await getSquareUserInfo()
        
        console.log('📋 [广场用户信息]', response)
        if(response){
            if (response.code === 200 && response.data) {
                userInfo.value = response.data
                console.log('✅ 用户信息加载成功:', userInfo.value)
            } else {
                ElMessage.error(response.message || '获取用户信息失败')
            }            
        }

    } catch (error) {
        // console.error('❌ 获取用户信息失败:', error)
        // ElMessage.error('获取用户信息失败')
    } finally {
        loading.value = false
    }
}

// 获取最近联系人列表
const getRecentContactList = async (type = 'all') => {
    try {
        contactLoading.value = true
        const response = await getRecentContacts(1, 20, type)
        
        console.log('📋 [最近联系人-原始响应]', response)
        
        // 兼容两种返回格式
        let data = response
        if (response.code === 200 && response.data) {
            data = response.data
        }
        
        if (data && (data.items || Array.isArray(data))) {
            contactList.value = data.items || data || []
            console.log('✅ 最近联系人加载成功，共', contactList.value.length, '位')
        } else {
            console.warn('⚠️ 数据格式异常:', response)
            contactList.value = []
        }
    } catch (error) {
      //  console.error('❌ 获取最近联系人失败:', error)
        contactList.value = []
    } finally {
        contactLoading.value = false
    }
}

// 切换联系人类型
const handleContactTypeChange = (type) => {
    contactType.value = type
    getRecentContactList(type)
}

// 格式化最近互动时间
const formatLastTime = (timeString) => {
    if (!timeString) return ''
    const date = new Date(timeString)
    const now = new Date()
    const diff = now - date
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)
    
    if (seconds < 60) return '刚刚'
    if (minutes < 60) return `${minutes}分钟前`
    if (hours < 24) return `${hours}小时前`
    if (days < 7) return `${days}天前`
    
    return date.toLocaleDateString('zh-CN', {
        month: '2-digit',
        day: '2-digit'
    })
}

// 格式化时间
const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    })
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
                min-height: 365px;
                background-image: url(@/assets/images/bj@2x.png);
                background-size: contain;
                background-repeat: no-repeat;

                .loading-state,
                .empty-state {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    min-height: 200px;
                    color: #999;
                    font-size: 16px;
                }

                .avatar {
                    height: 132px;
                    width: 132px;
                    border-radius: 50%;
                    overflow: hidden;
                    border: 3px solid #f5f5f5;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

                    img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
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
                        font-weight: 600;
                    }

                    .rz-icon {
                        width: 22px;
                        height: 24px;
                        cursor: help;
                    }
                }

                .sub {
                    font-size: 20px;
                    color: #666;
                }
                
                .description {
                    margin-top: 12px;
                    font-size: 14px;
                    color: #999;
                    line-height: 1.6;
                    max-height: 60px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                }
                
                .label-box {
                    margin-top: 12px;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                    
                    .label-tag {
                        padding: 4px 12px;
                        background: rgba(181, 133, 66, 0.1);
                        border-radius: 12px;
                        font-size: 12px;
                        color: #b58542;
                    }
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
                    cursor: pointer;
                    transition: all 0.3s;
                    
                    &:hover {
                        background-color: #ececec;
                    }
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
