<template>
    <div class="upload-pic-box">
        <input type="file" ref="fileInput" style="display: none;" accept="image/*" @change="handleFileChange">
        <div class="upload-ctx" @click="triggerFileInput" v-if="!currentImage">
            <div class="box">
                <span class="up-icon">+</span>
                <span>上传logo</span>
            </div>
            <span class="tip">注意事项</span>
        </div>
        <div class="preview-box" v-else @click="triggerFileInput">
    
            <div class="preview-item" :style="{ backgroundImage: currentImage?.path ? `url('${currentImage.path}')` : 'none' }">
                <div class="preview-content">
                    <span class="replace-text">点击更换图片</span>
                </div>
                <div class="del" @click.stop="clearImage">
                    <span>×</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'

// 接收图片模型，只接收单个图片对象
const imgModel = defineModel({ default: null })

const emit = defineEmits(['change', 'clear'])
const fileInput = ref(null)
const currentImage = ref(null)

// 监听外部传入的图片变化
watch(imgModel, (newVal) => {
    if (newVal) {
        currentImage.value = newVal
    } else {
        currentImage.value = null
    }
}, { immediate: true })

// 触发文件选择
const triggerFileInput = () => {
    fileInput.value?.click()
}

// 处理文件选择
const handleFileChange = (event) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const file = files[0] // 只取第一个文件

    // 检查文件类型
    if (!file.type.startsWith('image/')) {
        alert('请选择图片文件')
        return
    }

    // 检查文件大小（限制为5MB）
    if (file.size > 5 * 1024 * 1024) {
        alert('图片大小不能超过5MB')
        return
    }

    
    // 释放之前的旧内存地址（优化性能）
    if (currentImage.value?.path?.startsWith('blob:')) {
        URL.revokeObjectURL(currentImage.value.path)
    }

    // 直接同步生成预览地址，不需要 onload 回调
    const imgLocalUrl = URL.createObjectURL(file)
    // // 创建本地URL预览
    // const reader = new FileReader()
    // reader.onload = (e) => {
    //     console.log('eee', e)
    //     //const imgLocalUrl = e.currentTarget.result
    //     const imgLocalUrl = e.target.result || reader.result 
    //     console.log('检查生成的 Base64 是否存在:', imgLocalUrl) // 如果这里打印出 undefined，说明文件读取失败
    //     // 创建新的图片对象
        const newImage ={
            id: Date.now() + Math.random(), // 生成唯一ID
            path: imgLocalUrl,
            file: file, // 保留文件对象用于后续上传
            name: file.name,
            size: file.size,
            type: file.type,
        }

        // 更新当前图片
        currentImage.value = newImage
        imgModel.value = newImage
        console.log('curr', currentImage)
        // 触发变化事件
        emit('change', newImage)
        // 清空input，允许重复选择相同文件
        event.target.value = ''
    }
    // reader.readAsDataURL(file)




// 清除图片
const clearImage = () => {
    currentImage.value = null
    imgModel.value = null
    emit('clear')
}

// 提供外部调用的方法
defineExpose({
    triggerUpload: triggerFileInput,
    clearImage: clearImage,
    getCurrentImage: () => currentImage.value
})
</script>

<style lang="scss" scoped>
.upload-pic-box {
    display: flex;
    align-items: start;

    .upload-ctx {
        position: relative;
        height: 148px;
        width: 148px;
        background: #fff;
        border: 1px dashed #666666;
        border-radius: 8px;
        display: flex;
        gap: 12px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
            border-color: #b58542;
            background-color: #fafafa;
        }

        span {
            color: transparent;
            background-image: var(--background-golden);
            background-clip: text;
            -webkit-background-clip: text;
        }

        .box {
            display: flex;
            align-items: center;
            flex-direction: column;
            gap: 2px;
        }

        span.up-icon {
            font-size: 40px;
        }

        span.tip {
            position: absolute;
            bottom: 4px;
            left: 50%;
            transform: translateX(-50%);
            color: #999;
            font-size: 12px;
            background-image: none;
            background-clip: padding-box;
        }

        span:not(.up-icon):not(.tip) {
            font-size: 14px;
        }
    }

    .preview-box {
        .preview-item {
            position: relative;
            width: 148px;
            height: 148px;
            border-radius: 8px;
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
                    font-size: 14px;
                    text-align: center;
                    padding: 8px;
                }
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
                    background-color: #ff4d4f;

                    span {
                        color: white;
                    }
                }
            }
        }
    }
}

// 响应式设计
@media (max-width: 768px) {
    .upload-pic-box {
        justify-content: center;
    }
}
</style>
