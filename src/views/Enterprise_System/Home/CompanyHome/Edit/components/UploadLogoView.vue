<template>
    <div class="edit-box">
        <div class="edit-content">
            <div class="progress-box">
                <div class="progress-title">
                    公司LOGO {{ step }}/7
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: step / 7 * 100 + '%' }"></div>
                </div>
            </div>
            <div class="why-tip">
                <div class="sub">上传公司logo有什么用?</div>
                <div class="text">公司logo将出现在公司主页以及公司下展示的所有职位上，是吸引牛人注意力的重要元素。</div>
            </div>
            <el-form ref="formRef" :model="form" :rules="rules" class="edit-list">
                <div class="edit-item">
                    <div class="item one">
                        <el-form-item prop="logo">
                            <UploadLogo @change="updLogo" v-model="form.logo" />
                            <div v-if="uploading" style="margin-top: 8px; color: #409eff; font-size: 12px;">
                                正在上传logo...
                            </div>
                        </el-form-item>
                    </div>
                </div>
            </el-form>
        </div>
        <div class="btn-box">
            <div class="btn" @click="step = 7">跳过</div>
            <div class="btn befor" @click="step = 5">上一步</div>
            <div class="btn next" @click="next">下一步</div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import UploadLogo from './UploadLogo.vue';
import { uploadFile } from '@/apis/file';
import { ElMessage } from 'element-plus';

const step = defineModel('step')
const form = defineModel()

const rules = reactive({
    logo: [
        { required: true, message: '请上传公司Logo', trigger: 'blur' }
    ]
})
const formRef = ref(null)
const uploading = ref(false) // 上传状态

// 处理 logo 变化，自动上传并保存 URL
const updLogo = async (imageObj) => {
    console.log("上传logo", imageObj, form)
    
    // 如果 imageObj 有 file 属性，说明是新选择的文件，需要上传
    // 但如果已经有 serverUrl，说明已经上传过了，不需要重复上传
    if (imageObj && imageObj.file && !imageObj.serverUrl) {
        try {
            uploading.value = true;
            
            // 上传文件到 /api/file/upload
            const res = await uploadFile(imageObj.file, 'logo');
            
            // 获取上传后的 URL
            let logoUrl = null;
            if (Array.isArray(res.data) && res.data.length > 0) {
                logoUrl = res.data[0].url || res.data[0].fileUrl || res.data[0];
            } else if (res.data?.url) {
                logoUrl = res.data.url;
            } else if (typeof res.data === 'string') {
                logoUrl = res.data;
            }
            
            if (logoUrl) {
                // 更新 form.logo，添加 serverUrl 属性用于后续提交
                // 保留原始对象用于预览，但添加 serverUrl 标记已上传
                const updatedImageObj = {
                    ...imageObj,
                    serverUrl: logoUrl // 保存服务器 URL，标记已上传
                };
                form.value.logo = updatedImageObj;
                console.log("Logo上传成功，URL:", logoUrl, "完整对象:", updatedImageObj);
                ElMessage.success('Logo上传成功');
            } else {
                ElMessage.error('上传成功但未获取到文件URL');
            }
        } catch (error) {
            console.error('Logo上传失败:', error);
            ElMessage.error('Logo上传失败，请稍后重试');
            // 上传失败时，保留 file 对象，让 EditDrawer 中的备用逻辑处理
        } finally {
            uploading.value = false;
        }
    } else if (imageObj && typeof imageObj === 'string') {
        // 如果已经是 URL 字符串，直接保存
        form.value.logo = imageObj;
        console.log("Logo 是字符串，直接保存:", imageObj);
    } else if (imageObj && imageObj.serverUrl) {
        // 如果对象中已有 serverUrl，说明已经上传过了，直接使用
        form.value.logo = imageObj;
        console.log("Logo 已有 serverUrl，直接使用:", imageObj.serverUrl);
    } else if (!imageObj) {
        // 清空 logo
        form.value.logo = '';
        console.log("Logo 已清空");
    }
}

// 表单校验函数
const validateForm = () => {
    return new Promise((resolve, reject) => {
        if (!formRef.value) {
            reject(new Error('表单引用未找到'))
            return
        }
        formRef.value.validate((valid) => {
            if (valid) {
                resolve(true)
            } else {
                reject(new Error('请完善表单信息'))
            }
        })
    })
}

const next = async () => {
    await validateForm()
    step.value = 7
}
</script>

<style lang="scss" scoped>
.edit-box {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    padding: 0 78px;
    padding-bottom: 24px;

    .btn-box {
        display: flex;
        justify-content: end;
        flex-shrink: 0;
        height: 41px;
        gap: 24px;

        .btn {
            height: 100%;
            padding: 8px 48px;
            font-size: 18px;
            border: 1px solid #000000;
            border-radius: 8px;

            &.befor {
                border: none;
                background: #f2f2f2;
            }

            &.next {
                color: #fff;
                border: none;
                background-image: var(--background-golden);
            }
        }
    }

    .edit-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        padding-bottom: 24px;
        overflow: auto;

        .progress-box {
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            margin-right: 10px;
            gap: 8px;

            .progress-title {
                font-size: 24px;
                font-weight: 800;
            }

            .progress-bar {
                height: 8px;
                border-radius: 34px;
                background-color: #f5f5f5;

                .progress-fill {
                    height: 100%;
                    width: 0;
                    border-radius: 34px;
                    background-image: var(--background-golden);
                }
            }
        }

        .why-tip {
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            margin-right: 10px;
            gap: 8px;
            margin-top: 16px;
            margin-bottom: 24px;
            background: #f2f2f2;
            border-radius: 8px;
            padding: 24px;

            .sub {
                font-size: 14px;
            }

            .text {
                font-size: 14px;
                color: #666666;
            }
        }

        .edit-list {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 4px;
            overflow: auto;
            padding-right: 10px;

            .edit-item {
                flex-shrink: 0;
                display: flex;
                flex-direction: column;
                gap: 8px;

                .edit-tip {
                    font-size: 18px;
                    color: #666666;
                }

                .item {
                    width: 100%;
                }
            }
        }
    }

}
</style>