<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>个人优势 5/6</h3>
                <div class="line-box">
                    <span style="width: calc(16.6% * 5)"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <!-- <div class="title">在校经历（选填）</div> -->
                    <div class="option-item">
                        <div class="item">
                  
                                <el-form-item prop="personalAdvantage">
                                    <div class="textBox" v-if="form">
                                        <div class="tip">
                                            <div class="len" >
                                                <span>{{ form.personalAdvantage.length }}</span><span class="max">{{ maxLen }}</span>
                                            </div>
                                            <!-- <div class="useAi uselink">Ai帮填</div> -->
                                        </div>
                                        <div class="textarea-wrapper">
                                        <textarea 
                                            v-model="form.personalAdvantage"
                                             class="textCtx"></textarea>
                                            <div class="placeholder-text" v-if="!form.personalAdvantage">
                                                示例： 10 年互联网运营专家，擅长从 0 到 1 搭建用户体系。<br>
                                                【管理经验】：曾带领 15 人团队，建立标准化运营SOP，提升团队效率 40%。<br>
                                                【项目业绩】：在 XX 项目中，通过裂变营销在 3 个月内实现用户增长 200%，创收 500 万。<br>
                                                【核心能力】：精通私域流量运营、数据分析及团队建设，拥有丰富的 K12 教育行业资源。<br>
                                                请参考以上格式，输入您的专属优势
                                            </div>
                                        </div>
                                    </div>                                      
                                </el-form-item>
                              
                            

                        </div>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <div class="btn" @click="step = 5">上一步</div>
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
const minLength = 10  // 最少字符数

// 限制工作内容最大输入长度
const maxLen = ref(5000)
watch(() => form.value?.personalAdvantage, (newVal) => {
    if (newVal && newVal.length > maxLen.value) {
        form.value.personalAdvantage = newVal.slice(0, maxLen.value)
    }
})

// 表单校验
const rules = reactive({
    personalAdvantage: [
        { 
            required: true, 
            message: '个人优势不能为空', 
            trigger: 'blur' 
        },
        {
            min: minLength,
            message: `个人优势至少需要${minLength}个字符`,
            trigger: 'blur'
        },

        {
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

const next = async () => {
    await validateForm()
    step.value = 7
}
</script>

<style lang="scss" scoped>
.infomation-box {
    display: flex;
    height: 100%;
    padding-top: 12%;
    flex-direction: column;
    align-items: center;
:deep(.el-form-item__content){
    display: block;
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
            gap: 24px;

            .column-item {
                display: flex;
                flex-direction: column;
                min-height: 580px;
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
                            height: 540px;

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
                            .textarea-wrapper {
                                position: relative;
                                width: 100%;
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

                                width: 100%;              
                                resize: vertical;
                                white-space: pre-wrap;
                                word-wrap: break-word;
                                background: transparent;
                                position: relative;
                                z-index: 2;

                                &::-webkit-scrollbar {
                                    display: none !important;
                                }

                                &::placeholder {
                                    font-size: 18px;
                                    color: #a8abb2;
                                }
                            }
                        }
                        .placeholder-text {
                            position: absolute;
                            top: 24px;
                            left: 24px;
                            right: 24px;
                            color: #c0c4cc;
                            font-size: 20px;
                            line-height: 1.6;
                            pointer-events: none; /* 允许点击穿透到 textarea */
                            z-index: 1;
                            white-space: pre-line; /* 关键：允许换行 */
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
