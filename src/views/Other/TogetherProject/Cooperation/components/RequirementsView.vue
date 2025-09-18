<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>项目内容 {{ step }}/3</h3>
                <div class="line-box">
                    <span :style="{ width: (step / 3 * 100) + '%' }"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title">合作方式</div>
                    <div class="option-item" style="flex-direction: row;">
                        <div class="item">
                            <div :class="{ btn: true, select: form.cooperation_mode == '小时制工作' }"
                                @click="form.cooperation_mode = '小时制工作'">
                                <img v-if="form.cooperation_mode == '小时制工作'" src="@/assets/images/小时制-选中 icon@2x.png"
                                    style="width: 15px;">
                                <img v-else src="@/assets/images/小时制 icon@2x.png" style="width: 15px;">
                                <span>小时制工作</span>
                            </div>
                        </div>
                        <div class="item">
                            <div :class="{ btn: true, select: form.cooperation_mode == '项目制工作' }"
                                @click="form.cooperation_mode = '项目制工作'">
                                <img v-if="form.cooperation_mode == '项目制工作'" src="@/assets/images/项目制-选中  icon@2x.png"
                                    style="width: 15px;">
                                <img v-else src="@/assets/images/项目制 icon@2x.png" style="width: 15px;">
                                <span>项目制工作</span>
                            </div>
                        </div>
                    </div>
                    <div class="tip">*自由安排人才的工作和时长，按实际工作时长结算费用。</div>
                </div>
                <div class="column-item">
                    <div class="title">预算范围</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="budget">
                            <el-select v-model="form.budget" placeholder="请选择或填写预算金额范围">
                                <el-option label="全部" value="全部" />
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">结算方式</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="pay_type">
                            <el-select v-model="form.pay_type" placeholder="请选择项目结算方式">
                                <el-option label="全部" value="全部" />
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item" v-show="form.cooperation_mode == '小时制工作'">
                    <div class="title">工作时长</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="time">
                            <el-select v-model="form.time" placeholder="请选择或填写每日工作时长">
                                <el-option label="全部" value="全部" />
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">工作经验</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="exp">
                            <el-select v-model="form.exp" multiple placeholder="请选择工作经验范围">
                                <el-option label="全部" value="全部" />
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <div class="btn" @click="step = 1">上一步</div>
                <div class="btn next" @click="next">下一步</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, computed } from 'vue'

const form = defineModel()
const step = defineModel('step')
const formRef = ref()

// 表单校验
const rules = reactive({
    budget: [
        { required: true, message: '请选择预算范围', trigger: 'blur' }
    ],
    pay_type: [
        { required: true, message: '请选择结算方式', trigger: 'blur' }
    ],
    time: [{
        validator: (rule, value, callback) => {
            if (form.value.cooperation_mode == '小时制工作' && value?.trim() == '') {
                callback(new Error('请输入工作时长'))
                return
            }
            callback()
        }, trigger: 'blur'
    }],
    exp: [
        { required: true, message: '请选择项目地点', trigger: 'blur' }
    ]
})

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
    try {
        await validateForm()
        step.value = 3
    } catch (error) {
        console.error('表单验证失败:', error.message)
        ElMessage.error(error.message)
    }
}

onMounted(() => {
    if (formRef.value) {
        formRef.value.clearValidate()
    }
})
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
                background-color: #f6f6f6;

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
            min-height: 580px;
            gap: 16px;

            .column-item {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .title {
                    font-size: 18px;
                    color: #666666;
                }

                &>.tip {
                    font-size: 14px;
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
                            gap: 4px;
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

            &>.btn {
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
