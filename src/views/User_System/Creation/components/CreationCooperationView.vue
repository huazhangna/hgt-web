<template>
    <el-form class="drawer-content" :model="form" :rules="rules" ref="formRef">
        <div class="top">
            <div class="num">1</div>
            <h3>项目合作标题</h3>
        </div>
        <div class="project-box">
            <div class="ctxBox one">
                <el-form-item prop="title">
                    <div class="menuText">
                        项目名称
                    </div>
                    <el-input placeholder="请选择职位名称" v-model="form.title"></el-input>
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="typeArr">
                    <div class="menuText">
                        项目类型
                    </div>
                    <el-cascader style="width: 100%;" v-model="form.typeArr" :options="treeDatas" :props="{
                        value: 'name',    // 根据实际字段名调整
                        label: 'name',  // 根据实际字段名调整
                        children: 'children'  // 根据实际字段名调整
                    }" />
                    <!-- <el-select placeholder="请选择项目类型" v-model="form.project_type"></el-select> -->
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="capacityArr">
                    <div class="menuText">
                        能力标签
                    </div>
                    <el-select multiple="" placeholder="请选择能力标签" v-model="form.capacityArr"></el-select>
                </el-form-item>
            </div>
        </div>
        <div class="top">
            <div class="num">2</div>
            <h3>预算与要求</h3>
        </div>
        <div class="project-box">
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        合作方式
                    </div>
                    <div class="btn-box" v-if="form.budgetDO != undefined">
                        <div  :class="{ btn: true, select: form.budgetDO.cooperate == '小时制工作' }" @click="chage('小时制工作')">
                            <img src="@/assets/images/小时制-选中 icon@2x.png" style="width: 15px;">
                            <span>小时制工作</span>
                        </div>
                        <div :class="{ btn: true, select: form.budgetDO.cooperate == '项目制工作' }" @click="chage('项目制工作')">
                            <img src="@/assets/images/项目制 icon@2x.png" style="width: 15px;">
                            <span>项目制工作</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="budgetDO.budgetRange" v-if="form.budgetDO != undefined">
                    <div class="menuText">
                        预算金额范围
                    </div>
                    <el-select placeholder="请选择预算金额范围" v-model="form.budgetDO.budgetRange">
                        <el-option v-for="(item, index) in cities" :key="index" :label="item.label"
                            :value="item.value" />

                        <template #footer>
                            <el-button v-if="!isAdding" text bg size="small" @click="onAddOption">
                                自定义
                            </el-button>
                            <template v-else>
                                <el-input v-model="optionName" class="option-input" placeholder="input option name"
                                    size="small" />
                                <el-button type="primary" size="small" @click="onConfirm">
                                    确定
                                </el-button>
                                <el-button size="small" @click="clear">取消</el-button>
                            </template>
                        </template>
                    </el-select>
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="budgetDO.settlement" v-if="form.budgetDO != undefined">
                    <div class="menuText">
                        结算方式
                    </div>
                    <el-select v-if="form.budgetDO.cooperate == '小时制工作'" v-model="form.budgetDO.settlement" placeholder="请选择项目结算方式">
                        <el-option label="按小时结算" value="按小时结算" />
                        <el-option label="按日结算" value="按日结算" />
                        <el-option label="结算方式可协商" value="结算方式可协商" />
                    </el-select>
                    <el-select v-if="form.budgetDO.cooperate == '项目制工作'" v-model="form.budgetDO.settlement" placeholder="请选择项目结算方式">
                        <el-option label="按任务结算" value="按任务结算" />

                        <el-option label="结算方式可协商" value="结算方式可协商" />
                    </el-select>
                    <!-- <el-select placeholder="请选择结算方式" v-model="form.pay_type"></el-select> -->
                </el-form-item>
            </div>
            <div v-if="form.budgetDO != undefined" class="ctxBox one" v-show="form.budgetDO.cooperate == '小时制工作'">
                <el-form-item prop="budgetDO.workHours">
                    <div class="menuText">
                        工作时长
                    </div>
                    <el-select v-model="form.budgetDO.workHours" placeholder="请选择或填写每日工作时长">
                        <el-option v-for="(item, index) in workHours" :key="index" :label="item.label"
                            :value="item.value" />

                        <template #footer>
                            <el-button v-if="!isAdding1" text bg size="small" @click="onAddOption1">
                                自定义（小时或天）
                            </el-button>
                            <template v-else>
                                <el-input v-model="optionName1" class="option-input" placeholder="input option name"
                                    size="small" />
                                <el-button type="primary" size="small" @click="onConfirm1">
                                    确定
                                </el-button>
                                <el-button size="small" @click="clear1">取消</el-button>
                            </template>
                        </template>

                    </el-select>
                    <!-- <el-select placeholder="请选择工作时长" v-model="form.time"></el-select> -->
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="budgetDO.workExperience" v-if="form.budgetDO != undefined">
                    <div class="menuText">
                        工作经验
                    </div>
                    <el-select placeholder="请选择工作经验" v-model="form.budgetDO.workExperience">
                        <el-option label="0~3年经验" value="0~3年经验" />
                        <el-option label="3~5年经验" value="3~5年经验" />
                        <el-option label="5~10年经验" value="5~10年经验" />
                        <el-option label="10年以上经验" value="10年以上经验" />
                    </el-select>
                </el-form-item>
            </div>
        </div>
        <div class="top">
            <div class="num">3</div>
            <h3>项目内容</h3>
        </div>
        <div class="project-box">
            <div class="ctxBox one">
                <el-form-item prop="placeArr">
                    <div class="menuText">
                        工作地点
                    </div>
                    <el-cascader style="width: 100%;" v-model="form.placeArr" :options="cityList" @change="handleChange"
                        :props="props" />
                    <!-- <el-select placeholder="请选择工作地点" v-model="form.address"></el-select> -->
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="detail1">
                    <div class="menuText">
                        详细地址
                    </div>
                    <TextareaBox v-model="form.detail1" placeholder="可填写详细地址" :max-len="300"></TextareaBox>
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="description">
                    <div class="menuText">
                        项目描述
                    </div>
                    <TextareaBox v-model="form.description" placeholder="可填写项目内容和任职要求" :max-len="300"></TextareaBox>
                </el-form-item>
            </div>
        </div>
        <div class="top">
            <div class="num">4</div>
            <h3>上传更多</h3>
        </div>
        <div class="subBtn">

            <span>发布信息即表示遵守《和光通35职位信息发布规则》，如果违反规则则可能导致您的账号异常</span>
            <div class="btn del">删除</div>
            <div class="btn submit useBtn" @click="subb">确认</div>
        </div>
    </el-form>
</template>

<script setup>

import TextareaBox from '@/components/TextareaBox.vue';
import { computed, ref, watch, reactive, onMounted, inject } from 'vue';
import { GetTypiesList } from '@/apis/typies'
import { getProjectsById, updProjectsById } from '@/apis/cooperation'

import cityList from '@/assets/address.json'
const isAdding = ref(false)
const isAdding1 = ref(false)
const optionName = ref('')
const optionName1 = ref('')
const form  = defineModel()
console.log("fffoo", form)
if(form.value.type){
    form.value["typeArr"] = form.value.type.split(",")
}
if(form.value.place){
    form.value["placeArr"] = form.value.place.split(",")
}
console.log("forrm", form)
const rees = ref({})
const propss = defineProps({
  openEdit1: { // 原有的 openEdit1 对象（若父组件传递该参数）
    type: Object,
    default: () => ({}) // 对象类型默认值建议用函数，避免引用共享
  },
  id: { // 接收父组件传递的 id（数字类型）
    type: [Number, String], // 兼容数字/字符串 ID（实际按后端类型调整）
    default: 0 // 默认值（避免 undefined）
  },
  currentId: { // 接收父组件传递的 currentId
    type: [Number, String],
    default: 0
  }
})
// watch(
//   // 监听 id 或 currentId（根据父组件实际传递的参数选择）
//   () => propss.id, // 若父组件传的是 currentId，则改为 () => propss.currentId
//   async (newId, oldId) => {
//     console.log('接收的项目ID变化：', '新ID:', newId, '旧ID:', oldId);
//     // 新ID有效时，加载项目数据
//     if(newId > 0){
//         const res = await getProjectsById(newId)
//         form.value = res.data
//         form.value["typeArr"] =  form.value.type.split(",")
//         form.value["capacityArr"] =  form.value.capacityTags.split(",")
//         form.value["placeArr"] =  form.value.place.split(",")
//         console.log("newId > 0", form)
//     }
//   },
//   { immediate: true } // 初始化时立即执行（第一次打开编辑也加载数据）
// );
// console.log("currentId", propss.currentId)
console.log("open-edit", propss.openEdit1)
// const form = defineModel({
//     default: {
//         project_title: '',
//         project_type: '',
//         ability_tag: ['全栈开发', '后端技术', 'JAVA'],
//         cooperation_mode: '小时制工作',
//         budget: '',
//         pay_type: '',
//         time: '',
//         exp: '',
//         address: '',
//         detail: ''
//     }
// })
const emit = defineEmits(['sumit'])
const step = defineModel('step')
const formRef = ref(null)
const treeDatas = ref([])

const getProjectsInfo = async()  =>{

} 
const handleChange = () =>{

}

const rules = reactive({
    "budgetDO.budgetRange": [
        { required: true, message: '请选择预算范围', trigger: 'blur' }
    ],
    "budgetDO.settlement": [
        { required: true, message: '请选择结算方式', trigger: 'blur' }
    ],
    "budgetDO.workHours": [{
        validator: (rule, value, callback) => {
            if (form.value.budgetDO.cooperate== '小时制工作' && value?.trim() == '') {
                callback(new Error('请输入工作时长'))
                return
            }
            callback()
        }, trigger: 'blur'
    }],
    "budgetDO.workExperience": [
        { required: true, message: '请选择工作经验', trigger: 'blur' }
    ],
    title: [
        { required: true, message: '项目名称不能为空', trigger: 'blur' },
        { min: 3, message: '项目名称至少需要3个字符', trigger: 'blur' },
        { max: 100, message: '项目名称不能超过40个字符', trigger: 'blur' }
    ],
    typeArr: [
        { required: true, message: '请选择项目类型', trigger: 'change' }
    ],
    capacityArr: [
        { required: true, message: '请选择能力标签', trigger: 'change' }
    ],
    detail1: [
        { required: true, message: '详细地址不能为空', trigger: 'blur' }
    ],
    placeArr: [
        { required: true, message: '请选择工作地点', trigger: 'change' }
    ],
    description: [
        { required: true, message: '项目名称不能为空', trigger: 'blur' },
        { min: 3, message: '项目名称至少需要3个字符', trigger: 'blur' },
        { max: 300, message: '项目名称不能超过300个字符', trigger: 'blur' }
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
onMounted(() => {
    getTypiesLists()
    getProjectsInfo()
})
const getTypiesLists = async () => {
    try {
        const res = await GetTypiesList(); // 调用接口获取数据
        console.log('接口返回数据：', res); // 打印接口返回结果
        let arr = [];
        for (let i = 0; i < res.length; i++) {
            if (res[i].ssid == 1) {
                arr.push(res[i])
            }
        }
        treeDatas.value = arr; // 赋值给treeDatas
    } catch (error) {
        console.error('获取数据失败：', error);
    }
}
const cities = ref([
    {
        value: "1k以下",
        label: "1k以下"
    },
    {
        value: "1-3k",
        label: "1-3k"
    },
    {
        value: "3-5k",
        label: "3-5k"
    },
    {
        value: "5-10k",
        label: "5-10k"
    },
    {
        value: "10-20k",
        label: "10-20k"
    }
])
const onAddOption = () => {
    isAdding.value = true
}

const onConfirm = () => {
    if (optionName.value) {
        cities.value.push({
            label: optionName.value,
            value: optionName.value,
        })
        clear()
    }
}

const workHours = ref([
    {
        value: "1-3小时",
        label: "1-3小时"
    },
    {
        value: "3-6小时",
        label: "3-6小时"
    },
    {
        value: "6-8小时",
        label: "6-8小时"
    }
])

const onAddOption1 = () => {
    isAdding1.value = true
}

const onConfirm1 = () => {
    if (optionName1.value) {
        workHours.value.push({
            label: optionName1.value,
            value: optionName1.value,
        })
        clear()
    }
}

const clear = () => {
    optionName.value = ''
    isAdding.value = false
}
const clear1 = () => {
    optionName1.value = ''
    isAdding1.value = false
}
const chage = (mode) => {
    form.value.cooperation_mode = mode;  // 更新选中的合作方式

    // 根据切换的类型，自动设定其他数值
    if (mode === '小时制工作') {
        console.log("23", form)
        form.value.pay_type = '按小时结算'; // 结算方式
    } else if (mode === '项目制工作') {
        console.log("2333")
        form.value.pay_type = '按项目结算'; // 结算方式
    }
};

const props = {
    value: 'name',    // 根据实际字段名调整
    label: 'name',  // 根据实际字段名调整
    children: 'children'  // 根据实际字段名调整 
}
const subb = async() => {
  rees.value = await updProjectsById(form)
  ElMessage({
                message: rees.value.message,
                type: 'success',
            })  
        console.log("修改项目合作", rees, rees.value.message)

  //  emit("smit", form)
}
</script>

<style lang="scss" scoped>
.menuText {
    font-size: 18px;
    color: #666666;
    margin: 8px 0;
}

.drawer-content {
    padding: 0 32px;
    padding-bottom: 48px;

    .top {
        margin: 24px 0;
        display: flex;
        justify-content: start;
        align-items: end;
        gap: 8px;

        .num {
            padding: 2px 6px;
            background-image: var(--background-golden);
            border-radius: 6px;
            color: #fff;
        }

        h3 {
            font-size: 20px;
        }

        span {
            font-size: 16px;
            color: #666666;
        }
    }

    .project-box {
        display: flex;
        flex-direction: column;
        gap: 24px;

        .ctxBox {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            align-items: center;
            gap: 32px;


            &.one {
                grid-template-columns: repeat(1, 1fr);
            }

            &.than {
                gap: 8px;
                grid-template-columns: 1fr 8px 1fr;
            }

            .btn-box {
                display: flex;
                justify-content: space-between;
                height: 52px;
                gap: 24px;

                .btn {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100%;
                    gap: 4px;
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

    .textBox {
        position: relative;
        background: #f2f2f2;
        border-radius: 8px;
        height: 208px;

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

    .subBtn {
        margin-top: 28px;
        display: flex;
        justify-content: end;
        align-items: end;
        gap: 16px;

        span {
            font-size: 14px;
            color: #666666;
        }

        .btn {
            padding: 12px 40px;
            border-radius: 4px;

            &.del {
                border: 1px solid #000000;
            }

            &.submit {
                background-image: var(--background-golden);
                color: #fff;
            }
        }
    }
}
</style>