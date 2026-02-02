<template>
    <div>
        <div class="user-sub">
            <!-- 头像和昵称区域 -->
            <div class="profile-header">
                <div class="avatar-section">
                    <div class="avatar-wrapper">
                        <div class="image" :style="displayAvatar ? {backgroundImage:`url(${displayAvatar})`} : {}">
                            <!-- 头像不可在此编辑，点击跳转到基础信息设置 -->
                            <div class="updd" @click="goToBasicInfoSettings" style="cursor: pointer;">
                                <div class="upload-placeholder">
                                    <img style="width:40px; height:40px; margin:0 auto" src="@/assets/images/upload.png" alt="编辑头像" />
                                    <span style="color: white; font-size: 12px; margin-top: 4px; display: block;">编辑头像</span>
                                </div>
                            </div>
                        </div>
                        <div class="avatar-edit-btn" @click="goToBasicInfoSettings">
                            编辑头像/性别/手机/邮箱
                        </div>
                    </div>
                </div>
                
                <!-- 昵称区域（只读，显示用户基础信息） -->
                <div class="username-section" :id="id">
                    <h3 class="name-text" v-if="userBasicInfo.name">{{ userBasicInfo.name }}</h3>
                    <h3 class="name-placeholder" v-else>姓名</h3>
                    <div class="edit-btn" @click="goToBasicInfoSettings">
                        <span>编辑基础信息</span>
                    </div>
                </div>
            </div>
            
            <!-- 基本信息标签区域（只读显示） -->
            <div class="infoTag-box" v-if="form && !startEdit">
                <!-- 编辑按钮 -->
                <div class="edit-resume-btn" @click="startEdit = true">
                    <span>编辑</span>
                </div>
                <el-tooltip 
                    :content="workExperienceTitle" 
                    placement="top" 
                    :show-overflow="false"
                    :show-after="300"
                    :hide-after="0"
                    effect="dark"
                    popper-class="info-tooltip"
                >
                    <div class="item">
                        <img src="@/assets/images/工作经验 icon@2x.png" alt="工作经验">
                        <span v-if="form.workYears">{{ convertWorkYearsToText(form.workYears) }}</span>
                        <!-- <span v-else-if="form.startJobTime">{{ getYearsFromNow(form.startJobTime) || '工作经验尚未填写' }}</span> -->
                        <span v-else>工作经验</span>
                    </div>
                </el-tooltip>
                <el-tooltip 
                    :content="educationTitle" 
                    placement="top" 
                    :show-overflow="false"
                    :show-after="300"
                    :hide-after="0"
                    effect="dark"
                    popper-class="info-tooltip"
                >
                    <div class="item">
                        <img src="@/assets/images/学历 icon@2x.png" alt="学历">
                        <span>{{ form.highestEducation || '尚未填写' }}</span>
                    </div>
                </el-tooltip>
                <el-tooltip 
                    :content="jobStatusTitle" 
                    placement="top" 
                    :show-overflow="false"
                    :show-after="300"
                    :hide-after="0"
                    effect="dark"
                    popper-class="info-tooltip"
                >
                    <div class="item">
                        <img src="@/assets/images/当前状态@2x.png" alt="求职状态">
                        <span>
                            <span v-if="form.jobStatusOptions=== 'immediately'">离职-随时到岗</span>
                            <span v-else-if="form.jobStatusOptions=== 'open_to_opportunities'">在职-考虑机会</span>
                            <span v-else-if="form.jobStatusOptions=== 'one_month'">在职-月内到岗</span>
                            <span v-else-if="form.jobStatusOptions=== 'not_looking'">在职-暂不考虑</span>
                            <span v-else>尚未填写</span>
                        </span>
                    </div>
                </el-tooltip>
                <el-tooltip 
                    :content="sexTitle" 
                    placement="top" 
                    :show-overflow="false"
                    :show-after="300"
                    :hide-after="0"
                    effect="dark"
                    popper-class="info-tooltip"
                >
                    <div class="item">
                        <img src="@/assets/images/性别@2x.png" alt="性别">
                        <span>{{ userBasicInfo.gender === 'MALE' ? '男' : userBasicInfo.gender === 'FEMALE' ? '女' : '尚未填写' }}</span>
                    </div>
                </el-tooltip>
                <el-tooltip 
                    :content="`电话：${userBasicInfo.phone || '尚未填写'}`" 
                    placement="top" 
                    :show-overflow="false"
                    :show-after="300"
                    :hide-after="0"
                    effect="dark"
                    popper-class="info-tooltip"
                >
                    <div class="item">
                        <img src="@/assets/images/电话 icon@2x.png" alt="电话">
                        <span>{{ userBasicInfo.phone ? hidePhoneNumber(userBasicInfo.phone) : '尚未填写' }}</span>
                    </div>
                </el-tooltip>
                <el-tooltip 
                    :content="`邮箱：${userBasicInfo.email || '尚未填写'}`" 
                    placement="top" 
                    :show-overflow="false"
                    :show-after="300"
                    :hide-after="0"
                    effect="dark"
                    popper-class="info-tooltip"
                >
                    <div class="item">
                        <img src="@/assets/images/邮箱 icon@2x.png" alt="邮箱">
                        <span>{{ userBasicInfo.email || '尚未填写' }}</span>
                    </div>
                </el-tooltip>
                <el-tooltip 
                    :content="`微信号：${form.wechat || '尚未填写'}`" 
                    placement="top" 
                    :show-overflow="false"
                    :show-after="300"
                    :hide-after="0"
                    effect="dark"
                    popper-class="info-tooltip"
                >
                    <div class="item">
                        <img src="@/assets/images/微信 icon@2x.png" alt="微信号" style="width: 18px; height: 18px;">
                        <span>{{ form.wechat || '尚未填写' }}</span>
                    </div>
                </el-tooltip>
            </div>

            <!-- 编辑表单（只包含可编辑字段：工作年限、最高学历、求职状态、微信号） -->
            <div class="editBox" v-show="startEdit" v-if="form">
                <h3>编辑个人信息</h3>
                <el-form class="column-box"  :model="form_temp" :rules="rules" ref="formRef">
                    <!-- 姓名（只读，需在基础信息设置中编辑） -->
                    <el-form-item class="column-item">
                        <div>
                            <div class="title"><span class="label-required">*</span> 姓名</div>
                            <div class="item">
                                <el-input 
                                    class="white" 
                                    :model-value="userBasicInfo.name || '尚未填写'" 
                                    disabled
                                    placeholder="姓名">
                                </el-input>
                                <span class="edit-hint" @click="goToBasicInfoSettings">去设置</span>
                            </div>                            
                        </div>

                    </el-form-item>
                    <!-- 性别（只读，需在基础信息设置中编辑） -->
                    <el-form-item class="column-item">
                        <div>
                            <div class="title"><span class="label-required">*</span> 性别</div>
                            <div class="item">
                                <el-input 
                                    class="white" 
                                    :model-value="userBasicInfo.gender === 'MALE' ? '男' : userBasicInfo.gender === 'FEMALE' ? '女' : '尚未填写'" 
                                    disabled
                                    placeholder="性别">
                                </el-input>
                                <!-- <span class="edit-hint" @click="goToBasicInfoSettings">去设置</span> -->
                            </div>                            
                        </div>

                    </el-form-item>
                    <!-- 手机号（只读，需在基础信息设置中编辑） -->
                    <el-form-item class="column-item">
                        <div>
                            <div class="title">手机号</div>
                            <div class="item">
                                <el-input 
                                    class="white" 
                                    :model-value="userBasicInfo.phone ? hidePhoneNumber(userBasicInfo.phone) : '尚未填写'" 
                                    disabled
                                    placeholder="手机号">
                                </el-input>
                                <span class="edit-hint" @click="goToBasicInfoSettings">去设置</span>
                            </div>                            
                        </div>

                    </el-form-item>
                    <!-- 邮箱（只读，需在基础信息设置中编辑） -->
                    <el-form-item class="column-item">
                        <div>
                            <div class="title"><span class="label-required">*</span> 邮箱</div>
                            <div class="item">
                                <el-input 
                                    class="white" 
                                    :model-value="userBasicInfo.email || '尚未填写'" 
                                    disabled
                                    placeholder="邮箱">
                                </el-input>
                                <span class="edit-hint" @click="goToBasicInfoSettings">去设置</span>
                            </div>                            
                        </div>

                    </el-form-item>
                    <!-- 工作年限 -->
                    <el-form-item class="column-item" prop="workYears">
                        <div>
                            
                            <div class="title"><span class="label-required">*</span> 工作年限</div>
                            <div class="item">
                                <el-select class="white" v-model="form_temp.workYears" placeholder="请选择工作年限">
                                    <el-option 
                                        v-for="(label, value) in workYearsOptions" 
                                        :key="value" 
                                        :value="value" 
                                        :label="label">
                                    </el-option>
                                </el-select>
                            </div>                            
                        </div>

                    </el-form-item>
                    <!-- 最高学历 -->
                    <el-form-item class="column-item">
                        <div>
                            <div class="title">最高学历</div>
                            <div class="item">
                                <el-select class="white" v-model="form_temp.highestEducation" placeholder="请选择最高学历">
                                    <el-option 
                                        v-for="(item, index) in educationLevel" 
                                        :key="index" 
                                        :value="item.value" 
                                        :label="item.value">
                                    </el-option>
                                </el-select>
                            </div>                            
                        </div>

                    </el-form-item>
                    <!-- 求职状态 -->
                    <el-form-item class="column-item" prop="jobStatusOptions">
                        <div>
                            
                            <div class="title"><span class="label-required">*</span> 当前求职状态</div>
                            <div class="item">
                                <el-select class="white" v-model="form_temp.jobStatusOptions" placeholder="请选择求职状态">
                                    <el-option 
                                        v-for="(item, index) in jobStatusOptions" 
                                        :key="index" 
                                        :value="item.value" 
                                        :label="item.label">
                                    </el-option>
                                </el-select>
                            </div>                            
                        </div>

                    </el-form-item>
                    <!-- 微信号 -->
                    <el-form-item class="column-item">
                        <div>
                            <div class="title">微信号(选填)</div>
                            <div class="item">
                                <el-input class="white" v-model="form_temp.wechat" placeholder="请输入微信号"></el-input>
                            </div>
                        </div>

                    </el-form-item>
                </el-form>
                <div class="sub-box">
                    <div class="btn" @click="cancel">取消</div>
                    <div class="btn sub" @click="save">保存</div>
                </div>
            </div>

            <div class="infoTag-box" v-else-if="!form">
                <div class="item" title="工作经验：尚未填写">
                    <img src="@/assets/images/工作经验 icon@2x.png" alt="工作经验">
                    <span>尚未填写</span>
                </div>
                <div class="item" title="学历：尚未填写">
                    <img src="@/assets/images/学历 icon@2x.png" alt="学历">
                    <span>尚未填写</span>
                </div>
                <div class="item" title="求职状态：尚未填写">
                    <img src="@/assets/images/当前状态@2x.png" alt="求职状态">
                    <span>尚未填写</span>
                </div>
                <div class="item" title="性别：尚未填写">
                    <img src="@/assets/images/性别@2x.png" alt="性别">
                    <span>尚未填写</span>
                </div>
                <div class="item" title="电话：尚未填写">
                    <img src="@/assets/images/电话 icon@2x.png" alt="电话">
                    <span>尚未填写</span>
                </div>
                <div class="item" title="邮箱：尚未填写">
                    <img src="@/assets/images/邮箱 icon@2x.png" alt="邮箱">
                    <span>尚未填写</span>
                </div>
                <div class="item" title="微信号：尚未填写">
                    <img src="@/assets/images/微信 icon@2x.png" alt="微信号" style="width: 18px; height: 18px;">
                    <span>尚未填写</span>
                </div>
            </div>
        </div>
        <!-- 二次确认弹窗 -->
        <SecondConfirm v-model="confirmModel" @success="confirm"></SecondConfirm>
    </div>
</template>

<script setup>
import { ref, reactive, unref, watch, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import SecondConfirm from './SecondConfirm.vue'
import deepEqual from './general/deepequal'
import { GetUserDetailAPI, UpdateResumeAPI } from '@/apis/user'
import { ElMessage, ElTooltip } from 'element-plus'

const props = defineProps(['id'])
const router = useRouter()
const route = useRoute()
// 编辑相关变量
const startEdit = ref(false)
const confirmModel = ref(false)
const form_temp = ref({})
// startEdit1, fileInput, currentImage, uploading 已移除（头像不可在简历中编辑）
// 组件挂载标志，用于防止卸载后的更新
const isMounted = ref(false)
const formRef = ref()
// 延迟加载的定时器引用
let loadTimer = null
// 用户基础信息（只读，从用户基础信息中读取）
const userBasicInfo = ref({
    name: '',
    avatar: '',
    phone: '',
    email: '',
    wechat: '',
    gender: ''
})
const form = defineModel({
    default: () => ({
    name: '',
    avatar: '',
    startJobTime: '',
    workYears: '', // 工作年限枚举值（如：EIGHT_TO_TEN）
    highestEducation: '',
    jobStatusOptions: '',
    sex: '',
    phone: '',
    email: '',
    wechat: ''
  })
})

// 表单校验
const rules = reactive({
    "workYears":[
        { required: true, message: '请选择工作年限', trigger: 'change' },
    ],
    "jobStatusOptions":[
        { required: true, message: '请选择求职状态', trigger: 'change' },
    ]
})

const validateForm = () => {
    return new Promise((resolve, reject) => {
        if (!formRef.value) {
            reject(new Error('表单引用未找到'))
            return
        }

        formRef.value.validate((valid) => {
            if (valid) {
                resolve(true)
            } else {
                reject(new Error('请完善表单信息'))
            }
        })
    })
}

// 计算显示的头像（只从用户基础信息中读取）
const displayAvatar = computed(() => {
    // 优先使用用户基础信息的头像
    if (userBasicInfo.value?.avatar) {
        return userBasicInfo.value.avatar
    }
    // 如果没有头像，返回空字符串（CSS会显示默认背景）
    return ''
})

// 加载用户基础信息（只加载头像、性别、手机号、邮箱）
const loadUserBasicInfo = async () => {
    // 如果组件已卸载，不执行更新
    if (!isMounted.value) {
        return
    }
    
    try {
        const res = await GetUserDetailAPI()
        
        // 再次检查组件是否仍在挂载状态
        if (!isMounted.value) {
            return
        }
        
        if (res.code === 200 && res.data) {
            const user = res.data.user || res.data
            
            // 最后一次检查组件状态
            if (!isMounted.value) {
                return
            }
            
            // 只更新基础信息字段（头像、性别、手机号、邮箱）
            userBasicInfo.value = {
                name: user.name || user.nickname || '',
                avatar: user.avatar || '',
                phone: user.phone || '',
                email: user.email || '',
                wechat: user.wechat || '',
                gender: user.gender || user.sex || ''
            }
            
            // 同步头像到form中用于显示（但不用于编辑）
            if (isMounted.value && userBasicInfo.value.avatar && !form.value.avatar) {
                form.value.avatar = userBasicInfo.value.avatar
            }
        }
    } catch (error) {
        // 如果组件已卸载，不输出错误
        if (isMounted.value) {
            console.error('获取用户基础信息失败:', error)
        }
    }
}

// 跳转到基础信息设置页面
const goToBasicInfoSettings = () => {
    // 在路由导航前设置卸载标志，防止组件更新
    isMounted.value = false
    router.push('/home/safety/system')
    // 或者使用独立路由：router.push({ name: 'basic_info_settings' })
}

// 触发文件选择
const triggerFileInput = () => {
    fileInput.value?.click()
}


// 处理文件选择（优化：添加错误处理、加载状态、更好的用户体验）
const handleFileChange = async (event) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const file = files[0] // 只取第一个文件
   
    // 检查文件类型
    const validImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!validImageTypes.includes(file.type)) {
        ElMessage.warning('请选择图片文件（支持 JPG、PNG、GIF、WebP 格式）')
        event.target.value = ''
        return
    }

    // 检查文件大小（限制为5MB）
    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
        ElMessage.warning(`图片大小不能超过5MB，当前文件大小：${(file.size / 1024 / 1024).toFixed(2)}MB`)
        event.target.value = ''
        return
    }

    // 创建本地URL预览
    const reader = new FileReader()
    reader.onload = async (e) => {
        const imgLocalUrl = e.target.result

        // 创建新的图片对象
        const newImage = {
            id: Date.now() + Math.random(), // 生成唯一ID
            path: imgLocalUrl,
            file: file, // 保留文件对象用于后续上传
            name: file.name,
            size: file.size,
            type: file.type
        }

        // 立即更新预览
        currentImage.value = newImage
        imgModel.value = newImage
        
        // 开始上传
        await uploadAvatar(file)
    }
    
    reader.onerror = () => {
        ElMessage.error('图片读取失败，请重试')
        event.target.value = ''
    }
    
    reader.readAsDataURL(file)
}

// 上传头像（优化：使用通用文件上传接口，保存到简历表）
const uploadAvatar = async (file) => {
    uploading.value = true
    
    try {
        // 1. 调用通用文件上传接口
        const res = await UpdateAvatar(file)
        
        // 处理响应格式：通用上传接口返回的是 List<FileVO>
        let avatarUrl = null
        if (res && res.code == 200) {
            if (Array.isArray(res.data) && res.data.length > 0) {
                // 通用上传接口返回文件列表
                avatarUrl = res.data[0].url || res.data[0].fileUrl
            } else if (res.data?.url) {
                // 兼容其他格式
                avatarUrl = res.data.url
            }
        }
        
        if (!avatarUrl) {
            throw new Error(res?.message || '上传失败，未获取到文件URL')
        }
        
        // 2. 更新表单中的头像URL（用于预览）
        form.value.avatar = avatarUrl
        
        // 更新 currentImage 的 path 为服务器返回的URL
        if (currentImage.value) {
            currentImage.value.path = avatarUrl
            currentImage.value.serverUrl = avatarUrl
        }
        
        // 3. 保存头像到简历表
        if (form.value.resumeId) {
            try {
                // 构建更新数据，包含头像URL和其他必要字段
                const updateData = {
                    resumeId: form.value.resumeId,
                    userId: form.value.userId,
                    avatar: avatarUrl, // 头像URL
                    name: form.value.name,
                    sex: form.value.sex,
                    email: form.value.email,
                    wechat: form.value.wechat,
                    jobStatusOptions: form.value.jobStatusOptions,
                    workYears: form.value.workYears, // 使用工作年限字段
                    highestEducation: form.value.highestEducation,
                    // UpdateResumeAPI需要的字段映射
                    content: form.value.personalAdvantage || '' // personalAdvantage映射为content
                }
                
                await UpdateResumeAPI(updateData)
                ElMessage.success('头像上传并保存成功')
            } catch (resumeError) {
                console.error('保存头像到简历表失败:', resumeError)
                // 上传成功但保存失败，仍然提示上传成功，但提醒保存失败
                ElMessage.warning('头像上传成功，但保存到简历失败，请重试')
            }
        } else {
            // 如果没有resumeId，只提示上传成功
            ElMessage.success('头像上传成功')
            console.warn('未找到简历ID，无法保存到简历表')
        }
        
        // 关闭编辑模式
        startEdit1.value = false
    } catch (error) {
        console.error('上传头像失败:', error)
        ElMessage.error(error?.message || '头像上传失败，请重试')
        
        // 上传失败时清除预览
        currentImage.value = null
        imgModel.value = null
    } finally {
        uploading.value = false
        // 清空input，允许重复选择相同文件
        if (fileInput.value) {
            fileInput.value.value = ''
        }
    }
}

// 清除图片
const clearImage = () => {
    currentImage.value = null
    imgModel.value = null
   // emit('clear')
}



// 工作年限选项
const workYearsOptions = reactive({
    'LT_1_YEAR': '不足一年',
    'ONE_TO_THREE': '1-3年',
    //'TWO_TO_THREE': '2-3年',
    'THREE_TO_FIVE': '3-5年',
    'FIVE_TO_EIGHT': '5-8年',
    'EIGHT_TO_TEN': '8-10年',
    'GT_TEN': '10年以上'
})

// 求职状态选项
const jobStatusOptions = reactive([
    {
        name: "离职-随时到岗",
        label: "离职-随时到岗",
        value: "immediately"
    },
    {
        name: "在职-考虑机会",
        label: "在职-考虑机会",
        value: "open_to_opportunities"
    },
    {
        name: "在职-月内到岗",
        label: "在职-月内到岗",
        value: "one_month"
    },
    {
        name: "在职-暂不考虑",
        label: "在职-暂不考虑",
        value: "not_looking"
    }
])

// 学历选项
const educationLevel = reactive([
    {
        key: 1,
        value: "高中及以下"
    },
    {
        key: 2,
        value: "大专"
    },
    {
        key: 3,
        value: "本科"
    },
    {
        key: 4,
        value: "硕士"
    },
    {
        key: 5,
        value: "博士"
    }
])

// 编辑相关函数
// 取消编辑
const cancel = () => {
    // 检查是否有未保存的更改（只比较可编辑字段）
    const currentEditableFields = {
        workYears: form.value.workYears || '',
        highestEducation: form.value.highestEducation || '',
        jobStatusOptions: form.value.jobStatusOptions || '',
        wechat: form.value.wechat || ''
    }
    if (!deepEqual(currentEditableFields, form_temp.value)) {
        confirmModel.value = true
        return
    }
    startEdit.value = false
}

// 二次确认的确定按钮
const confirm = () => {
    startEdit.value = false
    // 恢复原始数据（只恢复可编辑字段）
    form_temp.value = JSON.parse(JSON.stringify({
        workYears: form.value.workYears || '',
        highestEducation: form.value.highestEducation || '',
        jobStatusOptions: form.value.jobStatusOptions || '',
        wechat: form.value.wechat || ''
    }))
}

// 保存编辑
const save = async () => {
    try {
        if (!isMounted.value) {
            return
        }
     await validateForm()
        // 准备更新数据（只包含可编辑字段）
        const updateData = {
            userId: form.value.userId,
            resumeId: form.value.resumeId,
            jobStatusOptions: form_temp.value.jobStatusOptions,
            workYears: form_temp.value.workYears,
            highestEducation: form_temp.value.highestEducation,
            wechat: form_temp.value.wechat,
            content: form.value.personalAdvantage || '' // personalAdvantage映射为content
        }
        
        const res = await UpdateResumeAPI(updateData)
        
        if (!isMounted.value) {
            return
        }
        
        if (res.code === 200 || res.businessCode === 200) {
            // 更新form的值
            form.value.jobStatusOptions = form_temp.value.jobStatusOptions
            form.value.workYears = form_temp.value.workYears
            form.value.highestEducation = form_temp.value.highestEducation
            form.value.wechat = form_temp.value.wechat
            
            ElMessage.success('保存成功')
            startEdit.value = false
        } else {
            ElMessage.error(res.message || '保存失败')
        }
    } catch (error) {
        if (isMounted.value) {
            console.error('保存失败:', error)
            ElMessage.error('保存失败，请稍后重试')
        }
    }
}

// 获取求职状态文本（用于title提示）
const getJobStatusText = (status) => {
    if (!status) return '尚未填写'
    switch(status) {
        case 'immediately':
            return '离职-随时到岗'
        case 'open_to_opportunities':
            return '在职-考虑机会'
        case 'one_month':
            return '在职-月内到岗'
        case 'not_looking':
            return '在职-暂不考虑'
        default:
            return '尚未填写'
    }
}

// 将workYears枚举值转换为显示文本
const convertWorkYearsToText = (workYears) => {
    if (!workYears) return '尚未填写'
    const workYearsMap = {
        'LT_1_YEAR': '不足一年',
    'ONE_TO_THREE': '1-3年',
    //'TWO_TO_THREE': '2-3年',
    'THREE_TO_FIVE': '3-5年',
    'FIVE_TO_EIGHT': '5-8年',
    'EIGHT_TO_TEN': '8-10年',
    'GT_TEN': '10年以上'
    }
    return workYearsMap[workYears] || workYears
}

// 获取各个信息项的title提示文本（使用computed确保响应式）
const workExperienceTitle = computed(() => {
    // 优先使用workYears字段（接口返回）
    if (form.value?.workYears) {
        const experience = convertWorkYearsToText(form.value.workYears)
        return `工作经验：${experience}`
    }
    // 如果没有workYears，尝试使用startJobTime计算
    if (form.value?.startJobTime) {
        const experience = getYearsFromNow(form.value.startJobTime)
        return `工作经验：${experience || '尚未填写'}`
    }
    return '工作经验：尚未填写'
})

const educationTitle = computed(() => {
    return `学历：${form.value?.highestEducation || '尚未填写'}`
})

const jobStatusTitle = computed(() => {
    return `求职状态：${getJobStatusText(form.value?.jobStatusOptions)}`
})

const sexTitle = computed(() => {
    const sexText = userBasicInfo.value?.gender === 'MALE' ? '男' : userBasicInfo.value?.gender === 'FEMALE' ? '女' : '尚未填写'
    return `性别：${sexText}`
})

const phoneTitle = computed(() => {
    return `电话：${userBasicInfo.value?.phone || '尚未填写'}`
})

const emailTitle = computed(() => {
    return `邮箱：${userBasicInfo.value?.email || '尚未填写'}`
})

// changeWorkTime 函数已移除（已改为工作年限选择）

// 路由监听器引用（用于清理）
let routeWatcher = null
// startEdit 监听器引用（用于清理）
let startEditWatcher = null

// 监听 startEdit，初始化 form_temp（必须在 startEditWatcher 声明之后）
startEditWatcher = watch(
    () => startEdit.value,
    (newVal) => {
        // 检查组件是否已挂载
        if (!isMounted.value) return
        
        try {
            if (newVal) {
                // 进入编辑模式时，初始化临时表单数据
                form_temp.value = JSON.parse(JSON.stringify({
                    workYears: form.value?.workYears || '',
                    highestEducation: form.value?.highestEducation || '',
                    jobStatusOptions: form.value?.jobStatusOptions || '',
                    wechat: form.value?.wechat || ''
                }))
            }
        } catch (e) {
            // 静默处理错误，避免在组件卸载时输出错误
            if (isMounted.value) {
                console.warn('初始化表单数据失败:', e)
            }
        }
    },
    { immediate: false }
)

// 组件挂载时加载用户基础信息并设置路由监听
onMounted(() => {
    isMounted.value = true
    loadUserBasicInfo()
    
    // 监听路由变化，当从设置页面返回时重新加载基础信息
    routeWatcher = watch(
        () => route.name,
        (newRouteName, oldRouteName) => {
            // 如果组件已卸载，不执行
            if (!isMounted.value) {
                return
            }
            
            // 只在从设置页面返回到简历页面时重新加载
            if ((newRouteName === 'user' || newRouteName === 'resume') && 
                (oldRouteName === 'settings_basic_info' || oldRouteName === 'settings_home')) {
                // 清除之前的定时器
                if (loadTimer) {
                    clearTimeout(loadTimer)
                    loadTimer = null
                }
                
                // 延迟加载，确保组件已完全渲染
                loadTimer = setTimeout(() => {
                    // 再次检查组件状态和路由
                    if (isMounted.value && route.name === newRouteName) {
                        loadUserBasicInfo()
                    }
                    loadTimer = null
                }, 100)
            }
        },
        { immediate: false }
    )
})

// 组件卸载前清理所有监听器和定时器
onBeforeUnmount(() => {
    // 先清理所有监听器，防止它们在清理过程中触发更新
    // 清理路由监听器
    if (routeWatcher) {
        try {
            routeWatcher()
        } catch (e) {
            // 静默处理清理错误
        }
        routeWatcher = null
    }
    
    // 清理 startEdit 监听器
    if (startEditWatcher) {
        try {
            startEditWatcher()
        } catch (e) {
            // 静默处理清理错误
        }
        startEditWatcher = null
    }
    
    // 清理延迟加载定时器
    if (loadTimer) {
        clearTimeout(loadTimer)
        loadTimer = null
    }
    
    // 最后设置卸载标志，阻止后续更新
    isMounted.value = false
})

/**
 * 隐藏手机号码中间内容
 * @param {string} phone 手机号码
 * @param {number} start 开始隐藏的位置，默认第3位
 * @param {number} end 结束隐藏的位置，默认第7位
 * @param {string} maskChar 隐藏字符，默认'*'
 * @returns {string} 隐藏后的手机号码
 */
function hidePhoneNumber(phone, start = 3, end = 7, maskChar = '*') {
    if (!phone || typeof phone !== 'string') return phone;
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 11) return phone;
    const maskLength = end - start;
    const maskPattern = new RegExp(`(\\d{${start}})\\d{${maskLength}}(\\d{${11 - end}})`);
    return cleanPhone.replace(maskPattern, `$1${maskChar.repeat(maskLength)}$2`);
}

/**
 * 计算日期距离当前年份的年数
 * @param {string} dateStr 日期字符串，格式：YYYY-MM-DD
 * @returns {number} 距离现在的年数（向下取整）
 */
function getYearsFromNow(dateStr) {
    if (!dateStr || typeof dateStr !== 'string') return '未知';
    try {
        const inputDate = new Date(dateStr);
        const currentDate = new Date();

        // 验证日期有效性
        if (isNaN(inputDate.getTime())) {
            return '未知';
        }
        // 计算年份差异
        let yearsDiff = currentDate.getFullYear() - inputDate.getFullYear();

        // 调整月份和日期的差异
        const currentMonth = currentDate.getMonth();
        const inputMonth = inputDate.getMonth();

        if (currentMonth < inputMonth ||
            (currentMonth === inputMonth && currentDate.getDate() < inputDate.getDate())) {
            yearsDiff--;
        }
        const year = Math.max(0, yearsDiff)
        if (year >= 10) {
            return '10年以上经验'
        }
        return year > 0 ? `${year}年以上经验` : '不足一年';
    } catch (error) {
    
        return '未知';
    }
}

</script>

<style lang="scss" scoped>
.user-sub {
    padding: 24px 0;
    display: flex;
    flex-direction: column;
    gap: 24px;

    .label-required {
        color: #f56c6c;
      }
    // 头像和昵称头部区域
    .profile-header {
        display: flex;
        flex-direction: column;
        gap: 20px;
        padding: 0 16px;
    }

    // 头像区域
    .avatar-section {
        display: flex;
        justify-content: flex-start;
        
        .avatar-wrapper {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
            
            .image {
                width: 120px;
                height: 120px;
                border-radius: 50%;
                background-size: cover;
                background-position: center;
                background-repeat: no-repeat;
                background-color: #f0f0f0;
                border: 3px solid #fff;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                position: relative;
                transition: all 0.3s ease;

                &:hover {
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    
                    .updd {
                        opacity: 1;
                    }
                }
            }
            
            .avatar-edit-btn {
                font-size: 13px;
                padding: 6px 16px;
                background-image: var(--background-lightGolden2);
                border-radius: 20px;
                cursor: pointer;
                transition: all 0.3s ease;
                color: #666;
                
                &:hover {
                    opacity: 0.9;
                    transform: translateY(-1px);
                }
            }
        }
    }

    // 昵称区域
    .username-section {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid #f0f0f0;
        
        .name-text {
            font-size: 28px;
            font-weight: 600;
            color: #333;
            margin: 0;
            flex: 1;
        }
        
        .name-placeholder {
            font-size: 28px;
            font-weight: 400;
            color: #999;
            margin: 0;
            flex: 1;
        }
        
        .edit-btn {
            opacity: 0;
            font-size: 14px;
            padding: 6px 16px;
            background-image: var(--background-lightGolden2);
            border-radius: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
            
            span {
                background-image: var(--background-golden);
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
            }
            
            &:hover {
                opacity: 1 !important;
                transform: translateY(-1px);
            }
        }
        
        &:hover .edit-btn {
            opacity: 1;
        }
    }

    // 基本信息标签区域
    .infoTag-box {
        position: relative;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 20px 32px;
        font-size: 15px;
        padding: 16px;
        background-color: #fafafa;
        border-radius: 12px;
        margin: 0 16px;
        
        .edit-resume-btn {
            position: absolute;
            top: 80px;
            right: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 6px 16px;
            background-image: var(--background-golden);
            color: #fff;
            border-radius: 6px;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
                opacity: 0.9;
                transform: translateY(-1px);
                box-shadow: 0 2px 8px rgba(181, 133, 66, 0.3);
            }
        }
        
        // 确保title工具提示可以显示
        overflow: visible;
        position: relative;

        .item {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 8px 12px;
            background-color: #fff;
            border-radius: 8px;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: default;
            position: relative;
            // 确保title可以显示，不要阻止事件
            pointer-events: auto;
            // 确保title工具提示可以显示在容器外
            overflow: visible;
        /*    z-index: 1;*/
            border: 1px solid transparent;
            
            &:hover {
                background-color: #f8f9fa;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
                border-color: #e9ecef;
                z-index: 10; // 悬停时提高层级，确保title显示
            }

            img {
                width: 18px;
                height: 18px;
                flex-shrink: 0;
                // 图片不阻止title显示
                pointer-events: none;
                opacity: 0.85;
                transition: opacity 0.2s ease;
            }
            
            span {
                color: #666;
                white-space: nowrap;
                // 文字不阻止title显示
                pointer-events: none;
                font-weight: 500;
                transition: color 0.2s ease;
            }
            
            &:hover img {
                opacity: 1;
            }
            
            &:hover span {
                color: #333;
            }
        }
    }
}
:deep(.el-form-item__content){
    display: block !important;
}
// 自定义tooltip样式（使用:deep()语法，Vue 3兼容）
:deep(.info-tooltip) {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
    border: none !important;
    border-radius: 8px !important;
    padding: 8px 14px !important;
    font-size: 13px !important;
    font-weight: 500 !important;
    color: #fff !important;
    box-shadow: 0 4px 20px rgba(102, 126, 234, 0.35) !important;
    backdrop-filter: blur(10px) !important;
    animation: tooltipFadeIn 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
    max-width: 200px !important;
    line-height: 1.5 !important;
    letter-spacing: 0.3px !important;
    
    .el-tooltip__arrow {
        &::before {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
            border: none !important;
        }
    }
}

@keyframes tooltipFadeIn {
    from {
        opacity: 0;
        transform: translateY(-6px) scale(0.92);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

// 只读字段样式
.readonly-field {
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
    
    .readonly-value {
        flex: 1;
        padding: 0 15px;
        height: 52px;
        line-height: 52px;
        background-color: #f5f7fa;
        border: 1px solid #e4e7ed;
        border-radius: 4px;
        color: #606266;
    }
    
    .edit-hint {
        font-size: 12px;
        color: #b58542;
        cursor: pointer;
        white-space: nowrap;
        transition: color 0.2s;
        
        &:hover {
            color: #8b6a2f;
            text-decoration: underline;
        }
    }
    
    :deep(.el-input.is-disabled .el-input__inner) {
        background-color: #f5f7fa;
        border-color: #e4e7ed;
        color: #606266;
        cursor: not-allowed;
    }
}

.image {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-color: #f0f0f0;
}
.updd {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: rgba(0, 0, 0, 0.5);
    cursor: pointer;
    transition: all 0.3s ease;
    opacity: 0;
    
    &:hover {
        background-color: rgba(0, 0, 0, 0.7);
    }
    
    .upload-placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
    }
    
    .upload-loading {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        
        .loading-spinner {
            width: 24px;
            height: 24px;
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-top-color: #fff;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
        }
        
        .loading-text {
            margin-top: 8px;
            font-size: 12px;
            color: #fff;
        }
    }
}

@keyframes spin {
    to { transform: rotate(360deg); }
}
.preview-box {
    width: 100%;
    height: 100%;

    .preview-item {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background-position: center center;
        background-size: cover;
        background-repeat: no-repeat;
        background-color: #f5f5f5;
        cursor: pointer;
        overflow: hidden;
        transition: all 0.3s ease;

        &:hover {
            .preview-content {
                opacity: 1;
            }

            .del {
                opacity: 1;
                transform: translate(0, 0);
            }
        }

        .preview-content {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transition: opacity 0.3s ease;

            .replace-text {
                color: white;
                font-size: 13px;
                text-align: center;
                padding: 8px;
            }
        }

        .del {
            position: absolute;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 24px;
            top: 0;
            right: 0;
            width: 32px;
            height: 32px;
            border-radius: 0 0 0 12px;
            background-color: #fff;
            color: #000;
            cursor: pointer;
            opacity: 0;
            transform: translate(8px, -8px);
            transition: all 0.3s ease;
            font-weight: bold;

            &:hover {
                background-color: #ff4d4f;

                span {
                    color: white;
                }
            }
        }
    }
}
.editBox {
    border-radius: 20px;
    padding: 16px;
    background-color: #f8f8f8;

    .column-box {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 23px;
        padding: 24px 0;

        .column-item {
            display: flex;
            flex-direction: column;
            gap: 11px;

            .title {
                font-size: 14px;
            }

            .item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 12px;

                .edit-hint {
                    font-size: 12px;
                    color: #b58542;
                    cursor: pointer;
                    white-space: nowrap;
                    transition: color 0.2s;
                    flex-shrink: 0;
                    
                    &:hover {
                        color: #8b6a2f;
                        text-decoration: underline;
                    }
                }

                :deep(.el-input.is-disabled) {
                    flex: 1;
                    
                    .el-input__inner {
                        background-color: #f5f7fa;
                        border-color: #e4e7ed;
                        color: #606266;
                        cursor: not-allowed;
                    }
                }

                .btn {
                    z-index: 1;
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    height: 52px;
                    background: #fff;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;

                    &.select {
                        background-image: var(--background-lightGolden2);

                        span {
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                            -webkit-background-clip: text;
                        }

                        &::before {
                            content: '';
                            position: absolute;
                            z-index: -1;
                            top: -1px;
                            left: -1px;
                            right: -1px;
                            bottom: -1px;
                            background: linear-gradient(90deg, #b58542, #dfbd81);
                            border-radius: 8px;
                            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            mask-composite: exclude;
                            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            -webkit-mask-composite: xor;
                            padding: 1px;
                        }
                    }
                }
            }
        }
    }

    .sub-box {
        display: flex;
        justify-content: end;
        gap: 24px;

        .btn {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 132px;
            height: 41px;
            border: 1px solid #000000;
            border-radius: 8px;

            &.sub {
                background-image: var(--background-golden);
                border: none;
                color: #fff;
            }
        }
    }
}
</style>