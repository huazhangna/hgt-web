<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>上传头像 6/6</h3>
                <div class="line-box">
                    <span style="width: 100%"></span>
                </div>
            </div>
            <div class="column-box">
                <el-upload  @before-upload="beforeAvatarUpload" @change="handleAvatarChange"
                    class="upload-box avatar-update" :limit="1" drag action="#" :accept="acceptTypes"
                    :show-file-list="false" :auto-upload="false" ref="uploadRef">
                    <template #default>
                        <div class="picBox">
                            <div class="upload-tip" v-if="!form.avatar">
                                <img class="temp" src="@/assets/images/上传照片.png">
                                <span class="none-tip">上传头像</span>
                            </div>
                            <div v-else v-loading="loading">
                                <img  :src="form.avatar">
                            </div>
                            
                        </div>
                    </template>
                </el-upload>
                <span class="tip">点击上传头像，从电脑相册中选择一张求职头像或者从下方选择默认头像</span>
                
                <!-- 默认头像区域 -->
                <div class="defaultAvatar-container">
                    <div class="defaultAvatar-box">
                        <!-- 左箭头 -->
                        <el-button 
                            class="scroll-arrow left-arrow" 
                            :disabled="isAtStart"
                            @click="scrollLeft"
                            circle
                        >
                            <el-icon><ArrowLeft /></el-icon>
                        </el-button>
                        
                        <!-- 滚动区域 -->
                        <div class="scroll-wrapper" ref="scrollContainer">
                            <div class="scroll-content" v-if="form">
                                <div 
                                    class="avatar-item" 
                                    
                                    v-for="(avatar, index) in defaultAvatars" 
                                    :key="index"
                                    @click="selectDefaultAvatar(avatar)"
                                    :class="{ active: form.avatar === avatar }"
                                >
                                    <img :src="avatar" alt="默认头像">
                                </div>
                            </div>
                        </div>
            
                        <!-- 右箭头 -->
                        <el-button 
                            class="scroll-arrow right-arrow" 
                            :disabled="isAtEnd"
                            @click="scrollRight"
                            circle
                        >
                            <el-icon><ArrowRight /></el-icon>
                        </el-button>
                    </div>
                </div>
            </div>
            <div class="submit-box">
                <div class="btn" @click="step = 6">上一步</div>
                <div class="btn next" @click="submit">完成</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import { UploadAvater } from '@/apis/user'
import { ArrowLeft, ArrowRight } from '@element-plus/icons-vue'

// 使用原生div作为滚动容器
const scrollContainer = ref(null)
const isAtStart = ref(true)
const isAtEnd = ref(false)
const loading = ref(false)
const form = defineModel()
const step = defineModel('step')
const emit = defineEmits(['sumit'])
const uploadRef = ref(null)

// 默认头像列表
const defaultAvatars = ref([
    'https://hgt.obs.cn-north-4.myhuaweicloud.com/public/products/2025/11/28/男1.png',
    'https://hgt.obs.cn-north-4.myhuaweicloud.com/public/products/2025/11/28/男2.png',
    'https://hgt.obs.cn-north-4.myhuaweicloud.com/public/products/2025/11/28/男8.png',
    'https://hgt.obs.cn-north-4.myhuaweicloud.com/public/products/2025/11/28/女1.png',
    'https://hgt.obs.cn-north-4.myhuaweicloud.com/public/products/2025/11/28/女3.png',
    'https://hgt.obs.cn-north-4.myhuaweicloud.com/public/products/2025/11/28/女5.png',

])

// 修复滚动方法
const scrollLeft = () => {
    if (scrollContainer.value) {
        console.log('向左滚动，当前scrollLeft:', scrollContainer.value.scrollLeft)
        scrollContainer.value.scrollBy({
            left: -200,
            behavior: 'smooth'
        })
    }
}

const scrollRight = () => {
    if (scrollContainer.value) {
        console.log('向右滚动，当前scrollLeft:', scrollContainer.value.scrollLeft)
        scrollContainer.value.scrollBy({
            left: 200,
            behavior: 'smooth'
        })
    }
}

// 更新滚动状态 - 修复版本
const updateScrollState = () => {
    if (!scrollContainer.value) {
        console.log('scrollContainer 未找到')
        return
    }
    
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainer.value
    const maxScrollLeft = scrollWidth - clientWidth
    
    console.log('滚动状态:', { 
        scrollLeft, 
        scrollWidth, 
        clientWidth, 
        maxScrollLeft,
        isAtStart: scrollLeft <= 10,
        isAtEnd: scrollLeft >= maxScrollLeft - 10
    })
    
    isAtStart.value = scrollLeft <= 10
    isAtEnd.value = scrollLeft >= maxScrollLeft - 10
    
    console.log('箭头状态:', { isAtStart: isAtStart.value, isAtEnd: isAtEnd.value })
}

// 选择默认头像
const selectDefaultAvatar = (avatarUrl) => {
    form.value.avatar = avatarUrl
}

onMounted(() => {
    console.log('组件挂载')
    
    // 延迟执行以确保 DOM 完全渲染
    setTimeout(() => {
        console.log('初始化滚动状态')
        updateScrollState()
    }, 300)
    
    // 监听滚动事件
    if (scrollContainer.value) {
        scrollContainer.value.addEventListener('scroll', updateScrollState)
        console.log('已添加滚动监听')
    } else {
        console.log('scrollContainer 未找到，无法添加监听')
    }
    
    // 监听窗口大小变化
    window.addEventListener('resize', updateScrollState)
})

// 组件卸载时清理
import { onUnmounted } from 'vue'
onUnmounted(() => {
    if (scrollContainer.value) {
        scrollContainer.value.removeEventListener('scroll', updateScrollState)
    }
    window.removeEventListener('resize', updateScrollState)
})

// 接受的文件类型
const acceptTypes = ref('image/jpeg,image/png,image/gif,image/webp')

// 处理文件选择变化
const handleAvatarChange = (file) => {
    if (file.raw) {
        const reader = new FileReader()
        reader.onload = (e) => {
            form.value.avatar = e.target.result
            loading.value = true
            UploadAvater(file.raw).then((res) => {
                
                if(res.code == 200){
                    form.value.avatar = res.data[0].url
                    loading.value = false
                    ElMessage({
                        message: res.message,
                        type: 'success',
                    })
                }
            }).catch((err) => {
                console.error("头像上传失败", err)
            })
        }
        reader.readAsDataURL(file.raw)
        
        setTimeout(() => {
            if (uploadRef.value) {
                uploadRef.value.clearFiles()
            }
        }, 100)
    }
}

// 上传前的验证
const beforeAvatarUpload = (file) => {
    const isImage = file.type.startsWith('image/')
    const isLt2M = file.size / 1024 / 1024 < 2

    if (!isImage) {
        ElMessage.error('只能上传图片文件!')
        return false
    }
    if (!isLt2M) {
        ElMessage.error('图片大小不能超过 2MB!')
        return false
    }
    return true
}

const submit = async () => {
    // if(form.value.avatar == '' && loading.value == false){
    //     ElMessage.error('头像不能为空')
    //     return
    // }else 
    if(loading.value == true){
        ElMessage.error('头像正在上传')
        return
    } 
    emit('sumit', form)
}
</script>

<style lang="scss" scoped>
.infomation-box {
    display: flex;
    height: 100%;
    padding-top: 12%;
    flex-direction: column;
    align-items: center;

    .content {
        display: flex;
        flex-direction: column;
        gap: 32px;
        width: 70%;
        min-width: 496px;

        .step-box {
            display: flex;
            flex-direction: column;
            align-items: start;
            gap: 8px;

            h3 {
                font-size: 24px;
            }

            .line-box {
                height: 8px;
                width: 100%;

                span {
                    display: flex;
                    height: 100%;
                    background-image: var(--background-golden);
                    border-radius: 34px;
                }
            }
        }

        .column-box {
            display: flex;
            flex-direction: column;
            box-sizing: border-box;
            align-items: center;
            padding-top: 80px;
            min-height: 580px;
            gap: 32px;

            .picBox {
                display: flex;
                justify-content: center;
                align-items: center;
                border-radius: 50%;
                width: 200px;
                height: 180px;
                transform: scale(1.1);
                overflow: hidden;
                background: #f0f0f0;

                .upload-tip {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;

                    span.none-tip {
                        color: #666;
                        font-size: 20px;
                        margin-top: 10px;
                    }

                    img.temp {
                        width: 69px;
                        height: 68px;
                    }
                }

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            }

            span.tip {
                text-align: center;
                padding: 0 14%;
                color: #666666;
            }

            .defaultAvatar-container {
                width: 100%;
                margin-top: 56px;
                
                .defaultAvatar-box {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 16px;
                    width: 100%;
                    
                    .scroll-wrapper {
                        flex: 1;
                        max-width: 600px;
                        height: 120px;
                        overflow-x: auto;
                        overflow-y: hidden;
                        scroll-behavior: smooth;
                 
                        /* 隐藏滚动条 */
                        scrollbar-width: none; /* Firefox */
                        -ms-overflow-style: none; /* IE and Edge */
                    }

                    .scroll-wrapper::-webkit-scrollbar {
                        display: none; /* Chrome, Safari and Opera */
                    }

                    .scroll-content {
                        display: flex;
                        gap: 16px;
                        padding: 0 20px;
                        width: max-content;
                        height: 100%;
                        align-items: center;
                        min-width: 100%; /* 确保内容足够宽 */
                    }

                    .avatar-item {
                        width: 80px;
                        height: 80px;
                        border-radius: 50%;
                        background-color: #f8f9fa;
                        flex-shrink: 0;
                        overflow: hidden;
                        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                        transition: all 0.3s ease;
                        cursor: pointer;
                      //  border: 2px solid transparent;

                        &:hover {
                            transform: scale(1.1);
                            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
                        }

                        &.active {
                            border-color: #409eff;
                            box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.3);
                        }

                        img {
                            width: 100%;
                            height: 100%;
                            object-fit: cover;
                        }
                    }

                    .scroll-arrow {
                        width: 40px;
                        height: 40px;
                        flex-shrink: 0;
                        background: white;
                        border: 1px solid #dcdfe6;
                        color: #606266;

                        &:deep(.el-icon) {
                            font-size: 16px;
                        }

                        &:hover:not(:disabled) {
                            background: #409eff;
                            border-color: #409eff;
                            color: white;
                        }

                        &:disabled {
                            opacity: 0.4;
                            cursor: not-allowed;
                            
                            &:hover {
                                background: white;
                                border-color: #dcdfe6;
                                color: #606266;
                            }
                        }
                    }
                }
            }
        }

        .submit-box {
            user-select: none;
            display: flex;
            margin-top: 24px;
            justify-content: end;
            gap: 24px;
            height: 41px;

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100%;
                width: 150px;
                font-size: 18px;
                border-radius: 8px;
                border: 1px solid #000000;
                cursor: pointer;
                transition: all 0.3s;

                &:hover {
                    opacity: 0.8;
                }

                &.next {
                    color: #fff;
                    border: none;
                    background-image: var(--background-golden);
                }
            }
        }
    }
}
</style>