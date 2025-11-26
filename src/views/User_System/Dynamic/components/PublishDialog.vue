<template>
    <el-dialog 
        v-model="visible" 
        title="" 
        width="600px" 
        :show-close="false"
        :close-on-click-modal="true"
        class="publish-dialog"
    >
        <div class="publish-content">
            <div class="publish-container">
                <el-input
                    v-model="content"
                    type="textarea"
                    :rows="4"
                    placeholder="分享招聘与职场的动态、经验..."
                    resize="none"
                />
                <!-- 图片预览 -->
                <div v-if="imageList.length > 0" class="image-preview">
                    <div v-for="(img, index) in imageList" :key="index" class="image-item">
                        <img :src="img" alt="">
                        <span class="remove-btn" @click="removeImage(index)">×</span>
                    </div>
                </div>
                <div class="publish-tools">
                    <div class="tools-left">
                        <span class="tool-item" @click="showTopicInput = !showTopicInput">
                            <span class="tool-icon">#</span>话题
                        </span>
                        <span class="tool-item" @click="triggerUpload">
                            <span class="tool-icon">🖼</span>图片
                        </span>
                        <input 
                            ref="fileInput" 
                            type="file" 
                            accept="image/*" 
                            multiple 
                            style="display: none" 
                            @change="handleFileChange"
                        />
                    </div>
                    <el-button 
                        type="primary" 
                        class="publish-btn" 
                        :disabled="!canPublish"
                        :loading="publishing"
                        @click="handlePublish"
                    >
                        发布
                    </el-button>
                </div>
            </div>
            <!-- 话题输入 -->
            <div v-if="showTopicInput" class="topic-input">
                <el-input v-model="topic" placeholder="输入话题" size="small" />
            </div>
        </div>
    </el-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { publishArticle } from '@/apis/square'
import { uploadFile } from '@/apis/file'

const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['update:modelValue', 'success']);

const visible = computed({
    get: () => props.modelValue,
    set: (val) => emit('update:modelValue', val)
});

const content = ref('');
const topic = ref('');
const imageList = ref([]);
const imageUrls = ref([]);
const fileInput = ref(null);
const publishing = ref(false);
const showTopicInput = ref(false);

const canPublish = computed(() => content.value.trim().length > 0);

const triggerUpload = () => {
    fileInput.value?.click();
};

const handleFileChange = async (e) => {
    const files = e.target.files;
    if (!files.length) return;
    
    for (const file of files) {
        if (imageList.value.length >= 9) {
            ElMessage.warning('最多上传9张图片');
            break;
        }
        // 本地预览
        const reader = new FileReader();
        reader.onload = (event) => {
            imageList.value.push(event.target.result);
        };
        reader.readAsDataURL(file);
        
        // 上传到服务器
        try {
            const res = await uploadFile(file, 'public');
            if (res.data) {
                imageUrls.value.push(res.data);
            }
        } catch (err) {
            console.error('上传图片失败', err);
        }
    }
    e.target.value = '';
};

const removeImage = (index) => {
    imageList.value.splice(index, 1);
    imageUrls.value.splice(index, 1);
};

const handlePublish = async () => {
    if (!canPublish.value) return;
    
    publishing.value = true;
    try {
        await publishArticle({
            topic: topic.value,
            title: '',
            content: content.value,
            images: imageUrls.value.length > 0 ? JSON.stringify(imageUrls.value) : '',
            videos: ''
        });
        ElMessage.success('发布成功');
        resetForm();
        visible.value = false;
        emit('success');
    } catch (err) {
        console.error('发布失败', err);
    } finally {
        publishing.value = false;
    }
};

const resetForm = () => {
    content.value = '';
    topic.value = '';
    imageList.value = [];
    imageUrls.value = [];
    showTopicInput.value = false;
};
</script>

<style lang="scss" scoped>
.publish-content {
    .publish-container {
        background: #f5f5f5;
        border-radius: 12px;
        padding: 20px;
    }

    .el-textarea {
        :deep(.el-textarea__inner) {
            background: transparent;
            border: none;
            box-shadow: none;
            padding: 0;
            font-size: 15px;
            color: #333;
            
            &::placeholder {
                color: #999;
            }
        }
    }
    
    .image-preview {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 16px;
        
        .image-item {
            position: relative;
            width: 80px;
            height: 80px;
            
            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                border-radius: 4px;
            }
            
            .remove-btn {
                position: absolute;
                top: -8px;
                right: -8px;
                width: 20px;
                height: 20px;
                background: rgba(0, 0, 0, 0.5);
                color: #fff;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                font-size: 14px;
            }
        }
    }
    
    .publish-tools {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 20px;
        
        .tools-left {
            display: flex;
            gap: 20px;
            
            .tool-item {
                display: flex;
                align-items: center;
                gap: 4px;
                color: #d4a574;
                font-size: 14px;
                cursor: pointer;
                transition: opacity 0.2s;
                
                .tool-icon {
                    font-size: 16px;
                }
                
                &:hover {
                    opacity: 0.8;
                }
            }
        }
        
        .publish-btn {
            background: linear-gradient(135deg, #d4a574, #c49a6c);
            border: none;
            padding: 8px 24px;
            font-size: 14px;
            border-radius: 6px;
            height: 32px;
            
            &:disabled {
                background: #d4a574;
                opacity: 0.5;
            }
        }
    }
    
    .topic-input {
        margin-top: 12px;
        
        :deep(.el-input__inner) {
            border-radius: 4px;
        }
    }
}
</style>

<style>
.publish-dialog .el-dialog__header {
    display: none;
}

.publish-dialog .el-dialog__body {
    padding: 0;
}

.publish-dialog.el-dialog {
    border-radius: 12px;
    overflow: hidden;
    box-shadow: none;
    background: transparent;
}
</style>
