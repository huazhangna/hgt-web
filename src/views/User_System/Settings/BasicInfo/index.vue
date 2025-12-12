<template>
    <div class="basic-info-box">
        <div class="title-box">
            <h3>基础信息设置</h3>
            <span>基础信息会同步到所有角色（求职者、招聘者等），修改后所有角色都会使用新的信息</span>
        </div>

        <div class="ctx-box">
            <!-- 头像 -->
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span class="sub">头像</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">此头像将同步到所有角色</span>
                    </div>
                </div>
                <div class="right">
                    <div class="avatar-container">
                        <img v-if="formData.avatar" :src="formData.avatar" class="avatar" />
                        <img v-else src="@/assets/images/男1.png" class="avatar" />
                        <div class="upload-overlay" @click="triggerFileInput">
                            <input type="file" ref="fileInput" style="display: none;" accept="image/*" @change="handleFileChange">
                            <img src="@/assets/images/upload.png" class="upload-icon" />
                        </div>
                    </div>
                </div>
            </div>

            <!-- 昵称 -->
            <div class="item" v-show="!editNickname">
                <div class="left">
                    <div class="top">
                        <span class="sub">昵称</span>
                        <span>{{ formData.nickname || '未设置' }}</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">此昵称将同步到所有角色</span>
                    </div>
                </div>
                <div class="right">
                    <div class="btn golden" @click="editNickname = true">
                        <span>编辑</span>
                    </div>
                </div>
            </div>
            <div class="item_edit" v-show="editNickname">
                <div class="top inpt">
                    <div style="width:80px">昵称:</div>
                    <el-input v-model="formData.nickname" placeholder="请输入昵称（2-24字符）" maxlength="24" />
                </div>
                <div class="bbtn">
                    <button class="cancel" @click="cancelEditNickname">取消</button>
                    <button class="confirm" @click="saveNickname">确定</button>
                </div>
            </div>

            <!-- 性别 -->
            <div class="item" v-show="!editGender">
                <div class="left">
                    <div class="top">
                        <span class="sub">性别</span>
                        <span>{{ getGenderText(formData.gender) }}</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">此性别将同步到求职者角色</span>
                    </div>
                </div>
                <div class="right">
                    <div class="btn golden" @click="editGender = true">
                        <span>编辑</span>
                    </div>
                </div>
            </div>
            <div class="item_edit" v-show="editGender">
                <div class="top inpt">
                    <div style="width:80px">性别:</div>
                    <el-select v-model="formData.gender" placeholder="请选择性别" style="width: 100%">
                        <el-option label="男" value="MALE" />
                        <el-option label="女" value="FEMALE" />
                        <el-option label="其他" value="OTHER" />
                    </el-select>
                </div>
                <div class="bbtn">
                    <button class="cancel" @click="cancelEditGender">取消</button>
                    <button class="confirm" @click="saveGender">确定</button>
                </div>
            </div>

            <!-- 微信号 -->
            <div class="item" v-show="!editWechat">
                <div class="left">
                    <div class="top">
                        <span class="sub">微信号</span>
                        <span>{{ formData.wechat || '未设置' }}</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">此微信号将同步到求职者角色</span>
                    </div>
                </div>
                <div class="right">
                    <div class="btn golden" @click="editWechat = true">
                        <span>编辑</span>
                    </div>
                </div>
            </div>
            <div class="item_edit" v-show="editWechat">
                <div class="top inpt">
                    <div style="width:80px">微信号:</div>
                    <el-input v-model="formData.wechat" placeholder="请输入微信号（最多20字符）" maxlength="20" />
                </div>
                <div class="bbtn">
                    <button class="cancel" @click="cancelEditWechat">取消</button>
                    <button class="confirm" @click="saveWechat">确定</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { GetUserDetailAPI, UpdateAvatar, updateBasicInfoAPI } from '@/apis/user'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const fileInput = ref(null)
const editNickname = ref(false)
const editGender = ref(false)
const editWechat = ref(false)
const currentImage = ref(null)

const formData = reactive({
    nickname: '',
    avatar: '',
    gender: '',
    wechat: ''
})

// 获取用户信息
const getUserInfo = async () => {
    try {
        const res = await GetUserDetailAPI()
        if (res.code === 200 && res.data) {
            const user = res.data.user || res.data
            formData.nickname = user.nickname || ''
            formData.avatar = user.avatar || ''
            formData.gender = user.gender || ''
            formData.wechat = user.wechat || ''
        }
    } catch (error) {
        console.error('获取用户信息失败:', error)
        ElMessage.error('获取用户信息失败')
    }
}

// 获取性别文本
const getGenderText = (gender) => {
    const genderMap = {
        'MALE': '男',
        'FEMALE': '女',
        'OTHER': '其他'
    }
    return genderMap[gender] || '未设置'
}

// 触发文件选择
const triggerFileInput = () => {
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

    try {
        const res = await UpdateAvatar(file)
        if (res.code === 200 && res.data?.url) {
            formData.avatar = res.data.url
            // 立即保存头像
            await saveBasicInfo({ avatar: formData.avatar })
            ElMessage.success('头像上传成功')
        } else {
            ElMessage.error(res.message || '头像上传失败')
        }
    } catch (error) {
        console.error('头像上传失败:', error)
        ElMessage.error('头像上传失败')
    }

    event.target.value = ''
}

// 保存基础信息
const saveBasicInfo = async (data) => {
    try {
        const res = await updateBasicInfoAPI(data)
        if (res.code === 200) {
            ElMessage.success(res.message || '更新成功')
            // 刷新用户信息
            await userStore.getUserInfo()
            return true
        } else {
            ElMessage.error(res.message || '更新失败')
            return false
        }
    } catch (error) {
        console.error('更新基础信息失败:', error)
        ElMessage.error('更新失败')
        return false
    }
}

// 保存昵称
const saveNickname = async () => {
    if (!formData.nickname || formData.nickname.trim().length < 2) {
        ElMessage.error('昵称长度必须在2-24字符之间')
        return
    }
    const success = await saveBasicInfo({ nickname: formData.nickname.trim() })
    if (success) {
        editNickname.value = false
    }
}

// 取消编辑昵称
const cancelEditNickname = () => {
    getUserInfo() // 恢复原值
    editNickname.value = false
}

// 保存性别
const saveGender = async () => {
    if (!formData.gender) {
        ElMessage.error('请选择性别')
        return
    }
    const success = await saveBasicInfo({ gender: formData.gender })
    if (success) {
        editGender.value = false
    }
}

// 取消编辑性别
const cancelEditGender = () => {
    getUserInfo() // 恢复原值
    editGender.value = false
}

// 保存微信号
const saveWechat = async () => {
    if (formData.wechat && formData.wechat.length > 20) {
        ElMessage.error('微信号长度不能超过20字符')
        return
    }
    const success = await saveBasicInfo({ wechat: formData.wechat?.trim() || '' })
    if (success) {
        editWechat.value = false
    }
}

// 取消编辑微信号
const cancelEditWechat = () => {
    getUserInfo() // 恢复原值
    editWechat.value = false
}

onMounted(() => {
    getUserInfo()
})
</script>

<style lang="scss" scoped>
.basic-info-box {
    padding: 32px;

    .title-box {
        margin-bottom: 32px;

        h3 {
            font-size: 20px;
            margin-bottom: 8px;
        }

        span {
            font-size: 14px;
            color: #666;
        }
    }

    .ctx-box {
        display: flex;
        flex-direction: column;
        gap: 24px;

        .item {
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            min-height: 100px;
            font-size: 16px;
            color: #000;
            border-bottom: 1px solid #e0e0e0;

            &:last-child {
                border-bottom: 1px solid transparent;
            }

            .left {
                display: flex;
                flex-direction: column;
                gap: 8px;
                flex: 1;

                .top {
                    display: flex;
                    gap: 16px;
                    align-items: center;
                }

                .bottom {
                    span.sub {
                        color: #666666;
                        font-size: 14px;
                    }
                }

                span.sub {
                    color: #666666;
                }
            }

            .right {
                display: flex;
                align-items: center;
                gap: 16px;

                .avatar-container {
                    position: relative;
                    width: 80px;
                    height: 80px;

                    .avatar {
                        width: 80px;
                        height: 80px;
                        border-radius: 50%;
                        object-fit: cover;
                    }

                    .upload-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 80px;
                        height: 80px;
                        border-radius: 50%;
                        background: rgba(0, 0, 0, 0.5);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        cursor: pointer;
                        opacity: 0;
                        transition: opacity 0.3s;

                        &:hover {
                            opacity: 1;
                        }

                        .upload-icon {
                            width: 32px;
                            height: 32px;
                        }
                    }
                }

                .btn {
                    font-size: 16px;
                    color: #000;
                    padding: 8px 16px;
                    background: #f2f2f2;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    user-select: none;

                    &:hover {
                        background: #e0e0e0;
                        transform: translateY(-1px);
                    }

                    &:active {
                        transform: translateY(0);
                    }

                    &.golden {
                        padding: 0;
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }
                }
            }
        }

        .item_edit {
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 24px;
            background: #f8f8f8;
            border-radius: 20px;
            font-size: 16px;
            color: #000;

            .top {
                display: flex;
                align-items: center;
                gap: 16px;

                &.inpt {
                    background-color: #fff !important;
                    padding: 12px;
                    border-radius: 8px;
                }
            }

            .bbtn {
                display: flex;
                gap: 16px;
                justify-content: flex-end;

                .cancel {
                    width: 132px;
                    height: 41px;
                    border: 1px solid #000000;
                    border-radius: 8px;
                    background: #fff;
                    cursor: pointer;
                    font-size: 16px;
                }

                .confirm {
                    width: 132px;
                    height: 41px;
                    background-image: linear-gradient(90deg, #b58542, #dfbd81 100%);
                    border-radius: 8px;
                    border: none;
                    color: #fff;
                    cursor: pointer;
                    font-size: 16px;
                }
            }
        }
    }
}
</style>
