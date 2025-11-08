<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>项目概览 {{ step }}/3</h3>
                <div class="line-box">
                    <span :style="{ width: (step / 3 * 100) + '%' }"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title">项目标题</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="project_title" ref="detailItemRef">
                            <TextareaBox style="height: 104px;background-color: #f2f2f2;" v-model="form.project_title"
                                :max-len="100" placeholder="例如：企业官网设计" :error="isDetailError" @blur="validateForm">
                            </TextareaBox>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">项目类型</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="type">
                            <el-cascader
                            style="width: 100%;"
                             v-model="form.type" 
                             :options="treeDatas" 
                            @change="chage"
                             :props="{
                                value: 'name',    // 根据实际字段名调整
                                label: 'name',  // 根据实际字段名调整
                                children: 'children'  // 根据实际字段名调整
                              }" />
                            <!-- <el-select v-model="form.project_type" placeholder="请选择需要的项目类型">
                                <el-option label="全部" value="全部" />
                            </el-select> -->
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">能力标签</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="ability_tag">
                            <el-input-tag
                            v-model="form.ability_tag"
                            multiple
                            placeholder="请填写能力标签"
                            popper-class="select-item"
                          />
                            <!-- <el-select v-model="form.ability_tag" multiple placeholder="请选择需要的能力标签">
                                <el-option label="全部" value="全部" />
                            </el-select> -->
                        </el-form-item>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <div class="btn" @click="drawerConfig.type = 0">上一步</div>
                <div class="btn next" @click="next">下一步</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, reactive, watch, onMounted, computed } from 'vue'
import { GetTypiesList } from '@/apis/typies'

const form = defineModel()
const step = defineModel('step')
const drawerConfig = defineModel('config')
const formRef = ref()
const treeDatas = ref([])
const detailItemRef = ref()

const isDetailError = computed(() => {
    if (!detailItemRef.value) return false
    return detailItemRef.value.validateState === 'error'
})

// 表单校验
const rules = reactive({
    project_title: [
        { required: true, message: '项目名称不能为空', trigger: 'blur' },
        { min: 3, message: '项目名称至少需要3个字符', trigger: 'blur' },
        { max: 100, message: '项目名称不能超过40个字符', trigger: 'blur' }
    ],
    type: [
        { required: true, message: '请选择项目类型', trigger: 'change' }
    ],
    ability_tag: [
        { required: true, message: '请填写能力标签', trigger: 'blur' }
    ]
})
const chage = (e) =>{
    console.log("ed", e)
}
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
        step.value = 2
    } catch (error) {
        console.error('表单验证失败:', error.message)
        ElMessage.error(error.message)
    }
}

onMounted(() => {
    getTypiesLists()
    if (formRef.value) {
        formRef.value.clearValidate()
    }
})

const getTypiesLists=async()=>{
    try {
    const res = await GetTypiesList(); // 调用接口获取数据
    console.log('接口返回数据：', res); // 打印接口返回结果
    let arr = [];
        for(let i = 0; i < res.length; i++){
            if(res[i].ssid==1){
                arr.push(res[i])
            }
        }
    treeDatas.value = arr; // 赋值给treeDatas
  } catch (error) {
    console.error('获取数据失败：', error);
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
        .el-input-tag{
            height: 50px;
            font-size: 20px;
            border-radius: 10px;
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
