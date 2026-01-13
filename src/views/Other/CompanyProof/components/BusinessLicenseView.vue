<template>
    <div class="base-box">
        <div class="content">
            <div class="progress-box">
                <h3>上传营业执照 {{ step }}/2</h3>
                <div class="progress-bar">
                    <div class="fill" :style="{ width: (step / 3) * 100 + '%' }"></div>
                </div>
            </div>
            <el-form-item class="column-box">
                <el-upload class="upload-box businessCard-update" :limit="1" drag action="#"
                    @change="handleAvatarChange($event)" :show-file-list="false" :auto-upload="false"
                    ref="uploadRef">
                    <template #default>
                        <div v-show="!isActive" class="upBtn"><img src="@/assets/images/上传icon@2x.png">上传照片</div>
                        <div v-show="isActive" class="image-preview">
                        <img class="temp" :src="businessCardTemp">
                            <div class="delete-btn" @click.stop="handleDelete">
                                <el-icon><Delete /></el-icon>
                            </div>
                        </div>
                    </template>
                </el-upload>
                <!-- 识别状态提示 -->
                <!-- <div v-if="ocrStatus" class="ocr-status" :class="ocrStatus.type">
                    <el-icon v-if="ocrStatus.type === 'success'"><SuccessFilled /></el-icon>
                    <el-icon v-else-if="ocrStatus.type === 'warning'"><Warning /></el-icon>
                    <el-icon v-else><InfoFilled /></el-icon>
                    <span>{{ ocrStatus.message }}</span>
                </div> -->
            </el-form-item>
        </div>
        <div class="btn-box">
            <!-- <div class="goldenBorder beforBtn" @click="step = 1">
                <span>上一步</span>
            </div> -->
            <div :class="{ subBtn: true, isActive: isActive }" @click="next">
                <span>下一步</span>
            </div>
        </div>
        <div class="btn-box mt">
            <!-- <div class="goldenBorder beforBtn" @click="step = 1">
                <span>上一步</span>
            </div> -->
            <div class="goldenBorder beforBtn" @click="next1">
                <span>手动填写</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import businessTemp from '@/assets/images/营业执照 icon@2x.png'
import { ElMessage } from 'element-plus'
import { Delete, SuccessFilled, Warning, InfoFilled } from '@element-plus/icons-vue'
import { uploadFile } from '@/apis/file'
import { ocrBusinessLicense } from '@/apis/company'

const form = defineModel()
const step = defineModel('step')
const businessCardTemp = ref(businessTemp)
const uploadFileRef = ref(null) // 保存上传的文件对象
const uploading = ref(false) // 上传状态
const uploadRef = ref(null) // el-upload 组件引用
const ocrStatus = ref(null) // OCR识别状态

const isActive = computed(() => {
    return businessCardTemp.value !== businessTemp
})

// 删除上传的图片
const handleDelete = () => {
    // 清除文件引用
    uploadFileRef.value = null
    // 重置图片预览
    businessCardTemp.value = businessTemp
    // 清除上传组件中的文件
    if (uploadRef.value) {
        uploadRef.value.clearFiles()
    }
    // 清除OCR状态
    ocrStatus.value = null
    ElMessage.success('已删除上传的图片')
}

const handleAvatarChange = (file, index) => {
    if (file.raw) {
        // 保存文件对象，用于后续上传
        uploadFileRef.value = file.raw
        
        // 预览图片
        const reader = new FileReader()
        reader.onload = (e) => {
            businessCardTemp.value = e.target.result
        }
        reader.readAsDataURL(file.raw)
    }
}

//手动填写
const next1 = () => {
    step.value = 2
}
const next = async () => {
    if (!isActive.value) {
        ElMessage.warning('请先上传营业执照图片')
        return
    }
    
    if (!uploadFileRef.value) {
        ElMessage.warning('请先选择营业执照图片')
        return
    }
    
    if (uploading.value) {
        return // 防止重复提交
    }
    
    try {
        uploading.value = true
        ocrStatus.value = null // 清除之前的状态
        
        ElMessage.info('正在上传图片...')
        
        // 1. 先上传文件到服务器，获取OBS地址
        const uploadResponse = await uploadFile(uploadFileRef.value, 'private')
        
        if (!uploadResponse || uploadResponse.code !== 200) {
            throw new Error(uploadResponse?.message || '文件上传失败')
        }
        
        // 获取上传后的文件信息（返回的是数组，取第一个）
        const fileData = Array.isArray(uploadResponse.data) ? uploadResponse.data[0] : uploadResponse.data
        const imageUrl = fileData?.url || fileData?.path
        
        if (!imageUrl) {
            throw new Error('未获取到文件地址')
        }
        
        ElMessage.info('图片上传成功，正在识别...')
        
        // 2. 调用OCR识别接口
        let ocrData = null
        let ocrError = null
        try {
            const ocrResponse = await ocrBusinessLicense(imageUrl)
            
            if (ocrResponse && ocrResponse.code === 200) {
                ocrData = ocrResponse.data
            } else {
                // API返回了错误响应
                ocrError = {
                    type: 'api_error',
                    message: ocrResponse?.message || '识别服务返回错误'
                }
            }
        } catch (ocrErr) {
            console.warn('OCR识别失败，将允许用户手动输入:', ocrErr)
            // 区分不同类型的错误
            if (ocrErr.message?.includes('网络') || ocrErr.message?.includes('timeout') || ocrErr.message?.includes('连接')) {
                ocrError = {
                    type: 'network_error',
                    message: '网络连接失败，请检查网络后重试或手动填写'
                }
            } else if (ocrErr.message?.includes('服务') || ocrErr.message?.includes('服务不可用')) {
                ocrError = {
                    type: 'service_error',
                    message: '识别服务暂时不可用，请稍后重试或手动填写'
                }
            } else {
                ocrError = {
                    type: 'unknown_error',
                    message: '识别失败，请手动填写信息'
                }
            }
        }
        
        // 3. 处理识别结果
        if (ocrData && ocrData.verifySuccess) {
            let hasFilled = false
            let filledFields = []
            
            // 根据识别结果填充表单字段
            // 统一社会信用代码
            if (ocrData.creditcode) {
                form.value.company_id = ocrData.creditcode
                hasFilled = true
                filledFields.push('统一社会信用代码')
            }
            // 公司名称
            if (ocrData.name) {
                form.value.company_name = ocrData.name
                hasFilled = true
                filledFields.push('公司名称')
            }
            // 法人姓名
            if (ocrData.frname) {
                form.value.representative = ocrData.frname
                hasFilled = true
                filledFields.push('法人姓名')
            }
            
            // 显示识别状态
            if (hasFilled) {
                ocrStatus.value = {
                    type: 'success',
                    message: `识别成功，已自动填充：${filledFields.join('、')}`
                }
                ElMessage.success('营业执照识别成功，已自动填充信息')
            } else {
                // 识别成功但未识别到关键信息（可能是图片质量问题）
                ocrStatus.value = {
                    type: 'warning',
                    message: '识别完成，但未识别到关键信息。可能是图片不清晰，建议重新上传或手动填写'
                }
                ElMessage.warning('识别完成，但未识别到关键信息，请手动填写')
            }
        } else if (ocrError) {
            // OCR识别失败 - 显示具体错误信息
            ocrStatus.value = {
                type: 'info',
                message: ocrError.message + '（可继续手动填写）'
            }
            ElMessage.warning(ocrError.message + '，您可以继续手动填写信息')
        } else {
            // 未知情况
            ocrStatus.value = {
                type: 'info',
                message: '未获取到识别结果，请手动填写信息'
            }
            ElMessage.info('未获取到识别结果，请手动填写信息')
        }
        
        // 4. 无论识别成功与否，都允许进入下一步手动输入
    step.value = 2
        
    } catch (error) {
        console.error('上传失败:', error)
        ocrStatus.value = {
            type: 'info',
            message: '图片上传失败，请重新上传或手动填写信息'
        }
        ElMessage.error(error.message || '上传失败，请重试')
        // 上传失败时不允许进入下一步
    } finally {
        uploading.value = false
    }
}
</script>

<style lang="scss" scoped>
.upload-box.businessCard-update {
    position: relative;

    .temp {
        width: 110%;
    }

    .upBtn {
        display: flex;
        align-items: center;
        gap: 2px;
        position: absolute;
        top: 40%;
        left: 40%;
        transform: (-50%, -50%);
        padding: 8px 24px;
        color: #fff;
        border-radius: 28px;
        background-image: var(--background-golden);
        opacity: .9;
        z-index: 1;

        img {
            width: 18px;
        }
    }

    &:hover {
        .upBtn {
            opacity: 1;
        }
    }

    .image-preview {
        position: relative;
        width: 100%;
        height: 100%;

        .temp {
            width: 110%;
            display: block;
        }

        .delete-btn {
            position: absolute;
            top: 8px;
            right: 8px;
            width: 32px;
            height: 32px;
            background-color: rgba(0, 0, 0, 0.6);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s;
            z-index: 10;

            &:hover {
                background-color: rgba(255, 0, 0, 0.8);
                transform: scale(1.1);
            }

            .el-icon {
                color: #fff;
                font-size: 18px;
            }
        }
    }
}

.ocr-status {
    margin-top: 12px;
    padding: 8px 12px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;

    &.success {
        background-color: #f0f9ff;
        color: #67c23a;
        border: 1px solid #b3e19d;
    }

    &.warning {
        background-color: #fdf6ec;
        color: #e6a23c;
        border: 1px solid #f5dab1;
    }

    &.info {
        background-color: #f4f4f5;
        color: #909399;
        border: 1px solid #d3d4d6;
    }

    .el-icon {
        font-size: 16px;
    }
}

.base-box {
    padding: 56px 63px 0 64px;
    height: 100%;

    .content {
        height: calc(425px - 56px);

        .progress-box {
            h3 {
                font-size: 22px;
                margin-bottom: 8px;
            }

            .progress-bar {
                height: 8px;
                border-radius: 34px;

                .fill {
                    width: 30%;
                    height: 100%;
                    border-radius: 34px;
                    background-image: var(--background-golden);
                }
            }
        }

        .column-box {
            display: flex;
            flex-direction: column;
            margin-top: 32px;
            gap: 32px;

            .title {
                margin-bottom: 10px;

                h3 {
                    font-size: 20px;
                }

                span {
                    font-size: 14px;
                }
            }

            .column-item {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .option-item {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;

                    .item {
                        flex: 1;
                        position: relative;
                        display: flex;
                        flex-direction: row;
                        justify-content: center;
                        align-items: center;
                        height: 52px;

                        .inputCtx {
                            padding-left: 50px;
                        }

                        .ipnt-title {
                            position: absolute;
                            display: flex;
                            justify-content: start;
                            padding-left: 5%;
                            align-items: center;
                            width: 130px;
                            height: 100%;
                            top: 50%;
                            left: 0;
                            font-size: 16px;
                            transform: translateY(-50%);
                            z-index: 999;
                        }
                    }
                }
            }
        }

    }
    .mt{
        margin-top: 12px;
    }
    .btn-box {
        display: flex;
        width: 100%;
        gap: 24px;
        justify-content: space-between;

        .beforBtn {
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 16px;
          /*  width: 143px;*/
            width:100%;
            height: 46px;
            border-radius: 8px;

            span {
                font-size: 16px;
                color: transparent;
                background-image: var(--background-golden);
                background-clip: text;
                -webkit-background-clip: text;
            }
        }

        .subBtn {
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 46px;
            background-color: #666666;
            border-radius: 8px;
            cursor: not-allowed;

            &.isActive {
                background-image: var(--background-golden);
                cursor: pointer;

                &:hover {
                    opacity: 0.9;
                    transform: translateY(-1px);
                }

                &:active {
                    transform: translateY(0);
                }
            }

            span {
                font-size: 16px;
                color: #fff;
            }
        }

        .subBtn1 {
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 46px;
            background-color: #666666;
            border-radius: 8px;
            cursor: pointer;

            &.isActive {
                background-image: var(--background-golden);
                cursor: pointer;

                &:hover {
                    opacity: 0.9;
                    transform: translateY(-1px);
                }

                &:active {
                    transform: translateY(0);
                }
            }

            span {
                font-size: 16px;
                color: #fff;
            }
        }
    }
}
</style>