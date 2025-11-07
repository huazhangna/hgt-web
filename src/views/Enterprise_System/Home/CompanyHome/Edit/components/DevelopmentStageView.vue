<template>
    <div class="edit-box">
        <div class="edit-content">
            <div class="progress-box">
                <div class="progress-title">
                    公司发展阶段 {{ step }}/9
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: step / 9 * 100 + '%' }"></div>
                </div>
            </div>
            <div class="why-tip">
                <div class="sub">填写发展阶段有什么用?</div>
                <div class="text">发展阶段是公司基本信息之一，完善后将在职位卡片、公司卡片等位置露出，方便人才快速了解公司当前阶段</div>
            </div>
            <el-form ref="formRef" :model="form" :rules="rules" class="edit-list">
                <div class="edit-item">
                    <div class="edit-tip">融资阶段</div>
                    <el-form-item prop="developmentStage" style="flex: 1;">
                        <div class="item">
                            <div :class="{ btn: true, select: form.developmentStage == item.value }"
                                v-for="(item, index) in developmentStageList" @click="form.developmentStage = item.value" :key="index">
                                <span>{{ item.label }}</span>
                            </div>
                        </div>
                    </el-form-item>
                    <div class="edit-tip">公司人数</div>
                    <el-form-item prop="companyScale" style="flex: 1;">
                        <div class="item">
                            <div :class="{ btn: true, select: form.companyScale == item.value }"
                                v-for="(item, index) in companyScaleList" @click="form.companyScale = item.value" :key="index">
                                <span>{{ item.label }}</span>
                            </div>
                        </div>
                    </el-form-item>
                </div>
            </el-form>
        </div>
        <div class="btn-box">
            <div class="btn" @click="step = 4">跳过</div>
            <div class="btn befor" @click="step = 2">上一步</div>
            <div class="btn next" @click="next">下一步</div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
const step = defineModel('step')
const form = defineModel()

const rules = reactive({
    developmentStageList: [
        { required: true, message: '请选择融资阶段的具体情况', trigger: 'blur' }
    ],
    companyScaleList: [
        { required: true, message: '请选择自定义人数', trigger: 'blur' }
    ]
})
const formRef = ref(null)

const developmentStageList = ref([
    { label: '未融资', value: '未融资' },
    { label: '天使轮', value: '天使轮' },
    { label: 'A轮', value: 'A轮' },
    { label: 'C轮', value: 'C轮' },
    { label: 'D轮及以上', value: 'D轮及以上' },
    { label: '已上市', value: '已上市' },
    { label: '不需要融资', value: '不需要融资' }
])

const companyScaleList = ref([
    { label: '10人以下', value: '10人以下' },
    { label: '10-20人', value: '10-20人' },
    { label: '20-99人', value: '20-99人' },
    { label: '99-500人', value: '99-500人' },
    { label: '500-999人', value: '500-999人' },
    { label: '1000-9999人', value: '1000-9999人' },
    { label: '10000人以上', value: '10000人以上' },
    
])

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

const next = async () => {
    await validateForm()
    step.value = 4
}
</script>

<style lang="scss" scoped>
.edit-box {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    padding: 0 78px;
    padding-bottom: 24px;

    .btn-box {
        display: flex;
        justify-content: end;
        flex-shrink: 0;
        height: 41px;
        gap: 24px;

        .btn {
            height: 100%;
            padding: 8px 48px;
            font-size: 18px;
            border: 1px solid #000000;
            border-radius: 8px;

            &.befor {
                border: none;
                background: #f2f2f2;
            }

            &.next {
                color: #fff;
                border: none;
                background-image: var(--background-golden);
            }
        }
    }

    .edit-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        padding-bottom: 24px;
        overflow: auto;

        .progress-box {
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            margin-right: 10px;
            gap: 8px;

            .progress-title {
                font-size: 24px;
                font-weight: 800;
            }

            .progress-bar {
                height: 8px;
                border-radius: 34px;
                background-color: #f5f5f5;

                .progress-fill {
                    height: 100%;
                    width: 0;
                    border-radius: 34px;
                    background-image: var(--background-golden);
                }
            }
        }

        .why-tip {
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            margin-right: 10px;
            gap: 8px;
            margin-top: 16px;
            margin-bottom: 24px;
            background: #f2f2f2;
            border-radius: 8px;
            padding: 24px;

            .sub {
                font-size: 14px;
            }

            .text {
                font-size: 14px;
                color: #666666;
            }
        }

        .edit-list {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 4px;
            overflow: auto;
            padding-right: 10px;

            .edit-item {
                flex-shrink: 0;
                display: flex;
                flex-direction: column;
                gap: 8px;

                .edit-tip {
                    font-size: 18px;
                    color: #666666;
                }

                .item {
                    display: grid;
                    width: 100%;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 24px;

                    .btn {
                        flex-shrink: 0;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        background: #f2f2f2;
                        border-radius: 8px;
                        height: 52px;

                        span {
                            font-size: 18px;
                        }

                        &.select {
                            background-image: var(--background-lightGolden3);

                            span {
                                color: transparent;
                                background-clip: text;
                                -webkit-background-clip: text;
                                background-image: var(--background-golden);
                            }
                        }
                    }
                }
            }
        }
    }

}
</style>