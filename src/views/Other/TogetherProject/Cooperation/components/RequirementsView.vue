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
                                @click="chage('小时制工作')">
                                <img v-if="form.cooperation_mode == '小时制工作'" src="@/assets/images/小时制-选中 icon@2x.png"
                                    style="width: 15px;">
                                <img v-else src="@/assets/images/小时制 icon@2x.png" style="width: 15px;">
                                <span>小时制工作</span>
                            </div>
                        </div>
                        <div class="item">
                            <div :class="{ btn: true, select: form.cooperation_mode == '项目制工作' }"
                                @click="chage('项目制工作')">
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
                                <el-option v-for="(item, index) in cities" :key="index" :label="item.label" :value="item.value" />

                                <template #footer>
                                    <el-button v-if="!isAdding" text bg size="small" @click="onAddOption">
                                      自定义
                                    </el-button>
                                    <template v-else>
                                      <el-input
                                        v-model="optionName"
                                        class="option-input"
                                        placeholder="input option name"
                                        size="small"
                                      />
                                      <el-button type="primary" size="small" @click="onConfirm">
                                        确定
                                      </el-button>
                                      <el-button size="small" @click="clear">取消</el-button>
                                    </template>
                                  </template>
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">结算方式</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="pay_type">
                            <el-select v-if="form.cooperation_mode == '小时制工作'" v-model="form.pay_type" placeholder="请选择项目结算方式">
                                <el-option label="按小时结算" value="按小时结算" />
                                <el-option label="按日结算" value="按日结算" />
                                <el-option label="结算方式可协商" value="结算方式可协商" />
                            </el-select>
                            <el-select v-if="form.cooperation_mode == '项目制工作'" v-model="form.pay_type" placeholder="请选择项目结算方式">
                                <el-option label="按任务结算" value="按任务结算" />
                                
                                <el-option label="结算方式可协商" value="结算方式可协商" />
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item" v-show="form.cooperation_mode == '小时制工作'">
                    <div class="title">工作时长</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="time">
                            <el-select v-model="form.time" placeholder="请选择或填写每日工作时长">
                                <el-option v-for="(item, index) in workHours" :key="index" :label="item.label" :value="item.value" />
                                
                                <template #footer>
                                    <el-button v-if="!isAdding1" text bg size="small" @click="onAddOption1">
                                      自定义（小时或天）
                                    </el-button>
                                    <template v-else>
                                      <el-input
                                        v-model="optionName1"
                                        class="option-input"
                                        placeholder="input option name"
                                        size="small"
                                      />
                                      <el-button type="primary" size="small" @click="onConfirm1">
                                        确定
                                      </el-button>
                                      <el-button size="small" @click="clear1">取消</el-button>
                                    </template>
                                  </template>
                            
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">工作经验</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="exp">
                            <el-select v-model="form.exp"  placeholder="请选择工作经验范围">
                                <el-option label="0~3年经验" value="0~3年经验" />
                                <el-option label="3~5年经验" value="3~5年经验" />
                                <el-option label="5~10年经验" value="5~10年经验" />
                                <el-option label="10年以上经验" value="10年以上经验" />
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
const isAdding = ref(false)
const isAdding1 = ref(false)
const value = ref([])
const optionName = ref('')

const value1 = ref([])
const optionName1 = ref('')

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
const cities = ref([
    {
        value:"1k以下",
        label:"1k以下"
    },
    {
        value:"1-3k",
        label:"1-3k"
    },
    {
        value:"3-5k",
        label:"3-5k"
    },    
    {
        value:"5-10k",
        label:"5-10k"
    },
    {
        value:"10-20k",
        label:"10-20k"
    }
])
const onAddOption = () => {
  isAdding.value = true
}

const onConfirm = () => {
  if (optionName.value) {
    cities.value.push({
      label: optionName.value,
      value: optionName.value,
    })
    clear()
  }
}

const workHours = ref([
        {
            value:"1-3小时",
            label:"1-3小时"
        },
        {
            value:"3-6小时",
            label:"3-6小时"
        },
        {
            value:"6-8小时",
            label:"6-8小时"
        }
])

const onAddOption1 = () => {
  isAdding1.value = true
}

const onConfirm1 = () => {
  if (optionName1.value) {
    workHours.value.push({
      label: optionName1.value,
      value: optionName1.value,
    })
    clear()
  }
}

const clear = () => {
  optionName.value = ''
  isAdding.value = false
}
const clear1 = () => {
  optionName1.value = ''
  isAdding1.value = false
}

const chage = (mode) => {
    form.value.cooperation_mode = mode;  // 更新选中的合作方式
    
    // 根据切换的类型，自动设定其他数值
    if (mode === '小时制工作') {
            console.log("23", form)
        form.value.pay_type = '按小时结算'; // 结算方式
    } else if (mode === '项目制工作') {
        console.log("2333")
        form.value.pay_type = '按项目结算'; // 结算方式
    }
};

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
