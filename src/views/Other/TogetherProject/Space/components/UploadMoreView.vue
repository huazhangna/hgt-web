<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>上传更多 {{ step }}/4</h3>
                <div class="line-box">
                    <span :style="{ width: (step / 4 * 100) + '%' }"></span>
                </div>
            </div>
            <div class="subMsg">上传商业计划书(BP)、产品演示PPT或产品图片，将极大增加您获得关注的机会</div>
            <div style="min-height: 510px;">
                <UploadCtxView v-model="form"></UploadCtxView>
            </div>
            <div class="submit-box">
                <div class="btn" @click="step = 3">上一步</div>
                <div class="btn next" @click="next">预览发布</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import UploadCtxView from './UploadCtxView.vue'


const form = defineModel()
const step = defineModel('step')

// 下一步
const next = async () => {
    step.value = 5
}
</script>

<style lang="scss" scoped>
.upload-box {
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        background: #e8e8e8 !important;
    }
}

.error-message {
    color: #ff4d4f;
    font-size: 14px;
    margin-top: 8px;
}

.title {
    font-weight: bold;
    margin-bottom: 12px;
    color: #333;
}

.imgList,
.fileList {
    margin-top: 12px;
}

.infomation-box {
    display: flex;
    height: 100%;
    padding-top: 12%;
    flex-direction: column;
    align-items: center;

    .content {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 70%;
        min-width: 496px;

        .subMsg {
            font-size: 16px;
            color: #666666;
        }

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
                background-color: #f6f6f6;

                span {
                    display: flex;
                    height: 100%;
                    background-image: var(--background-golden);
                    border-radius: 34px;
                }
            }
        }

        .submit-box {
            user-select: none;
            display: flex;
            justify-content: end;
            gap: 24px;
            margin-top: 24px;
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

                &.next {
                    color: #fff;
                    border: none;
                    background-image: var(--background-golden);
                }
            }
        }
    }
}

// 添加错误样式
:deep(.el-form-item__error) {
    color: #ff4d4f;
    font-size: 12px;
    margin-top: 4px;
}

:deep(.el-input.dark .el-input__inner) {
    &::placeholder {
        color: #999;
    }

    &:focus {
        border-color: #409eff;
    }
}

:deep(.el-input.dark.is-error .el-input__inner) {
    border-color: #ff4d4f;
}
</style>
