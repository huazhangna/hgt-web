<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>教育经历 3/6</h3>
                <div class="line-box">
                    <span style="width: calc(16.6% * 3)"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title">你的学历是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="">
                            <el-select class="dark" v-model="form.educationInfoDTOs[0].educationLevel" placeholder="选择学历及学历类型">
                                <el-option v-for="(item, index) in educationLevel" :key="index" :value="item.value">{{item.value}}</el-option>
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">你毕业于</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="university">
                            <el-input class="dark" v-model="form.educationInfoDTOs[0].university"
                                placeholder="输入学校名称，如：北京大学"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">你的专业</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="major">
                            <el-input class="dark" v-model="form.educationInfoDTOs[0].major" placeholder="输入或选择你的专业"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">学习时间(选填)</div>
                    <div class="option-item" style="gap: 8px;">
                        <el-form-item class="item" prop="enrollmentDate">
                            <el-date-picker v-model="form.educationInfoDTOs[0].enrollmentDate" class="dark" style="width: 100%;height: 52px;"
                                type="date" placeholder="选择入校时间" />
                        </el-form-item>
                        <span style="margin-top: 10px;">至</span>
                        <el-form-item class="item" prop="graduationDate">
                            <el-date-picker v-model="form.educationInfoDTOs[0].graduationDate" class="dark" style="width: 100%;height: 52px;"
                                type="date" placeholder="选择毕业时间" />
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">在校经历（选填）</div>
                    <div class="option-item">
                        <div class="item">
                            <div class="textBox">
                                <div class="tip">
                                    <div class="len">
                                        <span>{{ form.educationInfoDTOs[0].campusExperience.length }}</span><span class="max">{{ maxLen }}</span>
                                    </div>
                                </div>
                                <textarea placeholder="可填写在校区间学习到的主要技能或荣誉" v-model="form.educationInfoDTOs[0].campusExperience"
                                    class="textCtx"></textarea>
                            </div>
                        </div>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <div class="btn" @click="step = 3">上一步</div>
                <div class="btn next" @click="next">下一步</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'

const form = defineModel()
const step = defineModel('step')
const formRef = ref()

// 限制工作内容最大输入长度
const maxLen = ref(5000)
watch(() => form.value.educationInfoDTOs[0].campusExperience, (newVal) => {
    if (newVal.length > maxLen.value) {
        form.value.educationInfoDTOs[0].campusExperience = newVal.slice(0, maxLen.value)
    }
})

// 表单校验
const rules = reactive({
    // educationLevel: [
    //     { required: true, message: '请选择学历', trigger: 'change' },
    //     {
    //         // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
    //         // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
    //         trigger: 'change'
    //     }
    // ],
})
const educationLevel = reactive({
    0:{
        key:1,
        value:"高中及以下"
    },
    1:{
        key:2,
        value:"大专"
    },
    2:{
        key:3,
        value:"本科"
    },
    3:{
        key:4,
        value:"硕士"
    },    
    4:{
        key:5,
        value:"博士"
    },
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
            min-height: 580px;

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
