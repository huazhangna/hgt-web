<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>基础信息 1/6</h3>
                <div class="line-box">
                    <span style="width: calc(16.6% * 1)"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 姓名</div>
                    <div class="option-item" v-if="form">
                        <el-form-item class="item" prop="name">
                            <el-input class="dark" v-model="form.name" placeholder="请输入姓名"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 性别</div>
                    <div class="option-item" v-if="form">
                        <div class="item">
                            <div class="btn" :class="{ select: form.sex === 'MALE' }" @click="form.sex = 'MALE'">男
                            </div>
                        </div>
                        <div class="item">
                            <div class="btn" :class="{ select: form.sex === 'FEMALE' }" @click="form.sex = 'FEMALE'">女</div>
                        </div>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">出生年月</div>
                    <div class="option-item" v-if="form">
                        <el-form-item class="item" prop="birthDate">
                            <el-date-picker v-model="form.birthDate" @change="birth" class="dark" style="width: 100%;height: 52px;"
                                type="month" placeholder="请选择出生年月日" value-format="YYYY-MM" />
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item" v-if="form">
                    <div class="title"><span class="label-required">*</span> 求职状态</div>
                    <div class="option-item">
                        <div class="item">
                            <div class="btn" :class="{ select: form.jobStatusOptions === 'immediately' }"
                                @click="form.jobStatusOptions = 'immediately'">离职-随时到岗</div>
                        </div>
                        <div class="item">
                            <div class="btn" :class="{ select: form.jobStatusOptions === 'one_month' }"
                                @click="form.jobStatusOptions = 'one_month'">在职-月内到岗</div>
                        </div>
                    </div>
                    <div class="option-item">
                        <div class="item">
                            <div class="btn" :class="{ select: form.jobStatusOptions === 'open_to_opportunities' }"
                                @click="form.jobStatusOptions = 'open_to_opportunities'">在职-考虑机会</div>
                        </div>
                        <div class="item">
                            <div class="btn" :class="{ select: form.jobStatusOptions === 'not_looking' }"
                                @click="form.jobStatusOptions = 'not_looking'">在职-暂不考虑</div>
                        </div>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span>工作年限</div>
                    <div class="option-item" v-if="form">
                        <el-form-item class="item" prop="workYears">
                            <el-select class="dark" v-model="form.workYears" placeholder="请选择工作年限">
                                <el-option 
                                v-for="(label, value) in workYearsOptions" 
                                :key="value" 
                                :value="value" 
                                :label="label">
                            </el-option>
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 常用邮箱</div>
                    <div class="option-item" v-if="form">
                        <el-form-item class="item" prop="email">
                            <el-input class="dark" v-model="form.email" type="email" placeholder="请输入邮箱地址"></el-input>
                        </el-form-item>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <!-- <div class="btn" @click="step = 0">上一步</div> -->
                <div class="btn next" @click="next">下一步</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const form = defineModel()
const step = defineModel('step')
const formRef = ref()

// 工作年限选项
const workYearsOptions = reactive({
    'LT_1_YEAR': '不足一年',
    'ONE_TO_THREE': '1-3年',
    //'TWO_TO_THREE': '2-3年',
    'THREE_TO_FIVE': '3-5年',
    'FIVE_TO_EIGHT': '5-8年',
    'EIGHT_TO_TEN': '8-10年',
    'GT_TEN': '10年以上'
})

// 表单校验
const rules = reactive({
    name: [
        { required: true, message: '请输入姓名', trigger: 'blur' },
        {
            pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
    birthDate: [
        {
            validator: (rule, value, callback) => {
                if (!value) {
                    callback()
                    return
                }

                const selectedDate = new Date(value)
                const currentDate = new Date()

                if (selectedDate > currentDate) {
                    callback(new Error('出生日期不能是未来日期'))
                    return
                }

                const minAgeDate = new Date()
                minAgeDate.setFullYear(currentDate.getFullYear() - 100)

                const maxAgeDate = new Date()
                maxAgeDate.setFullYear(currentDate.getFullYear() - 12)

                if (selectedDate < minAgeDate || selectedDate > maxAgeDate) {
                    callback(new Error('请输入合理的出生日期（年龄应在12-100岁之间）'))
                    return
                }
                callback()
            },
            trigger: 'blur'
        }
    ],
    workYears:[
        { required: true, message: '请选择工作年限', trigger: 'blur' }
    ],
    email: [
        { required: true, message: '请输入邮箱地址', trigger: 'blur' },
        {
            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            message: '请输入有效的邮箱地址',
            trigger: 'blur'
        }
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
const birth = (e)=>{
    const formattedDate = e.replace(/=/g, '-');
    form.birthDate = formattedDate
    form.value.birthDate = formattedDate
    console.log("生日", form)
}
const next = async () => {
     await validateForm()
    step.value = 3
}
</script>

<style lang="scss" scoped>
.infomation-box {
    display: flex;
    height: 100%;
    padding-top: 12%;
    flex-direction: column;
    align-items: center;

    .label-required {
        color: #f56c6c;
      }
      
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
            min-height: 580px;
            gap: 10px;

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
                        height: 52px;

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
            margin-top: 24px;
            gap: 24px;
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
