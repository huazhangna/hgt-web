<template>
    <div class="base-box">
        <div class="content">
            <div class="progress-box">
                <h3>编辑公司信息 {{ step }}/2</h3>
                <div class="progress-bar">
                    <div class="fill" :style="{ width: (step / 3) * 100 + '%' }"></div>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="option-item">
                        <el-form-item class="item" prop="company_name">
                            <div class="ipnt-title">企业名称</div>
                            <el-input class="idcard extend" clearable v-model="form.company_name"
                                placeholder="请输入企业名称"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="option-item">
                        <el-form-item class="item" prop="company_id">
                            <div class="ipnt-title">统一社会信用代码</div>
                            <el-input class="idcard extend" clearable v-model="form.company_id"
                                placeholder="请输入统一社会信用代码"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="option-item">
                        <el-form-item class="item" prop="representative">
                            <div class="ipnt-title">法定代表人</div>
                            <el-input class="idcard extend" clearable v-model="form.representative"
                                placeholder="请输入法定代表人"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="option-item">
                        <el-form-item class="item" prop="representative_idcard">
                            <div class="ipnt-title">法人身份证号</div>
                            <el-input class="idcard extend" clearable v-model="form.representative_idcard"
                                placeholder="请输入身份证号">
                            </el-input>
                        </el-form-item>
                    </div>
                </div>
            </el-form>
        </div>
        <div class="btn-box">
            <div class="goldenBorder beforBtn" @click="step = 1">
                <span>上一步</span>
            </div>
            <div :class="{ subBtn: true, isActive: isActive }"  @click="handleSubmit">
                <span>下一步</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'

const form = defineModel()
const step = defineModel('step')
const formRef = ref()
const emit = defineEmits(['submit'])

// 统一社会信用代码校验
const validateCompanyId = (rule, value, callback) => {
    if (!value) {
        return callback(new Error('请输入统一社会信用代码'))
    }

    // 统一社会信用代码格式校验（18位，包含数字和字母）
    const reg = /^[0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}$/
    if (!reg.test(value)) {
        return callback(new Error('统一社会信用代码格式不正确'))
    }

    callback()
}

// 身份证号校验
const validateIdCard = (rule, value, callback) => {
    if (!value) {
        return callback(new Error('请输入身份证号码'))
    }

    // 身份证号简单格式校验（18位，最后一位可能是X）
    const reg = /^[1-9]\d{5}(19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/
    if (!reg.test(value)) {
        return callback(new Error('身份证号码格式不正确'))
    }

    callback()
}

// 法定代表人校验（中文姓名）
const validateRepresentative = (rule, value, callback) => {
    if (!value) {
        return callback(new Error('请输入法定代表人姓名'))
    }

    // 中文姓名校验（2-10个中文字符）
    const reg = /^[\u4e00-\u9fa5]{2,10}$/
    if (!reg.test(value)) {
        return callback(new Error('请输入有效的中文姓名（2-10个字符）'))
    }

    callback()
}

const rules = reactive({
    company_name: [
        { required: true, message: '请输入企业名称', trigger: 'blur' },
        { min: 2, max: 50, message: '企业名称长度在2到50个字符', trigger: 'blur' }
    ],
    company_id: [
        { required: true, validator: validateCompanyId, trigger: 'blur' }
    ],
    representative: [
        { required: true, validator: validateRepresentative, trigger: 'blur' }
    ],
    representative_idcard: [
        { required: true, validator: validateIdCard, trigger: 'blur' }
    ]
})

// 计算是否完成所有条件
const isActive = computed(() => {
    if (!form.value) return false
    const { company_name, company_id, representative, representative_idcard } = form.value
    return company_name && company_id && representative && representative_idcard
})

// 处理提交
const handleSubmit = async () => {
    if (!isActive.value) {
        try {
            await validateForm()
        } catch (error) {
            ElMessage.warning(error.message)
        }
        return
    }

    try {
        await validateForm()
        await next()
    } catch (error) {
        ElMessage.warning('请完善表单信息')
    }
}

const next = async () => {
    if (!isActive.value) return
    // 进行上传校验操作
    emit('submit', form)
  // step.value = 3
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
</script>

<style lang="scss" scoped>
.base-box {
    padding: 56px 63px 0 64px;
    height: 100%;

    .btn-box {
        display: flex;
        width: 100%;
        gap: 24px;
        justify-content: space-between;

        .beforBtn {
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 16px;
            width: 143px;
            height: 46px;
            cursor: pointer;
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
    }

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
            gap: 0px;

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

                    .subBtn {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        background-color: #666666;
                        border-radius: 8px;
                        width: 100%;
                        height: 46px;
                        color: #fff;
                        cursor: not-allowed;
                        transition: all 0.3s ease;

                        &.isOver {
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
                    }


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
                            width: 160px;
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
}
</style>
