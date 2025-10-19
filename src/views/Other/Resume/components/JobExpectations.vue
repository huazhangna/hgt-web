<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>求职期望 4/6</h3>
                <div class="line-box">
                    <span style="width: calc(16.6% * 4)"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title">你理想的工作城市是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="expectedWorkCity">
                            <el-select class="dark" v-model="form.expectedWorkCity" placeholder="选择城市">
                                <el-option v-for="(item, index) in expectedWorkCityList" :key="index" :value="item.itemLabel">{{item.itemLabel}}</el-option>
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">你的期望职位是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="expectedPosition">
                            <el-cascader style="width: 100%;" placeholder="选择期望职位" v-model="form.expectedPosition" :options="expectedWorkPositonList"
                            @change="handleChange" :props="{
                                value: 'name',    // 根据实际字段名调整
                                label: 'name',  // 根据实际字段名调整
                                children: 'children'  // 根据实际字段名调整
                            }" />
                            <!-- <el-select class="dark" v-model="form.expectedPosition" placeholder="选择期望职位"></el-select> -->
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">你的期望月薪是（选填）</div>
                    <div class="option-item" style="gap: 8px;">
                        <el-form-item class="item" prop="expectedSalaryMin">
                            <el-input class="dark" type="number" v-model="form.expectedSalaryMin"
                                placeholder="选择薪资范围"></el-input>
                        </el-form-item>
                        <span style="margin-top: 10px;">至</span>
                        <el-form-item class="item" prop="expectedSalaryMax">
                            <el-input class="dark" v-model="form.expectedSalaryMax" placeholder="选择薪资范围"></el-input>
                        </el-form-item>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <div class="btn" @click="step = 4">上一步</div>
                <div class="btn next" @click="next">下一步</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue'
import { GetExpectedWorkCity, GetExpectedPosition } from '@/apis/user'
const form = defineModel()
const step = defineModel('step')
const formRef = ref()
const expectedWorkCityList = ref([])
const expectedWorkPositonList = ref([])
// 限制工作内容最大输入长度
const maxLen = ref(5000)
watch(() => form.value.introduction, (newVal) => {
    if (newVal.length > maxLen.value) {
        form.value.introduction = newVal.slice(0, maxLen.value)
    }
})
onMounted(()=>{
    getExpectedWorkCity()
    getExpectedWorkPosition()
    
})
// 表单校验
const rules = reactive({
    expectedSalaryMin: [
        { required: true, message: '请选择最低薪资', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
    expectedSalaryMax: [
        { required: true, message: '请选择最高薪资', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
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

const handleChange = (e) => {
    console.log("ee", e)
}

const next = async () => {
    // await validateForm()
    step.value = 6
}
const getExpectedWorkCity = ()=>{
    GetExpectedWorkCity().then((res)=>{
        expectedWorkCityList.value = res
        console.log("理想城市", res)
    }).catch((err)=>{
        
    }) 
}
const getExpectedWorkPosition = ()=>{
    GetExpectedPosition().then((res)=>{
        expectedWorkPositonList.value = res.data
        console.log("职位", expectedWorkPositonList)
    }).catch((err)=>{
        
    }) 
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
            gap: 24px;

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
            display: flex;
            justify-content: end;
            margin-top: 24px;
            gap: 24px;
            height: 41px;
            

            .btn {
                user-select: none;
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
