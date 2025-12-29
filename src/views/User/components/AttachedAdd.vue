<template>
    <div class="card-box">
        <div class="title">
            <div class="left">
                <h3>附件简历</h3>
                <span>({{form && form.length ? form.length : 0}}/3)</span>
            
            </div>
            <img src="@/assets/images/添加 icon@2x.png" alt="" class="add" @click="openNewModal1">
        </div>
   
        <div class="content" v-if="form && form.length>0">
            <div class="item" v-for="(item, index) in form" :key="item.id || index">
                <div class="info-box" @click="handlePreview(item)" style="cursor: pointer; flex: 1;">
                    <img :src="getFileIcon(item.fileName)" alt="" class="app">
                    <div class="info">
                        <h3>{{item.fileName || '未命名文件'}}</h3>
                        <span class="time">更新于{{item.createTime || item.uploadTime || '未知时间'}}</span>
                    </div>
                </div>
                <el-dropdown trigger="click" placement="bottom" @click.stop>
                    <img src="@/assets/images/更多_icon@2x.png" alt="" class="more" />
                    <template #dropdown>
                        <el-dropdown-menu>
                            <!-- <el-dropdown-item @click="handlePreview(item)">预览</el-dropdown-item> -->
                            <el-dropdown-item @click="handleDownload(item)">下载</el-dropdown-item>
                            <el-dropdown-item @click="delItem(item)" divided>删除</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>
            <!-- <div class="item select">
                <div class="info-box">
                    <img src="@/assets/images/jpg  icon@2x.png" alt="" class="app">
                    <div class="info">
                        <h3>我的作品·2025版.jpg</h3>
                        <span class="time">更新于2025-08-12 16:50</span>
                    </div>
                </div>
                <img src="@/assets/images/更多_icon@2x.png" alt="" class="more">
            </div>
            <div class="item">
                <div class="info-box">
                    <img src="@/assets/images/ppt  icon@2x.png" alt="" class="app">
                    <div class="info">
                        <h3>自我介绍·2024版.ppt</h3>
                        <span class="time">更新于2025-08-12 16:50</span>
                    </div>
                </div>
                <img src="@/assets/images/更多_icon@2x.png" alt="" class="more">
            </div> -->
        </div>
        <div class="content" v-else>附件暂未上传</div>
        <PromptModel v-model="openPrompt">
            <template #title>
                <h3 class="tip">温馨提示</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <span class="msg">删除简历后不可恢复，确认删除吗？</span>
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="openPrompt = false">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="confirm">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
            </template>
        </PromptModel>  
    </div>
</template>

<script setup>
import { ref, inject, computed } from 'vue';
import PromptModel from '@/components/PromptModel_white.vue';
import { DelResumeById } from '@/apis/user'
import { ElMessage } from 'element-plus'
import jpgIcon  from '@/assets/images/jpg  icon@2x.png'
import pdfIcon  from  '@/assets/images/ppt  icon@2x.png'
import docIcon  from '@/assets/images/word  icon@2x.png'
import docxIcon  from '@/assets/images/word  icon@2x.png'
import pptIcon  from '@/assets/images/ppt  icon@2x.png'
import pptxIcon  from '@/assets/images/ppt  icon@2x.png'

const form = defineModel()
const openPrompt = ref(false)
const openNewModal = inject("openNewModal", null)
const attachmentId = ref(0)
const emit = defineEmits(['delResume'])

// 点击按钮时，向数组中添加新项，触发弹框渲染
const openNewModal1 = async() => {
    if (openNewModal) {
        await openNewModal()
    } else {
        ElMessage.warning('上传功能未初始化，请刷新页面重试')
        console.error('openNewModal 未找到，请检查父组件是否正确 provide')
    }
};

// 预览文件
const handlePreview = (item) => {
    if (!item.fileUrl && !item.filePath) {
        ElMessage.warning('文件URL不存在，无法预览')
        return
    }
    
    const fileUrl = item.fileUrl || item.filePath
    const fileName = item.fileName || '附件'
    const fileExtension = fileName.split('.').pop()?.toLowerCase() || ''
    
    // 根据文件类型选择预览方式
    if (fileExtension === 'pdf') {
        // PDF预览 - 在新窗口中打开
        window.open(fileUrl, '_blank')
    } else if (['jpg', 'jpeg', 'png', 'gif', 'bmp'].includes(fileExtension)) {
        // 图片预览 - 在新窗口中打开
        window.open(fileUrl, '_blank')
    } else if (['doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx'].includes(fileExtension)) {
        // Office文档 - 提示下载
        ElMessage.info('Office文档需要下载后使用相应软件打开')
        handleDownload(item)
    } else {
        // 其他文件类型 - 直接下载
        handleDownload(item)
    }
}

// 下载文件
const handleDownload = (item) => {
    if (!item.fileUrl && !item.filePath) {
        ElMessage.warning('文件URL不存在，无法下载')
        return
    }
    
    const fileUrl = item.fileUrl || item.filePath
    const fileName = item.fileName || '附件'
    
    // 创建下载链接
    const link = document.createElement('a')
    link.href = fileUrl
    link.download = fileName
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
}

// 获取文件图标
const getFileIcon = (fileName) => {
    if (!fileName) return jpgIcon
    const extension = fileName.split('.').pop()?.toLowerCase() || ''
    const iconMap = {
        'pdf': pdfIcon,
        'doc': docIcon,
        'docx': docxIcon,
        'ppt': pptIcon,
        'pptx':pptxIcon,
        'jpg': jpgIcon,
        'jpeg':jpgIcon,
        'png': jpgIcon
    }
    return iconMap[extension] || jpgIcon
}

//删除简历
const delItem = (item) => {
    attachmentId.value = item.id
    console.log('删除附件', item)
    openPrompt.value = true
}

const confirm = async() => {
    try {
        const res = await DelResumeById(attachmentId.value)
        if (res.code === 200 || res.businessCode === 200) {
            ElMessage.success(res.message || '删除成功')
            openPrompt.value = false
            emit('delResume')
        } else {
            ElMessage.error(res.message || '删除失败')
        }
    } catch (error) {
        console.error('删除附件失败:', error)
        ElMessage.error('删除失败，请重试')
    }
}

</script>

<style lang="scss" scoped>
.tip {
    font-size: 24px;
}

.delbox {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-top: 24px;

    span.msg {
        font-size: 18px;
    }

    .btnBox {
        margin-top: 32px;
        display: flex;
        justify-content: end;
        align-items: center;
        gap: 16px;

        .btn {
            font-weight: 800;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 8px;
            width: 112px;
            height: 46px;

            &.close {
                background-color: #fff;

                span {
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }

            &.suss {
                background-image: var(--background-golden);
                color: #fff;
            }
        }
    }
}
.card-box {
    min-height: 324px;
    background: #ffffff;
    border-radius: 20px;

    .title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 32px;
        border-radius: 20px 20px 0 0;
        height: 60px;
        background: var(--background-lightGolden);

        .left {
            display: flex;
            align-items: center;

            h3,
            span {
                font-size: 20px;
            }

            span {
                color: #666666;
            }
        }

        img.add {
            width: 20px;
        }
    }

    .content {
        display: flex;
        flex-direction: column;
        padding: 24px 16px;
        gap: 24px;

        .item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 9px 16px;
            border-radius: 8px;

            &.select {
                background-color: #f2f2f2;
            }

            .info-box {
                display: flex;
                align-items: end;
                gap: 8px;

                img.app {
                    width: 40px;
                    height: 40px;
                }

                .info {
                    h3 {
                        font-size: 16px;
                    }

                    span.time {
                        font-size: 14px;
                    }
                }
            }

            img.more {
                width: 20px;
                height: 20px;
            }
        }
    }
}
</style>