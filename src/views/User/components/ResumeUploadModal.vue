<template>
    <div class="modal-wrapper">
        <!-- 遮罩层 -->
        <div class="modal-overlay" @click="closeModal"></div>
        <!-- 弹框内容 -->
        <div class="modal" @click.stop>
      <div class="modal-header">
        <h3>添加附件简历</h3>
        <button @click="closeModal">×</button>
      </div>
      <div class="drop-area">

        <div class="icon">
          <!-- 可替换为项目中的上传图标 -->
          <img src="@/assets/images/上传 hover@2x.png" />
          <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" x2="12" y1="3" y2="15" />
          </svg> -->
        </div>
        <p>拖拽文件到这里</p>
        <p class="format-tip">简历建议使用 PDF 文件，也支持 DOC、DOCX、JPG、PNG 格式</p>
        <button class="upload-btn" @click="handleFileSelect">点击添加附件简历</button>
      </div>
      <!-- 隐藏的文件选择框 -->
      <input 
        type="file" 
        ref="fileInput" 
        class="hidden"
        accept=".pdf,.ppt,.pptx,.doc,.docx,.jpg,.jpeg,.png"
        multiple
        @change="handleFileChange"
      >
              <!-- 文件列表显示区域 -->
              <div class="file-list" v-if="fileList.length > 0">
                <!-- <h4>已选择文件</h4> -->
                <div class="file-item" v-for="file in fileList" :key="file.id">
                  <div style="display: flex;">
                    <img style="width:40px; height:40px; margin-right: 15px;" :src="getFilePicType(file.name)" />
                    <div>
                      <div class="file-name">{{file.name}}</div>
                      <div class="file-size">{{ file.size }}</div>            
                    </div>                    
                  </div>

        
                  <button class="delete-btn" @click="removeFile(file.id)">×</button>
                </div>
                </div>
              </div>
    </div>
  </template>
  
  <script setup>
  import { ref, defineEmits, watch } from 'vue';
  import { getDefaultResumeAPI } from '@/apis/user'
  import WordPic from '@/assets/images/word  icon@2x.png'
import PPTPic from '@/assets/images/ppt  icon@2x.png'
import IMGPic from '@/assets/images/jpg  icon@2x.png'

  
  const fileInput = ref(null);
  const fileList = defineModel('modelValue', { default: () => [] });
  const emit = defineEmits(['close', 'fileChange', 'update:modelValue']);
  const props = defineProps({
  topOffset: {
    type: Number,
    default: 0
  }
});

// 确保 fileList 有默认值
if (!fileList.value) {
  fileList.value = [];
}

const getFilePicType = (fileType) => {
    let match = fileType.match(/\.[^.]+$/);
    const typeMap = {
        '.doc': WordPic,
        '.docx': WordPic,
        '.ppt': PPTPic,
        '.pptx': PPTPic,
        '.png': IMGPic,
        '.jpg': IMGPic,
        '.pdf': WordPic // 添加 PDF 支持
    }
    return typeMap[match] || '#'
}

// 格式化文件大小
const formatFileSize = (bytes) => {
  if (!bytes) return '0B';
  if (bytes < 1024) return bytes + 'B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + 'KB';
  return (bytes / (1024 * 1024)).toFixed(1) + 'MB';
};
  
  // 关闭弹框
  const closeModal = () => {
    emit('close');
  };
  
  // 点击按钮触发文件选择
  const handleFileSelect = () => {
    if (fileInput.value) {
    fileInput.value.click();
    }
  };
  

  // 处理文件选择后的变化
  const handleFileChange = async(e) => {
    const files = Array.from(e.target.files || []);
    const res = await getDefaultResumeAPI()
    const resumeId = res.data.resumeId
    e.target['resumeId'] = resumeId
    if (files.length === 0) {
      // 清空输入框，允许重复选择同一文件
      e.target.value = '';
      return;
    }

    if (!resumeId) {
        ElMessage.error('简历ID不存在，无法上传附件')
        return
    }

    // 为每个文件生成唯一ID并添加到文件列表
    const newFiles = files.map((file, index) => {
      const fileId = Date.now() + index; // 简单的ID生成
      return {
        id: fileId,
        name: file.name,
        size: formatFileSize(file.size),
        rawFile: file, // 保存原始文件对象，用于上传
        file: file // 兼容性
      };
    });

    // 更新 fileList（合并新文件）
    if (!fileList.value) {
      fileList.value = [];
    }
    fileList.value = [...fileList.value, ...newFiles];

    // 触发更新事件
    emit('update:modelValue', fileList.value);
    
    // 触发文件变化事件，传递事件对象给父组件处理上传
    emit("fileChange", e);
    
    // 清空输入框，允许重复选择同一文件
    e.target.value = '';
};

const removeFile = (fileId) => {
  if (fileList.value && Array.isArray(fileList.value)) {
  fileList.value = fileList.value.filter(file => file.id !== fileId);
    emit('update:modelValue', fileList.value);
  }
};
  </script>
  
  <style scoped>
  .modal-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 9998;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .modal-overlay {
    position: absolute;
    z-index:-1;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(2px);
  }

  .modal {
    position: relative;
    position: fixed; /* 固定在视口，避免被滚动遮挡 */
    z-index: 9999; /* 确保层级最高 */
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%); /* 居中显示 */
    width: 881px;
    max-width: 90vw;
    max-height: 90vh;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    overflow: hidden;
    overflow-y: auto;
/*    width: 500px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    overflow: hidden;*/
  }
  
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #eee;
  }
  
  .modal-header h3 {
    margin: 0;
    font-size: 18px;
  }
  
  .modal-header button {
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
  }
  
  .drop-area {
    padding: 30px;
    text-align: center;
   /* border: 2px dashed #ddd;*/
    background: linear-gradient(90deg, rgba(181, 133, 66, 0.1), rgba(223, 189, 129, 0.1) 100%);
  /*  background: linear-gradient(90deg,#b58542, #dfbd81 100%);*/
  /* border: 1px dashed #000000;*/
  border: 1px dashed#b58542;
  /*border: linear-gradient(90deg, #b58542, #dfbd81 100%) 1 1;*/
  border-radius: 20px;
  
    margin: 20px;
  }
  
  .icon svg {
    width: 60px;
    height: 60px;
    margin-bottom: 16px;
    color: #ccc;
  }
  
  .format-tip {
    font-size: 14px;
    color: #999;
    margin-top: 8px;
  }
  
  .upload-btn {
    width: 179px;
    height: 40px;
    background-image:  linear-gradient(90deg,#b58542, #dfbd81 100%);
    border-radius: 8px;
    font-size: 14px;
    
    color: #fff;
    border: none;
    cursor: pointer;
    margin-top: 16px;
  }
  
  .hidden {
    display: none;
  }
  .file-list {
    margin: 20px;
    text-align: left;
  }
  
  .file-list h4 {
    font-size: 16px;
    margin: 0 0 12px 0;
    color: #333;
  }
  
  .file-item {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 8px 12px;
    background: #f8f9fc;
    border-radius: 4px;
    margin-bottom: 8px;
  }
  
  .file-name {
    font-size: 16px;
    color: #1a1a1a;
   /* flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;*/
  }
  
  .file-size {
    color: #666;
    
    font-size: 16px;
  }
  
  .delete-btn {
    background: none;
    border: none;
    
    cursor: pointer;
    font-size: 16px;
    width: 24px;
    height: 24px;
    line-height: 24px;
    text-align: center;
    border-radius: 50%;
    transition: background 0.2s;
  }
  
  .delete-btn:hover {
    background: #fee;
  }
  </style>