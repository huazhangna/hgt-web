<template>
    <div class="setting-base-box">
        <!-- 加载状态 -->
        <div v-if="loading && !userInfo" class="loading-box">
            <span>加载中...</span>
        </div>
        
        <!-- 用户设置 -->
        <div v-else-if="userInfo" class="setting-box">
            <h3 class="title">账号设置</h3>
            <div class="setting-list-box">
                <!-- 头像设置 -->
                <div class="item">
                    <div class="left">广场头像</div>
                    <div class="content">
                        <img 
                            :src="userInfo.avatar || '@/assets/images/头像99@2x.png'" 
                            alt="用户头像" 
                            class="avatar">
                        <div class="tip">
                            <img src="@/assets/images/提示 icon3@2x.png" alt="" class="tip-icon">
                            头像规范
                        </div>
                    </div>
                    <div class="right">
                        <div class="use-num">
                            {{ getRemainDays(userInfo.avatarUptime) > 0 
                                ? `${getRemainDays(userInfo.avatarUptime)}天后可修改` 
                                : '每月仅限修改一次' }}
                        </div>
                        <div 
                            class="btn" 
                            @click="handleChangeAvatar"
                            :class="{ disabled: loading }">
                            <span>{{ loading ? '上传中...' : '修改' }}</span>
                        </div>
                    </div>
                </div>
                
                <!-- 昵称设置 -->
                <div class="item">
                    <div class="left">广场昵称</div>
                    <div class="content">
                        <span class="b">{{ userInfo.nickName || '未设置昵称' }}</span>
                    </div>
                    <div class="right">
                        <div class="use-num">
                            {{ getRemainDays(userInfo.nickNameUptime) > 0 
                                ? `${getRemainDays(userInfo.nickNameUptime)}天后可修改` 
                                : '每月仅限修改一次' }}
                        </div>
                        <div 
                            class="btn" 
                            @click="handleChangeNickname"
                            :class="{ disabled: loading }">
                            <span>修改</span>
                        </div>
                    </div>
                </div>
                
                <!-- 简介设置 -->
                <div class="item">
                    <div class="left">广场简介</div>
                    <div class="content">
                        <span class="b">{{ userInfo.description || '未设置简介' }}</span>
                    </div>
                    <div class="right">
                        <div class="use-num">
                            {{ getRemainDays(userInfo.descriptionUptime) > 0 
                                ? `${getRemainDays(userInfo.descriptionUptime)}天后可修改` 
                                : '每月仅限修改一次' }}
                        </div>
                        <div 
                            class="btn" 
                            @click="handleChangeDescription"
                            :class="{ disabled: loading }">
                            <span>修改</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- 空状态 -->
        <div v-else class="empty-box">
            <span>获取用户信息失败</span>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import { getSquareUserInfo, updateSquareUserInfo } from '@/apis/square'
import { uploadAvatar } from '@/apis/file'
import { ElMessage, ElMessageBox } from 'element-plus'

// 用户信息
const userInfo = ref(null)
const loading = ref(false)

// 获取父组件传递的用户信息（如果有）
const squareUserInfo = inject('squareUserInfo', null)

onMounted(() => {
    // 如果父组件有提供用户信息，直接使用
    if (squareUserInfo && squareUserInfo.value) {
        userInfo.value = squareUserInfo.value
        console.log('✅ 从父组件获取用户信息')
    } else {
        // 否则重新获取
        getUserInfo()
    }
})

// 获取用户信息
const getUserInfo = async () => {
    try {
        loading.value = true
        const response = await getSquareUserInfo()
        
        console.log('📋 [设置页-用户信息]', response)
        
        if (response.code === 200 && response.data) {
            userInfo.value = response.data
            console.log('✅ 用户信息加载成功')
        } else {
            ElMessage.error(response.message || '获取用户信息失败')
        }
    } catch (error) {
        console.error('❌ 获取用户信息失败:', error)
        ElMessage.error('获取用户信息失败')
    } finally {
        loading.value = false
    }
}

// 修改头像
const avatarInput = ref(null)
const handleChangeAvatar = () => {
    // 检查是否可以修改（每月限制一次）
    if (userInfo.value?.avatarUptime) {
        const lastUpdate = new Date(userInfo.value.avatarUptime)
        const now = new Date()
        const daysDiff = Math.floor((now - lastUpdate) / (1000 * 60 * 60 * 24))
        
        if (daysDiff < 30) {
            ElMessage.warning(`头像每月仅限修改一次，距离下次修改还有 ${30 - daysDiff} 天`)
            return
        }
    }
    
    // 创建文件选择器
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    
    input.onchange = async (e) => {
        const file = e.target.files[0]
        if (!file) return
        
        // 检查文件大小（限制2MB）
        if (file.size > 2 * 1024 * 1024) {
            ElMessage.warning('头像大小不能超过2MB')
            return
        }
        
        try {
            loading.value = true
            ElMessage.info('正在上传头像...')
            
            // 1. 先上传图片到服务器
            const uploadResponse = await uploadAvatar(file)
            
            console.log('📤 [头像上传响应]', uploadResponse)
            
            // 兼容两种返回格式
            let uploadData = uploadResponse
            if (uploadResponse.code === 200 && uploadResponse.data) {
                uploadData = uploadResponse.data
            }
            
            if (uploadData && ((Array.isArray(uploadData) && uploadData[0]) || uploadData.url)) {
                const newAvatarUrl = Array.isArray(uploadData) ? uploadData[0].url : uploadData.url
                
                console.log('✅ 头像上传成功，URL:', newAvatarUrl)
                
                // 2. 调用更新用户信息接口
                const updateResponse = await updateSquareUserInfo({
                    nickName: userInfo.value.nickName,
                    avatar: newAvatarUrl,
                    description: userInfo.value.description
                })
                
                console.log('📤 [更新用户信息响应]', updateResponse)
                
                // 兼容返回格式
                if (updateResponse.code === 200 || updateResponse.success || updateResponse) {
                    // 更新本地数据
                    userInfo.value.avatar = newAvatarUrl
                    userInfo.value.avatarUptime = new Date().toISOString()
                    
                    // 同步更新父组件数据
                    if (squareUserInfo && squareUserInfo.value) {
                        squareUserInfo.value.avatar = newAvatarUrl
                        squareUserInfo.value.avatarUptime = new Date().toISOString()
                    }
                    
                    ElMessage.success('头像修改成功！')
                    console.log('✅ 头像更新成功')
                } else {
                    ElMessage.error(updateResponse.message || '头像更新失败')
                }
            } else {
                ElMessage.error(uploadResponse.message || '头像上传失败')
            }
        } catch (error) {
            console.error('❌ 头像修改失败:', error)
            ElMessage.error('头像修改失败: ' + (error.message || '未知错误'))
        } finally {
            loading.value = false
        }
    }
    
    input.click()
}

// 修改昵称
const handleChangeNickname = async () => {
    // 检查是否可以修改
    if (userInfo.value?.nickNameUptime) {
        const lastUpdate = new Date(userInfo.value.nickNameUptime)
        const now = new Date()
        const daysDiff = Math.floor((now - lastUpdate) / (1000 * 60 * 60 * 24))
        
        if (daysDiff < 30) {
            ElMessage.warning(`昵称每月仅限修改一次，距离下次修改还有 ${30 - daysDiff} 天`)
            return
        }
    }
    
    try {
        const { value: newNickname } = await ElMessageBox.prompt('请输入新的昵称', '修改昵称', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValue: userInfo.value?.nickName || '',
            inputPattern: /^.{2,20}$/,
            inputErrorMessage: '昵称长度应为2-20个字符'
        })
        
        if (newNickname && newNickname !== userInfo.value?.nickName) {
            loading.value = true
            
            // 调用更新用户信息接口
            const updateResponse = await updateSquareUserInfo({
                nickName: newNickname,
                avatar: userInfo.value.avatar,
                description: userInfo.value.description
            })
            
            console.log('📤 [更新昵称响应]', updateResponse)
            
            // 兼容返回格式
            if (updateResponse.code === 200 || updateResponse.success || updateResponse) {
                // 更新本地数据
                userInfo.value.nickName = newNickname
                userInfo.value.nickNameUptime = new Date().toISOString()
                
                // 同步更新父组件数据
                if (squareUserInfo && squareUserInfo.value) {
                    squareUserInfo.value.nickName = newNickname
                    squareUserInfo.value.nickNameUptime = new Date().toISOString()
                }
                
                ElMessage.success('昵称修改成功！')
                console.log('✅ 昵称修改成功:', newNickname)
            } else {
                ElMessage.error(updateResponse.message || '昵称更新失败')
            }
            
            loading.value = false
        }
    } catch (error) {
        loading.value = false
        // 用户取消不报错
        if (error !== 'cancel') {
            console.error('❌ 昵称修改失败:', error)
            ElMessage.error('昵称修改失败: ' + (error.message || '未知错误'))
        }
    }
}

// 修改简介
const handleChangeDescription = async () => {
    // 检查是否可以修改
    if (userInfo.value?.descriptionUptime) {
        const lastUpdate = new Date(userInfo.value.descriptionUptime)
        const now = new Date()
        const daysDiff = Math.floor((now - lastUpdate) / (1000 * 60 * 60 * 24))
        
        if (daysDiff < 30) {
            ElMessage.warning(`简介每月仅限修改一次，距离下次修改还有 ${30 - daysDiff} 天`)
            return
        }
    }
    
    try {
        const { value: newDescription } = await ElMessageBox.prompt('请输入新的简介', '修改简介', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValue: userInfo.value?.description || '',
            inputType: 'textarea',
            inputPattern: /^.{10,200}$/,
            inputErrorMessage: '简介长度应为10-200个字符'
        })
        
        if (newDescription && newDescription !== userInfo.value?.description) {
            loading.value = true
            
            // 调用更新用户信息接口
            const updateResponse = await updateSquareUserInfo({
                nickName: userInfo.value.nickName,
                avatar: userInfo.value.avatar,
                description: newDescription
            })
            
            console.log('📤 [更新简介响应]', updateResponse)
            
            // 兼容返回格式
            if (updateResponse.code === 200 || updateResponse.success || updateResponse) {
                // 更新本地数据
                userInfo.value.description = newDescription
                userInfo.value.descriptionUptime = new Date().toISOString()
                
                // 同步更新父组件数据
                if (squareUserInfo && squareUserInfo.value) {
                    squareUserInfo.value.description = newDescription
                    squareUserInfo.value.descriptionUptime = new Date().toISOString()
                }
                
                ElMessage.success('简介修改成功！')
                console.log('✅ 简介修改成功:', newDescription)
            } else {
                ElMessage.error(updateResponse.message || '简介更新失败')
            }
            
            loading.value = false
        }
    } catch (error) {
        loading.value = false
        // 用户取消不报错
        if (error !== 'cancel') {
            console.error('❌ 简介修改失败:', error)
            ElMessage.error('简介修改失败: ' + (error.message || '未知错误'))
        }
    }
}

// 计算剩余可修改天数
const getRemainDays = (lastUpdateTime) => {
    if (!lastUpdateTime) return 0
    const lastUpdate = new Date(lastUpdateTime)
    const now = new Date()
    const daysDiff = Math.floor((now - lastUpdate) / (1000 * 60 * 60 * 24))
    const remainDays = 30 - daysDiff
    return remainDays > 0 ? remainDays : 0
}
</script>

<style lang="scss" scoped>
.setting-base-box {
    display: flex;
    height: 100%;
    padding: 32px 40px;

    .loading-box,
    .empty-box {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 60px 0;
        background: #ffffff;
        border-radius: 20px;
        color: #999;
        font-size: 16px;
    }

    .setting-box {
        width: 100%;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        padding: 32px;
        min-height: 377px;
        background: #ffffff;
        border-radius: 20px;
        gap: 32px;

        h3.title {
            font-size: 22px;
        }

        .setting-list-box {
            display: flex;
            flex-direction: column;

            span.b {
                font-size: 14px;
                color: #000;
            }

            .item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 24px;
                font-size: 16px;
                min-height: 73px;
                padding: 24px 0;
                color: #666666;
            }

            .content {
                flex: 1;
                flex-shrink: 0;
                display: flex;
                align-items: center;
                gap: 8px;

                img.avatar {
                    height: 56px;
                    width: 56px;
                    border-radius: 50%;
                    overflow: hidden;
                    object-fit: cover;
                    border: 2px solid #f5f5f5;
                }

                .tip {
                    display: flex;
                    align-items: center;
                    font-size: 14px;
                    gap: 4px;
                    cursor: help;

                    img.tip-icon {
                        width: 16px;
                        height: 16px;
                    }
                    
                    &:hover {
                        color: #b58542;
                    }
                }
            }

            .right {
                display: flex;
                justify-content: end;
                align-items: center;
                gap: 8px;

                .use-num {
                    font-size: 14px;
                    color: #999;
                }

                .btn {
                    padding: 6px 16px;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.3s;
                    user-select: none;

                    &:hover:not(.disabled) {
                        background-image: var(--background-lightGolden3);

                        span {
                            font-weight: 800;
                        }
                    }
                    
                    &.disabled {
                        opacity: 0.6;
                        cursor: not-allowed;
                    }

                    span {
                        font-weight: 400;
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }
                }
            }
        }
    }
}
</style>