<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>项目概览 {{ step }}/4</h3>
                <div class="line-box">
                    <span :style="{ width: (step / 4 * 100) + '%' }"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title">项目名称</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="recentlyJob">
                            <el-input class="dark" v-model="form.project_name"
                                placeholder="一句话介绍：例：“为35+职场人打造的专业提升平台”"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">项目类型</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="recentlyJob">
                            <el-select class="dark" v-model="form.project_type" placeholder="请选择项目类别"></el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">项目地点</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="recentlyJob">
                            <el-select class="dark" v-model="form.address" placeholder="请选择项目地点"></el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">项目详情</div>
                    <div class="option-item">
                        <div class="item">
                            <TextareaBox style="height: 156px;" v-model="form.detail" :max-len="500"
                                placeholder="请详细介绍您的项目，例如项目背景、目标用户、解决了什么市场痛痛点、商业模式等"></TextareaBox>
                        </div>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <div class="btn next" @click="next">下一步</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, reactive, watch } from 'vue'

const form = defineModel()
const step = defineModel('step')
const formRef = ref()

// 限制工作内容最大输入长度
const maxLen = ref(5000)
watch(() => form.value.introduction, (newVal) => {
    if (newVal.length > maxLen.value) {
        form.value.introduction = newVal.slice(0, maxLen.value)
    }
})

// 表单校验
const rules = reactive({})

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
    // await validateForm()
    step.value = 5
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
            min-height: 550px;
            gap: 16px;

            .column-item {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .title {
                    font-size: 18px;
                    color: #666666;
                }

                .option-item {
                    display: flex;
                    flex-direction: row;
                    gap: 24px;

                    .item {
                        flex: 1;
                        min-height: 52px;

                        .textBox {
                            position: relative;
                            background: #e0e0e0;
                            border-radius: 8px;
                            height: 120px;

                            .tip {
                                position: absolute;
                                display: flex;
                                align-items: center;
                                gap: 8px;
                                bottom: 20px;
                                right: 16px;
                                font-size: 18px;

                                span.max::before {
                                    content: '/';
                                }

                                .useAi {
                                    font-size: 14px;
                                    color: #fff;
                                    padding: 4px 16px;
                                    background: #febc2f;
                                    border-radius: 21px;

                                    &:hover {
                                        background: #fac148;
                                    }
                                }
                            }

                            .textCtx {
                                box-sizing: border-box;
                                font-size: 20px;
                                padding: 24px;
                                margin: 0;
                                border: none;
                                outline: none;
                                background-color: transparent;
                                width: 100%;
                                height: 100%;
                                resize: none;
                                font-family: 'PingFang SC', 'PingFang SC-400';

                                &::-webkit-scrollbar {
                                    display: none !important;
                                }

                                &::placeholder {
                                    font-size: 18px;
                                    color: #a8abb2;
                                }
                            }
                        }

                        .btn {
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            height: 100%;
                            font-size: 18px;
                            background-color: #e0e0e0;
                            border-radius: 8px;
                            cursor: pointer;
                            transition: all 0.3s ease;

                            &:hover {
                                background-color: #d0d0d0;
                            }

                            &.select {
                                color: #fff;
                                background-image: var(--background-golden);

                                &:hover {
                                    opacity: 0.9;
                                }
                            }
                        }
                    }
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
