<template>
    <div class="edit-box">
        <div class="edit-content">
            <div class="progress-box">

                <div class="progress-title" v-if="step==1">
                    公司介绍 {{ step }}/7
                </div>
                <div class="progress-title" v-else>
                   公司介绍 / 编辑
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: step / 7 * 100 + '%' }"></div>
                </div>
            </div>
            <div class="why-tip">
                <div class="sub">填写公司介绍有什么用?</div>
                <div class="text">公司介绍是公司基本信息之一，详细公司介绍帮助人才全面认识公司、了解公司，降低沟通成本，有效极引人才。</div>
            </div>
            <el-form ref="formRef" :model="form" :rules="rules" class="edit-list">
                <div class="edit-item" v-if="step==1">
                    <div class="edit-tip">公司行业</div>
                    <el-form-item prop="companyIndustry" style="flex: 1;">
                        <div class="item">
                           <el-select v-model="form.companyIndustry" placeholder="请选择公司行业">
                            <el-option v-for="(item, index) in companyIndustryList" :key="index" :label="item.itemLabel" :value="item.itemLabel"></el-option>
                           </el-select>
                        </div>
                    </el-form-item>
                </div>
                <div class="edit-item">
                    <div class="edit-tip">公司介绍</div>
                    <el-form-item prop="description" style="flex: 1;">
                        <div class="item">
                            <TextareaBox v-model="form.companyIntroduction" placeholder="介绍下公司业务模式、公司前景等" class="textCtx" :show-ai="true" :max-len="500" />
                        </div>
                    </el-form-item>
                </div>
            </el-form>
        </div>
        <div class="btn-box" v-if="step==1">
            <!-- <div class="btn" @click="step = 2">跳过</div> -->
            <!-- <div class="btn befor" @click="step = 3">上一步</div> -->
            <div class="btn next" @click="next">下一步</div>
        </div>
        <div class="btn-box" v-else>
            <div class="btn next" @click="subb">完成</div>
        </div>
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue';
import { getCompanyIndustryAPI } from '@/apis/company'
import { ref, reactive, onMounted } from 'vue';
const step = defineModel('step')
const form = defineModel()
const companyIndustryList = ref([])
const emit = defineEmits('sumb')

onMounted(() => {
    getCompanyIndustry()
})

//公司行业
const getCompanyIndustry = async() => {
    const res = await getCompanyIndustryAPI()
    companyIndustryList.value=res
    console.log("公行", res)
}

const rules = reactive({
    companyIndustry: [
         { required: true, message: '请选择公司行业', trigger: 'change' },
 
    ],
    description: [
        // { required: true, message: '请选择融资阶段的具体情况', trigger: 'blur' },
        { min: 5, message: '公司介绍的内容过短,请大于五个字', trigger: 'blur' }
    ]
})
const formRef = ref(null)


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
    step.value = 2
}

const subb = () => {
    emit("sumb", form)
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
                    grid-template-columns: repeat(1, 1fr);
                    gap: 24px;

                    .textCtx {
                        background-color: #f2f2f2;
                        height: 398px;
                    }
                }
            }
        }
    }

}
</style>