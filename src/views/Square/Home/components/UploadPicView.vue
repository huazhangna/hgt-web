<template>
    <div class="upload-pic-box">
        <input type="file" ref="fileInput" style="display: none;" accept="image/*" @change="handleFileChange" multiple>
        <div class="upload-ctx" @click="triggerFileInput" :class="{ uploading }">
            <span v-if="!uploading">+</span>
            <div v-else class="loading-spinner">
                <span class="spinner"></span>
            </div>
        </div>
        <div class="img-box">
            <div class="item" v-for="(item, index) in imgList" :key="item.id || index"
                :style="{ backgroundImage: `url(${item.url || item.path})` }">
                <div class="del" @click="delItem(item, index)">
                    <span>×</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { uploadImages } from '@/apis/file'
import { ElMessage } from 'element-plus'

// 接收图片列表模型
const imgList = defineModel({ default: [] })

const emit = defineEmits(['delItem', 'uploadItem'])
const fileInput = ref(null)
const uploading = ref(false)

// 触发文件选择
const triggerFileInput = () => {
    fileInput.value?.click()
}

// 处理文件选择
const handleFileChange = async (event) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    // 验证所有文件
    const validFiles = []
    for (const file of Array.from(files)) {
        // 检查文件类型
        if (!file.type.startsWith('image/')) {
            ElMessage.warning(`${file.name} 不是图片文件，已跳过`)
            continue
        }

        // 检查文件大小（限制为5MB）
        if (file.size > 5 * 1024 * 1024) {
            ElMessage.warning(`${file.name} 大小超过5MB，已跳过`)
            continue
        }

        validFiles.push(file)
    }

    if (validFiles.length === 0) {
        event.target.value = ''
        return
    }

    // 显示上传中状态
    uploading.value = true

    try {
        // 调用上传接口
        console.log('📤 [上传图片]', validFiles.length, '个文件')
        const response = await uploadImages(validFiles, 'public')

        console.log('📥 [上传响应]', response)

        if (response.code === 200 && response.data && Array.isArray(response.data)) {
            // 处理上传成功的图片
            response.data.forEach((uploadedFile, index) => {
                const file = validFiles[index]
                
                // 创建新的图片对象
                const newImage = {
                    id: uploadedFile.id || Date.now() + Math.random(),
                    key: uploadedFile.key,
                    path: uploadedFile.path,
                    url: uploadedFile.url, // 服务器返回的完整URL
                    fileName: uploadedFile.fileName || file.name,
                    fileSize: uploadedFile.fileSize || file.size,
                    file: file
                }

                // 添加到图片列表
                imgList.value = [...imgList.value, newImage]

                // 触发上传事件
                emit('uploadItem', newImage)
            })

            ElMessage.success(`成功上传 ${response.data.length} 张图片`)
        } else {
            ElMessage.error(response.message || '上传失败')
        }
    } catch (error) {
        console.error('❌ [上传失败]', error)
        ElMessage.error('上传失败: ' + (error.message || '未知错误'))
    } finally {
        uploading.value = false
        // 清空input，允许重复选择相同文件
        event.target.value = ''
    }
}

// 删除图片项
const delItem = (item, index) => {
    // 从列表中移除
    imgList.value = imgList.value.filter((_, i) => i !== index)

    // 触发删除事件
    emit('delItem', item, index)
}

// 拖拽上传功能（可选）
onMounted(() => {
    const uploadBox = document.querySelector('.upload-ctx')
    if (uploadBox) {
        uploadBox.addEventListener('dragover', (e) => {
            e.preventDefault()
            uploadBox.style.opacity = '0.7'
        })

        uploadBox.addEventListener('dragleave', () => {
            uploadBox.style.opacity = '1'
        })

        uploadBox.addEventListener('drop', (e) => {
            e.preventDefault()
            uploadBox.style.opacity = '1'

            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                const files = e.dataTransfer.files
                const fileInputEvent = { target: { files } }
                handleFileChange(fileInputEvent)
            }
        })
    }
})

// 提供外部调用的方法（可选）
defineExpose({
    triggerUpload: triggerFileInput,
    clearAll: () => {
        imgList.value = []
    }
})
</script>

<style lang="scss" scoped>
.upload-pic-box {
    display: flex;
    align-items: start;
    gap: 25px;

    .upload-ctx {
        height: 116px;
        width: 116px;
        border-radius: 20px;
        z-index: 1;
        background-image: var(--background-lightGolden3);
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover:not(.uploading) {
            transform: scale(1.01);
        }
        
        &.uploading {
            cursor: not-allowed;
            opacity: 0.7;
        }

        span {
            font-size: 40px;
            color: transparent;
            background-clip: text;
            -webkit-background-clip: text;
            background-image: var(--background-golden);
        }
        
        .loading-spinner {
            display: flex;
            justify-content: center;
            align-items: center;
            
            .spinner {
                width: 40px;
                height: 40px;
                border: 3px solid transparent;
                border-top-color: #b58542;
                border-right-color: #b58542;
                border-radius: 50%;
                animation: spin 0.8s linear infinite;
            }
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
            border-radius: 20px;
            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            mask-composite: exclude;
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            padding: 1px;
        }
    }

    .img-box {
        flex: 1;
        flex-wrap: wrap;
        display: grid;
        grid-template-columns: repeat(5,1fr);
        justify-content: start;
        gap: 17px;

        .item {
            position: relative;
            overflow: hidden;
            height: 116px;
            // width: 116px;
            border-radius: 20px;
            background-position: center center;
            background-size: cover;
            background-repeat: no-repeat;
            background-color: #f5f5f5;
            cursor: pointer;
            transition: all 0.3s ease;

            &:hover {
                transform: scale(1.01);

                .del {
                    opacity: 1;
                    transform: translate(0, 0);
                }
            }

            &::before {
                position: absolute;
                content: '';
                width: 100%;
                height: 100%;
                background-image: linear-gradient(transparent 80%, #00000059);
            }

            .del {
                position: absolute;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 26px;
                top: 0;
                right: 0;
                width: 38px;
                height: 38px;
                border-radius: 0px 0px 0px 12px;
                background-color: #fff;
                color: #000;
                cursor: pointer;
                opacity: 0;
                transform: translate(10px, -10px);
                transition: all 0.3s ease;

                &:hover {
                    span {
                        color: transparent;
                        background-image: var(--background-golden);
                        background-clip: text;
                        -webkit-background-clip: text;
                    }
                }
            }
        }
    }
}

// 旋转动画
@keyframes spin {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}

// 响应式设计
@media (max-width: 768px) {
    .upload-pic-box {
        flex-direction: column;
        gap: 15px;

        .img-box {
            justify-content: center;
        }
    }
}
</style>
