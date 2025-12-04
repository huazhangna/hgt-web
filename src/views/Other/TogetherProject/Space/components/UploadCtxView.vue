<template>
    <div class="column-box" :class="{ 'is-disabled': disabled }">
        <!-- 上传文件区域 -->
        <div class="column-item">
            <div class="title">上传附件(选填)</div>
            <div class="option-item" style="flex-direction: row;">
                <div class="item" style="flex: 2;">
                    <input type="file" style="display: none;" ref="fileInput" @change="handleFileSelect" multiple
                        accept=".jpg,.jpeg,.png,.gif,.doc,.docx,.ppt,.pptx" :disabled="disabled">
                    <div class="upload-box" @click="triggerFileInput" :class="{ 'disabled': disabled }">
                        <img src="@/assets/images/上传 icon@2x.png" alt="">
                        <span>上传项目文档或项目图片</span>
                    </div>
                </div>
                <div class="item" style="flex: 1;">
                    <UploadOnePic @newImage="newImage" :disabled="disabled" />
                </div>
            </div>
        </div>
        <!-- 文件展示区域 -->
        <div class="column-item">
            <div class="option-item">
                <!-- 图片展示区域 -->
                <div class="item" v-if="imgList.length > 0">
                    <div class="title">图片文件</div>
                    <div class="imgList">
                        <div class="pic-item" v-for="(item, index) in imgList" :key="item.id"
                            :style="{ backgroundImage: `url(${item.path})` }">
                            <div class="del-btn" @click="delItem(item)" v-if="!disabled">×</div>
                            <!-- <div class="pic-title">
                                <input type="text" v-model="item.filename" @blur="updateFileName(item)"
                                    placeholder="请输入文件名" :disabled="disabled">
                            </div> -->
                        </div>
                    </div>
                </div>
                <!-- 文件展示区域 -->
                <div class="item" v-if="documentList.length > 0">
                    <div class="title">文档文件</div>
                    <div class="fileList">
                        <div class="file-item" v-for="(item, index) in documentList" :key="item.id">
                            <div class="file-info">
                                <img :src="getFilePicType(item.type)" class="file-pic">
                                <div class="file-name">
                                    <input type="text" v-model="item.filename" @blur="updateFileName(item)"
                                        placeholder="请输入文件名" :disabled="disabled">
                                    <span class="time">上传于{{ formatTime(item.uploadTime) }}</span>
                                </div>
                            </div>
                            <el-dropdown v-if="!disabled">
                                <img src="@/assets/images/更多_icon@2x.png" class="more">
                                <template #dropdown>
                                    <el-dropdown-menu>
                                        <el-dropdown-item @click="delItem(item)">删除</el-dropdown-item>
                                        <el-dropdown-item @click="downloadFile(item)">下载</el-dropdown-item>
                                    </el-dropdown-menu>
                                </template>
                            </el-dropdown>
                            <img v-else src="@/assets/images/更多_icon@2x.png" class="more disabled-more">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- 隐私设置 -->
        <!-- <div class="column-item">
            <div class="title">隐私设置</div>
            <div class="column-item">
                <div class="item">
                    <el-select v-model="form.privacy" placeholder="请选择项目信息的可见级别" :disabled="disabled">
                        <el-option label="公开" value="public"></el-option>
                        <el-option label="仅投资人可见" value="investors"></el-option>
                        <el-option label="私密" value="private"></el-option>
                    </el-select>
                </div>
            </div>
        </div> -->
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { ElMessage } from 'element-plus'

import WordPic from '@/assets/images/word  icon@2x.png'
import PPTPic from '@/assets/images/ppt  icon@2x.png'
import UploadOnePic from './UploadOnePic.vue'
import { uploadFile } from '@/apis/space'

const form = defineModel()
const props = defineProps({
    disabled: { type: Boolean, default: false }
})

const fileInput = ref(null)
const uploadError = ref('')
const privacyLevel = ref('public')

// 支持的文件类型
const SUPPORTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif']
const SUPPORTED_DOC_TYPES = [
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
]

let fileIdCounter = 0
const getFilePicType = (fileType) => {
    const typeMap = {
        'doc': WordPic,
        'docx': WordPic,
        'ppt': PPTPic,
        'pptx': PPTPic
    }
    return typeMap[fileType] || '#'
}

//logo图片
const newImage = (e) => {
    if (props.disabled) return; // 禁用状态下不执行
    form.value.logoFile = e
    console.log("logo图片", e)
} 

// 计算属性
const imgList = computed(() => {
    return form.value.files.filter(item =>
        SUPPORTED_IMAGE_TYPES.some(type => item.rawFile?.type === type) ||
        ['png', 'jpg', 'jpeg', 'gif'].includes(item.type)
    )
})

const documentList = computed(() => {
    return form.value.files.filter(item =>
        SUPPORTED_DOC_TYPES.some(type => item.rawFile?.type === type) ||
        ['doc', 'docx', 'ppt', 'pptx'].includes(item.type)
    )
})

// 触发文件选择
const triggerFileInput = () => {
    if (props.disabled) return; // 禁用状态下不执行
    fileInput.value?.click()
}

// 处理文件选择
const handleFileSelect = async (event) => {
    if (props.disabled) return; // 禁用状态下不执行
    
    const files = Array.from(event.target.files)

    if (files.length === 0) return

    uploadError.value = ''

    for (const file of files) {
        if (!validateFile(file)) {
            continue
        }

        try {
            const fileData = await processFile(file)
            console.log("单文件", fileData)
            form.value.files.push(fileData)
            ElMessage.success(`文件 ${file.name} 上传成功`)
            console.log("上传", form.value.files)
        } catch (error) {
            ElMessage.error(`文件 ${file.name} 上传失败: ${error.message}`)
        }
    }

    // 清空输入框
    event.target.value = ''
}

// 验证文件
const validateFile = (file) => {
    const maxSize = 10 * 1024 * 1024 // 10MB
    const allowedTypes = [...SUPPORTED_IMAGE_TYPES, ...SUPPORTED_DOC_TYPES]

    if (!allowedTypes.some(type => file.type === type)) {
        uploadError.value = `不支持的文件类型: ${file.name}`
        ElMessage.error(uploadError.value)
        return false
    }

    if (file.size > maxSize) {
        uploadError.value = `文件 ${file.name} 大小超过限制 (10MB)`
        ElMessage.error(uploadError.value)
        return false
    }

    return true
}

// 处理文件
const processFile = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (e) => {
            const fileExtension = file.name.split('.').pop().toLowerCase()
            const isImage = SUPPORTED_IMAGE_TYPES.includes(file.type)

            const fileData = {
                id: fileIdCounter++,
                filename: file.name.replace(/\.[^/.]+$/, ""), // 去除扩展名
                type: fileExtension,
                path: isImage ? e.target.result : '', // 只有图片需要预览
                size: file.size,
                uploadTime: new Date(),
                rawFile: file
            }
            resolve(fileData)
        }
        reader.onerror = () => {
            reject(new Error('文件读取失败'))
        }

        if (SUPPORTED_IMAGE_TYPES.includes(file.type)) {
            reader.readAsDataURL(file) // 图片读取为DataURL
        } else {
            reader.readAsArrayBuffer(file) // 文档文件
            setTimeout(() => resolve({
                id: fileIdCounter++,
                filename: file.name.replace(/\.[^/.]+$/, ""),
                type: file.name.split('.').pop().toLowerCase(),
                path: '',
                size: file.size,
                uploadTime: new Date(),
                rawFile: file
            }), 100)
        }
    })
}

// 删除文件
const delItem = (item) => {
    if (props.disabled) return; // 禁用状态下不执行
    form.value.files = form.value.files.filter(i => i.id !== item.id)
    ElMessage.success('文件已删除')
}

// 更新文件名
const updateFileName = (item) => {
    if (props.disabled) return; // 禁用状态下不执行
    if (!item.filename.trim()) {
        item.filename = '未命名文件'
        ElMessage.warning('文件名不能为空')
    }
}

// 下载文件
const downloadFile = (item) => {
    if (!item.rawFile) {
        ElMessage.warning('无法下载该文件')
        return
    }

    const url = URL.createObjectURL(item.rawFile)
    const a = document.createElement('a')
    a.href = url
    a.download = item.filename + '.' + item.type
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
}

// 格式化时间
const formatTime = (time) => {
    return new Date(time).toLocaleString('zh-CN')
}

// 格式化文件大小
const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i]
}

// 服务器上传函数（预留）
const uploadFilesToServer = async () => {
    if (props.disabled) return; // 禁用状态下不执行
    
    for (const file of form.value.files) {
        if (file.rawFile) {
            const formData = new FormData()
            formData.append('file', file.rawFile)
            formData.append('filename', file.filename)
            formData.append('type', file.type)
            console.log("formData:", formData)
        }
    }
}
</script>

<style lang="scss" scoped>
.column-box {
    display: flex;
    flex-direction: column;
    gap: 24px;

    &.is-disabled {
        .upload-box {
            background: #f5f5f5 !important;
            cursor: not-allowed;

            span {
                color: #bfbfbf !important;
            }

            img {
                opacity: 0.5;
            }

            &:hover {
                background: #f5f5f5 !important;
            }
        }

        .pic-item {
            .del-btn {
                display: none !important;
            }

            .pic-title input[type="text"] {
                background: #f5f5f5 !important;
                border-color: #d9d9d9 !important;
                color: #bfbfbf !important;
                cursor: not-allowed;
            }
        }

        .file-item {
            .file-name input[type="text"] {
                background: #f5f5f5 !important;
                border-color: #d9d9d9 !important;
                color: #bfbfbf !important;
                cursor: not-allowed;
            }

            .disabled-more {
                opacity: 0.3;
                cursor: not-allowed;
            }
        }

        .el-select {
            :deep(.el-input__inner) {
                background: #f5f5f5;
                color: #bfbfbf;
                cursor: not-allowed;
            }

            :deep(.el-input__suffix) {
                opacity: 0.3;
            }
        }
    }

    &::-webkit-scrollbar {
        display: none;
    }

    .column-item {
        display: flex;
        flex-direction: column;
        gap: 8px;

        .subMsg {
            font-size: 16px;
            color: #666666;
        }

        .title {
            font-size: 18px;
            color: #666666;
        }

        .option-item {
            display: flex;
            flex-direction: column;
            gap: 16px;

            .item {
                flex: 1;

                .upload-box {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    height: 113px;
                    background: #f2f2f2;
                    border-radius: 20px;
                    gap: 4px;
                    cursor: pointer;
                    transition: all 0.3s ease;

                    &.disabled {
                        background: #f5f5f5 !important;
                        cursor: not-allowed;

                        span {
                            color: #bfbfbf !important;
                        }

                        img {
                            opacity: 0.5;
                        }

                        &:hover {
                            background: #f5f5f5 !important;
                        }
                    }

                    span {
                        font-size: 16px;
                        color: #666666;
                    }

                    img {
                        width: 40px;
                    }

                    &:hover {
                        background: #e8e8e8 !important;
                    }
                }

                .imgList {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 17px;

                    .pic-item {
                        position: relative;
                        display: flex;
                        align-items: end;
                        padding-top: 8px;
                        height: 87px;
                        border-radius: 16px;
                        background-color: #f2f2f2;
                        background-size: cover;
                        background-position: center center;

                        .del-btn {
                            position: absolute;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            z-index: 99;
                            font-size: 18px;
                            font-weight: 800;
                            top: 0;
                            right: 0;
                            width: 28px;
                            height: 28px;
                            background-color: #ffffffc0;
                            border-radius: 0 16px 0 16px;
                            cursor: pointer;
                        }

                        .pic-title {
                            padding-bottom: 3px;
                            background: linear-gradient(360deg,rgba(0,0,0,0.30) 5%, rgba(102,102,102,0.00) 100%);
                            
                            input[type="text"] {
                                width: 70%;
                                font-size: 16px;
                                padding: 2px 10px;
                                border-radius: 2px;
                                outline: none;
                                color: #fff;
                                background-color: rgba(255,255,255,0);
                                border:none;
                              /*  color: #000;
                                background-color: #ecda88b7;
                                border: 2px dashed #666666;*/

                                &:disabled {
                                    background: #f5f5f5 !important;
                                    border-color: #d9d9d9 !important;
                                    color: #bfbfbf !important;
                                    cursor: not-allowed;
                                }
                            }
                        }
                    }
                }

                .fileList {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;

                    .file-item {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding: 0 16px;
                        height: 56px;
                        border-radius: 8px;
                        background-color: #f2f2f2;

                        .file-info {
                            display: flex;
                            align-items: center;
                            gap: 8px;

                            img.file-pic {
                                width: 40px;
                                height: 40px;
                            }

                            .file-name {
                                display: flex;
                                flex-direction: column;

                                input[type="text"] {
                                    font-size: 16px;
                                    width: 100%;
                                    padding: 2px 10px;
                                    border-radius: 2px;
                                    outline: none;
                                    background-color: #ecda88b7;
                                    border: 2px dashed #666666;

                                    &:disabled {
                                        background: #f5f5f5 !important;
                                        border-color: #d9d9d9 !important;
                                        color: #bfbfbf !important;
                                        cursor: not-allowed;
                                    }
                                }

                                span {
                                    font-size: 14px;
                                    color: #4c4c4c;
                                }
                            }
                        }

                        img.more {
                            width: 20px;
                            height: 20px;
                            cursor: pointer;
                        }

                        .disabled-more {
                            opacity: 0.3;
                            cursor: not-allowed;
                        }
                    }
                }
            }
        }
    }
}
</style>
