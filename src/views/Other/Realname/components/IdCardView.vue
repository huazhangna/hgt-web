<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>实名认证</h3>
                <div class="change" @click="step = 1">
                    <img src="@/assets/images/切换 icon@2x.png" alt="">
                    <span>切换为身份证上传</span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="title">
                    <h3>请填写您的真实身份信息</h3>
                    <span>我们将严格保密您的身份信息，仅用于核实身份</span>
                </div>
                <div class="column-item">
                    <div class="option-item">
                        <el-form-item class="item" prop="name">
                            <div class="ipnt-title">姓名</div>
                            <el-input class="idcard" v-model="form.name" placeholder="请输入姓名"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="option-item">
                        <el-form-item class="item" prop="idcard">
                            <div class="ipnt-title">身份证号码</div>
                            <el-input class="idcard" v-model="form.idcard" placeholder="请输入身份证号"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="option-item">
                        <div :class="{ subBtn: true, isOver: isOver }" @click="handleSubmit">确定</div>
                        <div class="readme">
                            <input type="checkbox" v-model="isAgreed">
                            <span class="text">已阅读并同意<span class="tip">《职场35+实名认证服务协议》</span></span>
                        </div>
                    </div>
                </div>
            </el-form>
            <div class="moreBox">
                <span>实名认证后更快被联系，您将获得以下权益</span>
                <div class="moreList">
                    <div class="moreItem">
                        <img src="@/assets/images/极速审核  icon@2x.png" alt="">
                        <span>极速审核</span>
                    </div>
                    <div class="moreItem">
                        <img src="@/assets/images/专属客服 icon@2x.png" alt="">
                        <span>专属客服</span>
                    </div>
                    <div class="moreItem">
                        <img src="@/assets/images/快速发布 icon@2x.png" alt="">
                        <span>快速发布</span>
                    </div>
                    <div class="moreItem">
                        <img src="@/assets/images/高亮标识 icon@2x.png" alt="">
                        <span>高亮标识</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { RealnameAPI } from '@/apis/user';

const form = defineModel()
const step = defineModel('step')
const formRef = ref()
const isAgreed = ref(false) // 协议同意状态

// 计算是否完成所有条件
const isOver = computed(() => {
    if (!form.value) return false
    const { name, idcard } = form.value
    // 检查表单字段是否填写
    if (!name || !idcard) return false
    // 检查姓名格式
    const chineseNamePattern = /^[\u4e00-\u9fa5]{2,20}$/
    const englishNamePattern = /^[a-zA-Z\s.]{2,50}$/
    const specialCharPattern = /[`~!@#$%^&*()_+<>?:"{},.\/;'[\]]/im

    if (!chineseNamePattern.test(name) && !englishNamePattern.test(name)) return false
    if (specialCharPattern.test(name)) return false
    if (name.length < 2 || name.length > 20) return false

    // 检查身份证格式
    const idcardPattern = /^\d{17}[\dXx]$/
    if (!idcardPattern.test(idcard)) return false
    if (!validateIDCard(idcard)) return false

    // 检查出生日期
    const birthDate = extractBirthdayFromID(idcard)
    if (!birthDate || !isValidBirthDate(birthDate)) return false

    // 检查是否同意协议
    if (!isAgreed.value) return false

    return true
})

const rules = reactive({
    name: [
        { required: true, message: '请输入姓名', trigger: 'blur' },
        {
            min: 2,
            max: 20,
            message: '姓名长度在2到20个字符之间',
            trigger: 'blur'
        },
        {
            validator: (rule, value, callback) => {
                if (!value) {
                    callback()
                    return
                }
                // 中文姓名校验（2-4个汉字）
                const chineseNamePattern = /^[\u4e00-\u9fa5]{2,20}$/
                // 英文姓名校验（允许空格和点，如John D. Smith）
                const englishNamePattern = /^[a-zA-Z\s.]{2,50}$/

                if (chineseNamePattern.test(value) || englishNamePattern.test(value)) {
                    callback()
                } else {
                    callback(new Error('请输入有效的中文或英文姓名'))
                }
            },
            trigger: 'blur'
        },
        {
            validator: (rule, value, callback) => {
                if (!value) {
                    callback()
                    return
                }
                // 检查是否包含特殊字符（除了空格和英文点）
                const specialCharPattern = /[`~!@#$%^&*()_+<>?:"{},.\/;'[\]]/im
                if (specialCharPattern.test(value)) {
                    callback(new Error('姓名不能包含特殊字符'))
                } else {
                    callback()
                }
            },
            trigger: 'blur'
        }
    ],
    idcard: [
        { required: true, message: '请输入身份证号', trigger: 'blur' },
        {
            pattern: /^\d{17}[\dXx]$/,
            message: '身份证号格式不正确',
            trigger: 'blur'
        },
        {
            validator: (rule, value, callback) => {
                if (!value) {
                    callback()
                    return
                }
                if (validateIDCard(value)) {
                    callback()
                } else {
                    callback(new Error('身份证号校验失败'))
                }
            },
            trigger: 'blur'
        },
        {
            validator: (rule, value, callback) => {
                if (!value) {
                    callback()
                    return
                }
                // 检查出生日期是否合理
                const birthDate = extractBirthdayFromID(value)
                if (birthDate && isValidBirthDate(birthDate)) {
                    callback()
                } else {
                    callback(new Error('出生日期信息异常'))
                }
            },
            trigger: 'blur'
        }
    ]
})

// 处理提交
const handleSubmit = async () => {
    console.log("pooooo")
    if (!isOver.value) {
        // 如果未完成，显示提示信息
        if (!isAgreed.value) {
            ElMessage.warning('请阅读并同意服务协议')
            return
        }
        try {
            await validateForm()
           
            // await RealnameAPI(form).then((res)=>{
            //     console.log("RealnameAPI:", res)
            // }).catch((err)=>{
            //     console.log(err)
            // })
        } catch (error) {
            ElMessage.warning(error.message)
        }
        return
    }
    await next()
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

// 身份证校验函数
function validateIDCard(idCard) {
    if (!idCard || idCard.length !== 18) return false

    // 权重系数
    const weightFactors = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
    // 校验码对应值
    const checkCodes = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2']

    let sum = 0
    for (let i = 0; i < 17; i++) {
        sum += parseInt(idCard[i]) * weightFactors[i]
    }

    const mod = sum % 11
    const checkCode = checkCodes[mod]

    return checkCode === idCard[17].toUpperCase()
}

// 从身份证提取生日
function extractBirthdayFromID(idCard) {
    if (!idCard || idCard.length < 14) return null

    const year = idCard.substring(6, 10)
    const month = idCard.substring(10, 12)
    const day = idCard.substring(12, 14)

    return `${year}-${month}-${day}`
}

// 验证出生日期是否合理
function isValidBirthDate(dateString) {
    try {
        const birthDate = new Date(dateString)
        const now = new Date()
        const minDate = new Date('1900-01-01')

        // 检查日期是否有效
        if (isNaN(birthDate.getTime())) return false

        // 检查是否在合理范围内（1900年至今）
        if (birthDate < minDate || birthDate > now) return false

        // 检查月份和日期是否合理
        const month = parseInt(dateString.split('-')[1])
        const day = parseInt(dateString.split('-')[2])

        if (month < 1 || month > 12) return false
        if (day < 1 || day > 31) return false

        return true
    } catch {
        return false
    }
}

const emit = defineEmits(['submit'])
const next = async () => {
    RealnameAPI(form).then((res)=>{
                console.log("RealnameAPI:", res)
                if(res.code==200){
                    alert(res.data.message)
                }
            }).catch((err)=>{
                console.log(err)
            })
    emit('submit')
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
        width: 60%;

        .step-box {
            display: flex;
            user-select: none;
            flex-direction: row;
            align-items: center;
            gap: 8px;

            h3 {
                font-size: 24px;
            }

            div.change {
                display: flex;
                align-items: center;
                gap: 5px;
                padding: 8px 24px;
                border-radius: 39px;
                background-image: var(--background-lightGolden2);

                img {
                    width: 16px;
                    height: 16px;
                }

                span {
                    font-size: 16px;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }

        .column-box {
            display: flex;
            flex-direction: column;
            margin-top: 76px;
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

                .title {
                    font-size: 18px;
                    color: #666666;
                }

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

                    .readme {
                        display: flex;
                        justify-content: start;
                        align-items: center;
                        gap: 8px;

                        input[type="checkbox"] {
                            appearance: none;
                            /* 隐藏默认样式 */
                            -webkit-appearance: none;
                            background-position: center center;
                            width: 16px;
                            height: 16px;
                            border: 2px solid #ccc;
                            /* border-radius: 4px; */
                            cursor: pointer;
                            transition: all 0.2s;
                        }

                        input[type="checkbox"]:checked {
                            border-color: transparent;
                            background-image: url(@/assets/images/单选-选择@2x.png);
                            background-position: center center;
                            background-size: 150% 150%;
                            background-repeat: no-repeat;
                        }

                        input[type="checkbox"]:checked::after {
                            content: "✓";
                            color: white;
                            position: absolute;
                            left: 4px;
                            top: 0;
                            font-size: 14px;
                        }

                        .text {
                            font-size: 14px;
                            color: #666666;

                            span.tip {
                                color: #000;
                                cursor: pointer;

                                &:hover {
                                    text-decoration: underline;
                                }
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

        .moreBox {
            display: flex;
            flex-direction: column;
            margin-top: 110px;
            gap: 16px;

            span {
                font-size: 14px;
                color: #666666;
            }

            .moreList {
                display: flex;
                justify-content: space-between;

                .moreItem {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;

                    img {
                        width: 32px;
                        height: 32px;
                    }

                    span {
                        color: #000;
                    }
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
