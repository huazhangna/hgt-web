<template>
    <div class="basic-info-settings">
        <!-- 页面头部 -->
        <div class="page-header">
            <div class="header-content">
                <h1 class="page-title">个人信息设置</h1>
                <!-- <p class="page-description">基础信息会同步到所有角色（求职者、招聘者等），修改后所有角色都会使用新的信息</p> -->
            </div>
            <div class="header-actions">
                <el-button 
                    @click="goToResume"
                    class="resume-btn-header"
                >
                    在线简历
                </el-button>
            </div>
        </div>

        <!-- 主要内容区域 -->
        <div class="content-wrapper">
            <!-- 头像设置卡片 -->
            <div class="settings-card avatar-card">
                <div class="card-header">
                    <div class="header-info">
                        <h3 class="card-title">
                            <span class="icon">👤</span>
                            头像设置
                        </h3>
                        <p class="card-hint">此头像将同步到所有角色</p>
                    </div>
                </div>
                <div class="card-body">
                    <div class="avatar-section">
                        <div class="avatar-wrapper">
                            <div class="avatar-display">
                                <img v-if="formData.avatar" :src="formData.avatar" class="avatar-img" />
                                <div v-else class="avatar-placeholder">
                                    <span class="avatar-text">{{ (formData.nickname || '用')?.charAt(0) }}</span>
                                </div>
                                <div class="avatar-overlay" @click="triggerFileInput" :class="{ uploading: uploading }">
                                    <input type="file" ref="fileInput" style="display: none;" accept="image/*" @change="handleFileChange">
                                    <div v-if="!uploading" class="upload-content">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 15V3M12 3L8 7M12 3L16 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M2 17L2 19C2 20.1046 2.89543 21 4 21L20 21C21.1046 21 22 20.1046 22 19L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <span>更换头像</span>
                                    </div>
                                    <div v-else class="upload-loading">
                                        <div class="spinner"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="avatar-tips">
                            <p>支持 JPG、PNG 格式，文件大小不超过 5MB</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 基础信息设置卡片 -->
            <div class="settings-card">
                <div class="card-header">
                    <div class="header-info">
                        <h3 class="card-title">
                            <span class="icon">📝</span>
                            基本信息
                        </h3>
                        <!-- <p class="card-hint">以下信息将同步到所有角色</p> -->
                    </div>
                </div>
                <div class="card-body">
                    <div class="form-grid">
                        <!-- 姓名（显示用户昵称） -->
                        <div class="form-item">
                            <label class="form-label">
                                <span class="label-text">姓名</span>
                                <span class="label-required">*</span>
                            </label>
                            <div class="form-control">
                                <el-input 
                                    v-model="formData.nickname" 
                                    placeholder="请输入姓名（2-24字符）" 
                                    maxlength="24"
                                    :disabled="saving"
                                    size="large"
                                    class="custom-input"
                                />
                            </div>
                        </div>

                        <!-- 性别 -->
                        <div class="form-item">
                            <label class="form-label">
                                <span class="label-text">性别</span>
                            </label>
                            <div class="form-control">
                                <el-select 
                                    v-model="formData.gender" 
                                    placeholder="请选择性别" 
                                    size="large"
                                    :disabled="saving"
                                    class="custom-select"
                                    style="width: 100%"
                                >
                                    <el-option label="男" value="MALE" />
                                    <el-option label="女" value="FEMALE" />
                                    <el-option label="其他" value="OTHER" />
                                </el-select>
                            </div>
                        </div>

                        <!-- 手机号 -->
                        <div class="form-item">
                            <label class="form-label">
                                <span class="label-text">手机号</span>
                                <span class="label-required">*</span>
                            </label>
                            <div class="form-control">
                                <el-input 
                                    v-model="formData.phone" 
                                    placeholder="请输入手机号（11位数字）" 
                                    maxlength="11"
                                    :disabled="saving"
                                    size="large"
                                    class="custom-input"
                                />
                            </div>
                            <!-- 如果手机号改变，显示验证码输入 -->
                            <div v-if="isPhoneChanged" class="verification-section">
                                <div class="verification-input-wrapper">
                                    <el-input 
                                        v-model="formData.phoneCode" 
                                        placeholder="请输入6位验证码" 
                                        maxlength="6"
                                        :disabled="saving"
                                        size="large"
                                        class="custom-input verification-input"
                                    />
                                    <el-button 
                                        type="primary"
                                        :disabled="codeCountdown > 0 || sendingCode || saving || !isValidPhone"
                                        :loading="sendingCode"
                                        @click="handleSendPhoneCode"
                                        class="send-code-btn"
                                    >
                                        {{ codeCountdown > 0 ? `${codeCountdown}秒后重发` : '发送验证码' }}
                                    </el-button>
                                </div>
                                <p class="verification-hint">修改手机号需要验证码验证</p>
                            </div>
                        </div>

                        <!-- 邮箱 -->
                        <div class="form-item">
                            <label class="form-label">
                                <span class="label-text">邮箱</span>
                            </label>
                            <div class="form-control">
                                <el-input 
                                    v-model="formData.email" 
                                    placeholder="请输入邮箱地址" 
                                    type="email"
                                    :disabled="saving"
                                    size="large"
                                    class="custom-input"
                                />
                            </div>
                        </div>

                        <!-- 微信号 -->
                        <div class="form-item">
                            <label class="form-label">
                                <span class="label-text">微信号</span>
                            </label>
                            <div class="form-control">
                                <el-input 
                                    v-model="formData.wechat" 
                                    placeholder="请输入微信号（最多20字符）" 
                                    maxlength="20"
                                    :disabled="saving"
                                    size="large"
                                    class="custom-input"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 操作按钮 -->
            <div class="action-bar">
                <el-button 
                    size="large" 
                    @click="handleCancel"
                    :disabled="saving"
                    class="cancel-btn"
                >
                    取消
                </el-button>
                <el-button 
                    type="primary" 
                    size="large" 
                    @click="handleSave"
                    :loading="saving"
                    class="save-btn"
                >
                    {{ saving ? '保存中...' : '保存修改' }}
                </el-button>
            </div>
        </div>
        <FooterView></FooterView>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElButton } from 'element-plus'
import { GetUserDetailAPI, UpdateAvatar, updateBasicInfoAPI, updateUserInfo, updatePhoneCode, updatePhone } from '@/apis/user'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'
import FooterView from '@/components/FooterView.vue'

const router = useRouter()
const userStore = useUserStore()
const fileInput = ref(null)
const saving = ref(false)
const uploading = ref(false)
const sendingCode = ref(false)
const codeCountdown = ref(0)

const formData = reactive({
    nickname: '', // 姓名就是昵称
    avatar: '',
    gender: '',
    phone: '',
    phoneCode: '', // 手机号验证码
    email: '',
    wechat: ''
})

// 原始数据备份（用于取消编辑时恢复）
const originalData = reactive({
    nickname: '',
    avatar: '',
    gender: '',
    phone: '',
    email: '',
    wechat: ''
})

// 获取用户信息
const getUserInfo = async () => {
    try {
        const res = await GetUserDetailAPI()
        if (res.code === 200 && res.data) {
            const user = res.data.user || res.data
            // 姓名就是昵称，优先使用 nickname，如果没有则使用 name
            formData.nickname = user.nickname || user.name || ''
            formData.avatar = user.avatar || ''
            formData.gender = user.gender || ''
            formData.phone = user.phone || ''
            formData.email = user.email || ''
            formData.wechat = user.wechat || ''
            
            // 备份原始数据
            originalData.nickname = formData.nickname || ''
            originalData.avatar = formData.avatar || ''
            originalData.gender = formData.gender || ''
            originalData.phone = formData.phone || ''
            originalData.email = formData.email || ''
            originalData.wechat = formData.wechat || ''
            // 重置验证码
            formData.phoneCode = ''
            codeCountdown.value = 0
        }
    } catch (error) {
        console.error('获取用户信息失败:', error)
        ElMessage.error('获取用户信息失败')
    }
}

// 计算属性：手机号是否改变
const isPhoneChanged = computed(() => {
    const currentPhone = (formData.phone || '').toString().trim()
    const originalPhone = (originalData.phone || '').toString().trim()
    // 如果当前手机号不为空，且与原始手机号不同，则显示验证码
    return currentPhone !== '' && currentPhone !== originalPhone
})

// 计算属性：手机号格式是否有效
const isValidPhone = computed(() => {
    return /^1[3-9]\d{9}$/.test(formData.phone?.trim() || '')
})

// 触发文件选择
const triggerFileInput = () => {
    if (uploading.value) return
    fileInput.value?.click()
}

// 处理文件选择
const handleFileChange = async (event) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const file = files[0]
    if (!file.type.startsWith('image/')) {
        ElMessage.error('请选择图片文件')
        return
    }

    if (file.size > 5 * 1024 * 1024) {
        ElMessage.error('图片大小不能超过5MB')
        return
    }

    uploading.value = true
    let avatarUrl = null
    
    try {
        // 第一步：上传头像文件到服务器
        console.log('开始上传头像文件...')
        const uploadRes = await UpdateAvatar(file)
        console.log('头像上传接口响应:', uploadRes)
        
        if (uploadRes.code === 200 && uploadRes.data) {
            // 处理响应数据：/file/upload 返回的是 List<FileVO>，需要取第一个元素
            let fileData = uploadRes.data
            if (Array.isArray(fileData)) {
                fileData = fileData[0]
            }
            
            // 获取文件URL（可能是 url 或 path 字段）
            avatarUrl = fileData?.url || fileData?.path
            
            if (avatarUrl) {
                console.log('头像上传成功，URL:', avatarUrl)
            } else {
                console.error('无法从响应中获取头像URL:', fileData)
                ElMessage.error('上传成功，但无法获取头像URL')
                uploading.value = false
                event.target.value = ''
                return
            }
        } else {
            ElMessage.error(uploadRes.message || '头像上传失败')
            uploading.value = false
            event.target.value = ''
            return
        }
    } catch (error) {
        console.error('头像上传失败:', error)
        ElMessage.error('头像上传失败，请重试')
        uploading.value = false
        event.target.value = ''
        return
    }

    // 重置文件输入
    event.target.value = ''

    // 第二步：将头像URL保存到用户表（调用 user/basic-info 接口）
    if (avatarUrl) {
        try {
            // 更新表单数据中的头像URL
            formData.avatar = avatarUrl
            
            // 准备保存到 user/basic-info 接口的数据（包含头像URL和其他字段）
            const basicInfoData = {
                nickname: formData.nickname?.trim() || '',
                avatar: avatarUrl, // 使用上传成功后返回的URL
                gender: formData.gender || '',
                wechat: formData.wechat?.trim() || ''
            }
            
            console.log('准备保存基础信息到 user/basic-info:', basicInfoData)
            
            // 调用 saveBasicInfo，内部会调用 PUT /user/basic-info 接口
            const saveSuccess = await saveBasicInfo(basicInfoData)
            if (saveSuccess) {
                ElMessage.success('头像上传并保存成功')
            } else {
                ElMessage.warning('头像已上传，但保存到用户信息失败，请重试')
            }
        } catch (error) {
            console.error('保存头像URL到 user/basic-info 失败:', error)
            ElMessage.error('保存头像失败，请重试')
        } finally {
            uploading.value = false
        }
    } else {
        console.warn('头像URL为空，无法保存')
        uploading.value = false
    }
}

// 保存基础信息（使用基础信息API，调用 PUT /user/basic-info 接口）
const saveBasicInfo = async (data) => {
    try {
        console.log('调用 updateBasicInfoAPI (PUT /user/basic-info):', data)
        const res = await updateBasicInfoAPI(data)
        console.log('user/basic-info 接口响应:', res)
        
        if (res.code === 200) {
            // 刷新用户信息
            await userStore.fetchUserInfo()
            await getUserInfo() // 重新获取最新数据
            return true
        } else {
            ElMessage.error(res.message || '更新失败')
            return false
        }
    } catch (error) {
        console.error('调用 user/basic-info 接口失败:', error)
        ElMessage.error('更新失败')
        return false
    }
}

// 保存用户信息（使用用户信息API，用于手机号、邮箱）
const saveUserInfo = async (data) => {
    try {
        const res = await updateUserInfo({
            username: data.nickname || formData.nickname, // 姓名就是昵称
            phone: data.phone || formData.phone,
            newEmail: data.email || formData.email,
            nickname: data.nickname || formData.nickname, // 昵称
            avatar: data.avatar || formData.avatar,
            newWechat: data.wechat || formData.wechat
        })
        if (res.code === 200) {
            // 刷新用户信息
            await userStore.fetchUserInfo()
            await getUserInfo() // 重新获取最新数据
            return true
        } else {
            ElMessage.error(res.message || '更新失败')
            return false
        }
    } catch (error) {
        console.error('更新用户信息失败:', error)
        ElMessage.error('更新失败')
        return false
    }
}

// 发送手机号验证码
const handleSendPhoneCode = async () => {
    if (!formData.phone) {
        ElMessage.error('请先输入手机号')
        return
    }
    
    if (!isValidPhone.value) {
        ElMessage.error('请输入正确的手机号格式')
        return
    }
    
    if (formData.phone.trim() === originalData.phone) {
        ElMessage.error('新手机号不能与当前手机号相同')
        return
    }
    
    sendingCode.value = true
    try {
        const res = await updatePhoneCode({ newPhone: formData.phone.trim() })
        if (res.code === 200) {
            ElMessage.success('验证码已发送，请查收短信')
            
            // 开始倒计时
            codeCountdown.value = 60
            const timer = setInterval(() => {
                codeCountdown.value--
                if (codeCountdown.value <= 0) {
                    clearInterval(timer)
                }
            }, 1000)
        } else {
            ElMessage.error(res.message || '验证码发送失败')
        }
    } catch (error) {
        console.error('发送验证码失败:', error)
        // 错误拦截器应该已经显示了错误消息
        // 但如果错误拦截器没有显示（比如网络错误），这里作为备用显示
        const errorMessage = error.response?.data?.message || error.message || '验证码发送失败，请重试'
        // 如果错误对象没有 response（网络错误等），显示错误消息
        if (!error.response) {
            ElMessage.error(errorMessage)
        }
    } finally {
        sendingCode.value = false
    }
}

// 表单验证
const validateForm = () => {
    // 验证姓名（就是昵称）
    if (!formData.nickname || formData.nickname.trim().length < 2) {
        ElMessage.error('姓名长度必须在2-24字符之间')
        return false
    }
    
    // 验证手机号
    if (!formData.phone) {
        ElMessage.error('请输入手机号')
        return false
    }
    if (!/^1[3-9]\d{9}$/.test(formData.phone.trim())) {
        ElMessage.error('请输入正确的手机号格式')
        return false
    }
    
    // 如果手机号改变，需要验证码
    if (isPhoneChanged.value) {
        if (!formData.phoneCode) {
            ElMessage.error('修改手机号需要输入验证码')
            return false
        }
        if (!/^\d{6}$/.test(formData.phoneCode.trim())) {
            ElMessage.error('验证码必须是6位数字')
            return false
        }
    }
    
    // 验证邮箱（如果填写）
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        ElMessage.error('请输入正确的邮箱格式')
        return false
    }
    
    // 验证微信号（如果填写）
    if (formData.wechat && formData.wechat.length > 20) {
        ElMessage.error('微信号长度不能超过20字符')
        return false
    }
    
    return true
}

// 保存所有修改
const handleSave = async () => {
    if (!validateForm()) {
        return
    }
    
    saving.value = true
    try {
        // 保存基础信息（昵称/姓名、头像、性别、微信号）
        const basicInfoData = {
            nickname: formData.nickname?.trim() || '',
            avatar: formData.avatar || '',
            gender: formData.gender || '',
            wechat: formData.wechat?.trim() || ''
        }
        await saveBasicInfo(basicInfoData)
        
        // 如果手机号改变，使用修改手机号接口（带验证码）
        if (isPhoneChanged.value) {
            try {
                const res = await updatePhone({
                    newPhone: formData.phone.trim(),
                    code: formData.phoneCode.trim()
                })
                if (res.code === 200) {
                    ElMessage.success('手机号修改成功')
                    // 更新原始手机号
                    originalData.phone = formData.phone.trim()
                    // 重置验证码
                    formData.phoneCode = ''
                    codeCountdown.value = 0
                } else {
                    ElMessage.error(res.message || '手机号修改失败')
                    saving.value = false
                    return
                }
            } catch (error) {
                console.error('修改手机号失败:', error)
                // 错误拦截器应该已经显示了错误消息
                // 但如果错误拦截器没有显示（比如网络错误），这里作为备用显示
                const errorMessage = error.response?.data?.message || error.message || '手机号修改失败'
                // 如果错误对象没有 response（网络错误等），显示错误消息
                if (!error.response) {
                    ElMessage.error(errorMessage)
                }
                saving.value = false
                return
            }
        } else {
            // 手机号未改变，使用原来的更新接口（用于更新邮箱等）
            const userInfoData = {
                nickname: formData.nickname.trim(), // 姓名就是昵称
                phone: formData.phone.trim(),
                email: formData.email?.trim() || ''
            }
            await saveUserInfo(userInfoData)
        }
        
        ElMessage.success('保存成功')
        
        // 更新原始数据备份
        originalData.nickname = formData.nickname || ''
        originalData.avatar = formData.avatar || ''
        originalData.gender = formData.gender || ''
        originalData.phone = formData.phone || ''
        originalData.email = formData.email || ''
        originalData.wechat = formData.wechat || ''
        
        // 刷新用户信息
        await userStore.fetchUserInfo()
        await getUserInfo()
    } catch (error) {
        console.error('保存失败:', error)
        // 错误拦截器应该已经显示了错误消息
        // 但如果错误拦截器没有显示（比如网络错误），这里作为备用显示
        const errorMessage = error.response?.data?.message || error.message || '保存失败，请重试'
        // 如果错误对象没有 response（网络错误等），显示错误消息
        if (!error.response) {
            ElMessage.error(errorMessage)
        }
    } finally {
        saving.value = false
    }
}

// 取消修改
const handleCancel = () => {
    // 恢复原始数据
    Object.assign(formData, {
        nickname: originalData.nickname,
        avatar: originalData.avatar,
        gender: originalData.gender,
        phone: originalData.phone,
        email: originalData.email,
        wechat: originalData.wechat
    })
    // 重置验证码
    formData.phoneCode = ''
    codeCountdown.value = 0
    ElMessage.info('已取消修改')
}

// 跳转到在线简历
const goToResume = () => {
    router.push({ name: 'user' })
}

onMounted(() => {
    getUserInfo()
})
</script>

<style lang="scss" scoped>
.basic-info-settings {
    min-height: 100vh;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    padding: 40px 24px;
    
    .page-header {
        max-width: 1200px;
        margin: 0 auto 32px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 24px;
        
        .header-content {
            flex: 1;
            
            .page-title {
                font-size: 32px;
                font-weight: 700;
                color: #1a1a1a;
                margin: 0 0 12px 0;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            
            .page-description {
                font-size: 15px;
                color: #666;
                margin: 0;
                line-height: 1.6;
            }
        }
        
        .header-actions {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-shrink: 0;
            
            .resume-btn-header {
                height: 40px;
                padding: 0 24px;
                border-radius: 8px;
                font-size: 15px;
                font-weight: 500;
                border: 1px solid #b58542;
                color: #b58542;
                background: #fff;
                transition: all 0.3s ease;
                
                &:hover {
                    border-color: #a07538;
                    color: #a07538;
                    background: linear-gradient(90deg, rgba(181, 133, 66, 0.08), rgba(223, 189, 129, 0.08));
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px rgba(181, 133, 66, 0.2);
                }
                
                &:active {
                    transform: translateY(0);
                }
            }
        }
        
        @media (max-width: 768px) {
            flex-direction: column;
            align-items: flex-start;
            
            .header-actions {
                width: 100%;
                justify-content: flex-end;
            }
        }
    }
    
    .content-wrapper {
        max-width: 1200px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: 24px;
    }
    
    .settings-card {
        background: #ffffff;
        border-radius: 16px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        overflow: hidden;
        transition: all 0.3s ease;
        
        &:hover {
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
            transform: translateY(-2px);
        }
        
        .card-header {
            padding: 24px 32px;
            border-bottom: 1px solid #f0f0f0;
            background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
            
            .header-info {
                .card-title {
                    font-size: 20px;
                    font-weight: 600;
                    color: #1a1a1a;
                    margin: 0 0 8px 0;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    
                    .icon {
                        font-size: 24px;
                    }
                }
                
                .card-hint {
                    font-size: 14px;
                    color: #999;
                    margin: 0;
                }
            }
        }
        
        .card-body {
            padding: 32px;
        }
    }
    
    .avatar-card {
        .avatar-section {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 24px;
            
            .avatar-wrapper {
                position: relative;
                
                .avatar-display {
                    width: 120px;
                    height: 120px;
                    border-radius: 50%;
                    overflow: hidden;
                    border: 4px solid #f0f0f0;
                    position: relative;
                    background: #fff;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    
                    .avatar-img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                    }
                    
                    .avatar-placeholder {
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        
                        .avatar-text {
                            font-size: 48px;
                            font-weight: 700;
                            color: #fff;
                        }
                    }
                    
                    .avatar-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        border-radius: 50%;
                        background: rgba(0, 0, 0, 0.6);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        cursor: pointer;
                        opacity: 0;
                        transition: opacity 0.3s ease;
                        
                        &:hover {
                            opacity: 1;
                        }
                        
                        &.uploading {
                            opacity: 1;
                            background: rgba(0, 0, 0, 0.8);
                        }
                        
                        .upload-content {
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            gap: 8px;
                            color: #fff;
                            
                            svg {
                                width: 24px;
                                height: 24px;
                            }
                            
                            span {
                                font-size: 12px;
                            }
                        }
                        
                        .upload-loading {
                            .spinner {
                                width: 32px;
                                height: 32px;
                                border: 3px solid rgba(255, 255, 255, 0.3);
                                border-top-color: #fff;
                                border-radius: 50%;
                                animation: spin 0.8s linear infinite;
                            }
                        }
                    }
                }
            }
            
            .avatar-tips {
                text-align: center;
                
                p {
                    font-size: 13px;
                    color: #999;
                    margin: 0;
                }
            }
        }
    }
    
    .form-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 24px;
        
        @media (max-width: 768px) {
            grid-template-columns: 1fr;
        }
        
        .form-item {
            display: flex;
            flex-direction: column;
            gap: 8px;
            
            .form-label {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: 14px;
                font-weight: 500;
                color: #333;
                
                .label-text {
                    color: #333;
                }
                
                .label-required {
                    color: #f56c6c;
                }
            }
            
            .form-control {
                :deep(.custom-input) {
                    .el-input__wrapper {
                        border-radius: 8px;
                        box-shadow: 0 0 0 1px #e0e0e0 inset;
                        transition: all 0.3s ease;
                        
                        &:hover {
                            box-shadow: 0 0 0 1px #b58542 inset;
                        }
                        
                        &.is-focus {
                            box-shadow: 0 0 0 2px rgba(181, 133, 66, 0.2) inset;
                        }
                    }
                    
                    .el-input__inner {
                        font-size: 15px;
                    }
                }
                
                :deep(.custom-select) {
                    .el-input__wrapper {
                        border-radius: 8px;
                        box-shadow: 0 0 0 1px #e0e0e0 inset;
                        transition: all 0.3s ease;
                        
                        &:hover {
                            box-shadow: 0 0 0 1px #b58542 inset;
                        }
                        
                        &.is-focus {
                            box-shadow: 0 0 0 2px rgba(181, 133, 66, 0.2) inset;
                        }
                    }
                }
            }
            
            .verification-section {
                margin-top: 12px;
                
                .verification-input-wrapper {
                    display: flex;
                    gap: 12px;
                    align-items: flex-start;
                    
                    .verification-input {
                        flex: 1;
                    }
                    
                    .send-code-btn {
                        flex-shrink: 0;
                        min-width: 120px;
                        height: 40px;
                        border-radius: 8px;
                        font-size: 14px;
                        background: linear-gradient(90deg, #b58542, #dfbd81);
                        border: none;
                        font-weight: 500;
                        white-space: nowrap;
                        
                        &:hover:not(:disabled) {
                            background: linear-gradient(90deg, #a07538, #c9a96d);
                        }
                        
                        &:disabled {
                            background: #f5f5f5;
                            color: #999;
                        }
                    }
                }
                
                .verification-hint {
                    margin: 8px 0 0 0;
                    font-size: 13px;
                    color: #999;
                }
            }
        }
    }
    
    .action-bar {
        display: flex;
        justify-content: flex-end;
        gap: 16px;
        padding: 24px 0;
        
        .cancel-btn {
            min-width: 120px;
            height: 44px;
            border-radius: 8px;
            font-size: 16px;
            border-color: #d0d0d0;
            color: #666;

            &:hover:not(:disabled) {
                border-color: #b58542;
                color: #b58542;
            }
        }
        
        .save-btn {
            min-width: 120px;
            height: 44px;
            border-radius: 8px;
            font-size: 16px;
            background: linear-gradient(90deg, #b58542, #dfbd81);
            border: none;
            font-weight: 500;

            &:hover:not(:disabled) {
                background: linear-gradient(90deg, #a07538, #c9a96d);
                transform: translateY(-1px);
                box-shadow: 0 4px 12px rgba(181, 133, 66, 0.4);
            }
        }
    }
}

@keyframes spin {
    to { transform: rotate(360deg); }
}
</style>
