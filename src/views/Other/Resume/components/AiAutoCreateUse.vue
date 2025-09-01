<template>
    <div class="selectuse-box">
        <div class="content">
            <div class="title">
                <div class="top" @click="step = 0">
                    <img class="previous-step" src="@/assets/images/前 icon@2x.png" alt="">
                    <h3>AI扫描·创建简历</h3>
                </div>
                <span class="tip">AI会自动生成简历表，投递前要自己检查准确性哦</span>
            </div>
            <!-- 上传器 -->
            <el-upload @before-upload="beforeAvatarUpload" class="upload-box ai-update" :limit="1" drag action="#"
                :accept="acceptTypes">
                <template #default>
                    <div class="scanBox">
                        <img class="upIcon" src="@/assets/images/上传 icon@2x.png">
                        <div class="tip">
                            <span>拖拽或请点击上方 "＋" 上传</span>
                            <span>上传格式为Word、PDF、Excel等</span>
                        </div>
                    </div>
                </template>
            </el-upload>
        </div>
    </div>
</template>

<script setup>
import { ElMessage } from 'element-plus';

const step = defineModel('step')

// 允许的文件类型
const acceptTypes = '.doc,.docx,.pdf,.xls,.xlsx'

const beforeAvatarUpload = (rawFile) => {
    console.log('上传文件:', rawFile)

    // 定义允许的文件类型和对应的MIME类型
    const allowedTypes = {
        'doc': 'application/msword',
        'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'pdf': 'application/pdf',
        'xls': 'application/vnd.ms-excel',
        'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    }

    // 获取文件扩展名
    const fileExtension = rawFile.name.split('.').pop().toLowerCase()

    // 检查文件类型
    if (!allowedTypes[fileExtension]) {
        ElMessage({
            message: '只支持上传 Word、PDF、Excel 格式的文件！',
            type: 'error',
            plain: true
        })
        return false
    }

    // 检查文件大小 (10MB)
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (rawFile.size > maxSize) {
        ElMessage.error('文件大小不能超过 10MB！')
        return false
    }

    // 额外的MIME类型检查（更严格）
    const fileType = rawFile.type
    const isValidMimeType = Object.values(allowedTypes).includes(fileType)

    if (!isValidMimeType) {
        ElMessage.error('文件格式不正确，请上传有效的文档文件！')
        return false
    }

    ElMessage.success('文件验证通过，开始上传...')
    // uploadFile(rawFile)

    return true
}

// 实际的文件上传函数（如果需要）
const uploadFile = async (file) => {
    try {
        // const formData = new FormData()
        // formData.append('file', file)
        // const response = await axios.post('/api/upload', formData)
        
        step.value = 2
    } catch (error) {
        ElMessage.error('文件上传失败，请重试！')
    }
}
</script>

<style lang="scss" scoped>
.selectuse-box {
    .content {
        display: flex;
        flex-direction: column;
        margin-top: 14%;
        align-items: center;
        gap: 80px;

        .title {
            display: flex;
            flex-direction: column;
            align-items: start;
            gap: 8px;
            width: 449px;

            .top {
                display: flex;
                align-items: center;

                h3 {
                    font-size: 24px;
                }

                img.previous-step {
                    width: 26px;
                    height: 26px;
                }
            }

            span.tip {
                font-size: 16px;
                font-weight: 400;
                color: #666666;
            }
        }

        .scanBox {
            display: flex;
            flex-direction: column;
            height: 100%;
            width: 100%;
            gap: 15px;
            justify-content: center;
            align-items: center;

            img.upIcon {
                width: 120px;
                height: 120px;
            }

            .tip {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
                color: #666666;
                font-size: 16px;
            }
        }
    }
}
</style>