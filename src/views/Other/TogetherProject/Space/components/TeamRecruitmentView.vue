<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>团队与招募 {{ step }}/4</h3>
                <div class="line-box">
                    <span :style="{ width: (step / 4 * 100) + '%' }"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title">创始人介绍(选填)</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="introduction">
                            <TextareaBox style="height: 104px;background-color: #f2f2f2;" v-model="form.introduction"
                                :max-len="500" placeholder="请简要介绍核心创始人的教育背景、工作履历、与项目相关的经验和优势。"></TextareaBox>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">现有团队(选填)</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="team">
                            <TextareaBox style="height: 104px;background-color: #f2f2f2;" v-model="form.team"
                                :max-len="500" placeholder="简单介绍目前团队的配置和规模"></TextareaBox>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">寻找角色</div>
                    <div class="option-item" style="flex-direction: column;">
                        <el-form-item class="item" prop="want_role">
                            <el-input-tag
                            v-model="form.want_role"
                            multiple
                            placeholder="请填写角色标签"
                            popper-class="select-item"
                          />
                            <!-- <el-select multiple v-model="form.want_role"></el-select> -->
                        </el-form-item>
                        <el-form-item class="item" prop="want_role_detail" ref="roleDetailRef">
                            <TextareaBox style="height: 104px;background-color: #f2f2f2;" :error="isDetailError"
                                @blur="validateForm" v-model="form.want_role_detail" :max-len="500"
                                placeholder="简单描述您希望找到的伙伴具备什么样的能力或资源">
                            </TextareaBox>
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
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, reactive, watch, computed } from 'vue'

const form = defineModel()
const step = defineModel('step')
const formRef = ref()
const roleDetailRef = ref()
const isDetailError = computed(() => {
    if (!roleDetailRef.value) return false
    return roleDetailRef.value.validateState === 'error'
})

// 表单校验
const rules = reactive({
    want_role_detail: [
        { required: true, message: '角色描述不能为空', trigger: 'blur' }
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
</script>


<style lang="scss" scoped>
.infomation-box {
    display: flex;
    height: 100%;
    padding-top: 12%;
    flex-direction: column;
    align-items: center;

    .el-input-tag{
        height: 50px;
        font-size: 20px;
        border-radius: 10px;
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
            // gap: 5px;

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
                    gap: 5px;

                    .item {
                        flex: 1;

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
