<template>
    <div class="base-gc-box">
        <div class="left">
            <!-- 用户信息卡片 -->
            <div class="user-box card" v-loading="userLoading">
                <div class="avatar">
                    <img :src="userInfo?.avatar || '@/assets/images/大头像@2x.png'" :alt="userInfo?.nickName">
                </div>
                <div class="user-title">
                    <h3>{{ userInfo?.nickName || '加载中...' }}</h3>
                    <img v-if="userInfo?.userType === 'enterprise'" src="@/assets/images/企业认证icon@2x.png" class="rz-icon">
                </div>
                <span class="sub">
                    {{ userInfo?.companyName || '公司名称' }} · {{ userInfo?.hrTitle || 'HR' }}
                </span>
                <div class="btn-box">
                    <div class="btn master">招聘大师</div>
                    <div class="btn diligent">尽职认证</div>
                </div>
            </div>
            
            <!-- 最近联系人 -->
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
            <DynamicView></DynamicView>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getSquareUserInfo, getRecentContacts } from '@/apis/square';
import { ElMessage } from 'element-plus';
import DynamicView from './components/DynamicView.vue';

// 用户信息
const userInfo = ref(null);
const userLoading = ref(false);

// 最近联系人
const contactList = ref([]);
const contactLoading = ref(false);
const contactType = ref('all'); // all, chat, interaction

onMounted(() => {
    getUserInfo();
    getRecentContactList();
});

// 获取用户信息
const getUserInfo = async () => {
    try {
        userLoading.value = true;
        const response = await getSquareUserInfo();
        
        console.log('📋 [企业端-广场用户信息]', response);
        
        if (response.code === 200 && response.data) {
            userInfo.value = response.data;
            console.log('✅ 企业用户信息加载成功:', userInfo.value);
        } else {
            ElMessage.error(response.message || '获取用户信息失败');
        }
    } catch (error) {
        console.error('❌ 获取用户信息失败:', error);
        ElMessage.error('获取用户信息失败');
    } finally {
        userLoading.value = false;
    }
};

// 获取最近联系人列表
const getRecentContactList = async (type = 'all') => {
    try {
        contactLoading.value = true;
        const response = await getRecentContacts(1, 20, type);
        
        console.log('📋 [企业端-最近联系人]', response);
        
        // 兼容两种返回格式
        let data = response;
        if (response.code === 200 && response.data) {
            data = response.data;
        }
        
        if (data && (data.items || Array.isArray(data))) {
            contactList.value = data.items || data || [];
            console.log('✅ 最近联系人加载成功，共', contactList.value.length, '位');
        } else {
            console.warn('⚠️ 数据格式异常:', response);
            contactList.value = [];
        }
    } catch (error) {
        console.error('❌ 获取最近联系人失败:', error);
        contactList.value = [];
    } finally {
        contactLoading.value = false;
    }
};

// 切换联系人类型
const handleContactTypeChange = (type) => {
    contactType.value = type;
    getRecentContactList(type);
};

// 格式化最近互动时间
const formatLastTime = (timeString) => {
    if (!timeString) return '';
    const date = new Date(timeString);
    const now = new Date();
    const diff = now - date;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (seconds < 60) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    
    return date.toLocaleDateString('zh-CN', {
        month: '2-digit',
        day: '2-digit'
    });
};
</script>

<style lang="scss" scoped>
.base-gc-box {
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
            height: 365px;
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
            
            .contact-loading,
            .contact-empty {
                flex: 1;
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 60px 24px;
                color: #999;
                font-size: 14px;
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
</style>