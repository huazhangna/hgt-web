<template>
    <div class="upload-pic-box">
        <input type="file" ref="fileInput" style="display: none;" accept="image/*" @change="handleFileChange" multiple>
        <div class="img-box">
            <div class="upload-ctx" @click="triggerFileInput">
                <div class="box">
                    <span class="up-icon">+</span>
                    <span>上传截图</span>
                </div>
            </div>
            <div class="item" v-for="(item, index) in imgList" :key="item.id || index"
                :style="{ backgroundImage: `url(${item.path})` }">
                <div class="del" @click="delItem(item, index)">
                    <span>×</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 接收图片列表模型
const imgList = defineModel({ default: [] })

const emit = defineEmits(['delItem', 'uploadItem'])
const fileInput = ref(null)

// 触发文件选择
const triggerFileInput = () => {
    fileInput.value?.click()
}

// 处理文件选择
const handleFileChange = (event) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    Array.from(files).forEach(file => {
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

        // 创建本地URL预览
        const reader = new FileReader()
        reader.onload = (e) => {
            const imgLocalUrl = e.target.result

            // 创建新的图片对象
            const newImage = {
                id: Date.now() + Math.random(), // 生成唯一ID
                path: imgLocalUrl,
                file: file, // 保留文件对象用于后续上传
                name: file.name,
                size: file.size,
                type: file.type,
                rawFile : file
            }

            // 添加到图片列表
            imgList.value = [...imgList.value, newImage]

            // 触发上传事件
            emit('uploadItem', newImage)
        }
        reader.readAsDataURL(file)
    })

    // 清空input，允许重复选择相同文件
    event.target.value = ''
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
    width: 100%;

    .img-box {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        justify-content: start;
        column-gap: 22px;
        row-gap: 16px;

        .upload-ctx {
            flex-shrink: 0;
            width:101px;
            height: 101px;
            background-image: #fff;
            border: 1px dashed #666666;
            border-radius: 8px;
            display: flex;
            gap: 12px;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            transition: all 0.3s ease;

            .box {
                display: flex;
                align-items: center;
                flex-direction: column;
                gap: 0;
            }

            &:hover {
                border: 1px dashed gr;
            }

            span.up-icon {
                font-size: 40px;
            }

            span.tip {
                color: #666666;
                background-color: transparent;
                background-image: none;
                background-clip: padding-box;
            }

            span {
                font-size: 14px;
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                background-image: var(--background-golden);
            }
        }

        .item {
            position: relative;
            overflow: hidden;
            height: 101px;
            border-radius: 8px;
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
