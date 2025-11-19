<template>
    <div class="edit-box">
        <div class="edit-content">
            <div class="progress-box">
                <div class="progress-title" v-if="step == 5">
                    人才发展 {{ step }}/7
                </div>
                <div class="progress-title" v-else>
                    人才发展 / 编辑
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: step / 7 * 100 + '%' }"></div>
                </div>
            </div>
            <div class="why-tip">
                <div class="sub">填写发展阶段有什么用?</div>
                <div class="text">发展阶段是公司基本信息之一，完善后将在职位卡片、公司卡片等位置露出，方便人才快速了解公司当前阶段</div>
            </div>
            <el-form ref="formRef" :model="form" :rules="rules" class="edit-list">
                <div class="edit-item">
                    <div class="edit-tip">晋升制度</div>
                    <el-form-item prop="upSystem">
                        <div class="item flex">
                            <div :class="{ btn: true, select: form.upSystem == item.value }"
                                v-for="(item, index) in promotionSystemList" @click="form.upSystem = item.value" :key="index">
                                <span>{{ item.label }}</span>
                            </div>
                        </div>
                    </el-form-item>
                </div>
                <div class="edit-item">
                    <div class="edit-tip">人才激励</div>
                    <el-form-item prop="incentive">
                        
                        <div class="item" v-if="form.incentive==undefined ? form.incentive=[]:form.incentive">
                            <div :class="{ btn: true, select: form.incentive.includes(item.value) }"
                                v-for="(item, index) in motivateList" @click="changeIncentivesValue(item.value)" :key="index">
                                <span>{{ item.label }}</span>
                            </div>
                        </div>
                    </el-form-item>
                </div>
                <div class="edit-item">
                    <div class="edit-tip">能力培养</div>
                    <el-form-item prop="cultivate">
                        <div class="item" v-if="form.cultivate == undefined ? form.cultivate = [] : form.cultivate">
                            <div :class="{ btn: true, select: form.cultivate.includes(item.value) }"
                                v-for="(item, index) in capacityBuildingList" @click="changeCultivateValue(item.value)" :key="index">
                                <span>{{ item.label }}</span>
                            </div>
                        </div>
                    </el-form-item>
                </div>
                <div class="edit-item">
                    <div class="edit-tip">更多信息</div>
                    <el-form-item prop="developmentStage">
                        <div class="item" style="grid-template-columns: 1fr;">
                            <TextareaBox v-model="form.moreInfo" class="textCtx" :max-len="500" :show-ai="true"></TextareaBox>
                        </div>
                    </el-form-item>
                </div>
            </el-form>
        </div>
        <div class="btn-box" v-if="step == 5">
            <div class="btn" @click="step = 6">跳过</div>
            <div class="btn befor" @click="step = 4">上一步</div>
            <div class="btn next" @click="next">下一步</div>
        </div>
        <div class="btn-box" v-else>
            <div class="btn next" @click="subb">完成</div>
        </div>
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue';
import { ref, reactive } from 'vue';
const step = defineModel('step')
const form = defineModel()
const emit = defineEmits('sumb')

const rules = reactive({
    upSystem: [
        { required: true, message: '请选择晋升制度的具体情况', trigger: 'blur' }
    ]
})
const formRef = ref(null)

// 晋升制度列表
const promotionSystemList = ref([
    { label: '考核晋升', value: '考核晋升' },
    { label: '定期晋升', value: '定期晋升' },
    { label: '完善的晋升机制', value: '完善的晋升机制' }
])

// 人才激励列表
const motivateList = ref([
    { label: '定期普调', value: '定期普调' },
    { label: '绩效提成', value: '绩效提成' },
    { label: '股票期权', value: '股票期权' },
    { label: '晋级涨薪', value: '晋级涨薪' },
    { label: '人才补贴', value: '人才补贴' },
    { label: '项目奖金', value: '项目奖金' },
    { label: '定期绩效调薪', value: '定期绩效调薪' }
])

// 能力培养列表
const capacityBuildingList = ref([
    { label: '老员工带新', value: '老员工带新' },
    { label: '导师一对一', value: '导师一对一' },
    { label: '岗前带薪培训', value: '岗前带薪培训' },
    { label: '内部定期培训', value: '内部定期培训' },
    { label: '专业技能培训', value: '专业技能培训' },
    { label: '内部长期培训', value: '内部长期培训' },
    { label: '大牛带队', value: '大牛带队' },
    { label: '人脉积累', value: '人脉积累' },
    { label: '国内外进修', value: '国内外进修' },
    { label: '校招培养', value: '校招培养' }
])

//修改完成
const subb = () => {
    emit("sumb", form)
}

// 改变选中人才激励数据
const changeIncentivesValue = (item) => {
    if (!form.value.incentive) return
    if (form.value.incentive.includes(item)) {
        form.value.incentive = form.value.incentive.filter((i) => i !== item)
    } else {
        form.value.incentive.push(item)
    }
}

// 改变选中能力培养
const changeCultivateValue = (item) => {
    if (!form.value.cultivate) return
    if (form.value.cultivate.includes(item)) {
        form.value.cultivate = form.value.cultivate.filter((i) => i !== item)
    } else {
        form.value.cultivate.push(item)
    }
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

const next = async () => {
    await validateForm()
    step.value = 6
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

            &::-webkit-scrollbar {
                width: 6px;
            }

            &::-webkit-scrollbar-thumb {
                background: #c1c1c1;
                border-radius: 3px;
            }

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
                    column-gap: 24px;
                    row-gap: 16px;

                    &.one {
                        grid-template-columns: 1fr;
                    }

                    &.flex {
                        display: flex;

                        .btn {
                            padding: 0 32px;
                        }
                    }

                    .textCtx {
                        background-color: #f2f2f2;
                        height: 104px;
                    }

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