<template>
    <div class="drawer-content">
        <div class="top">
            <div class="num">1</div>
            <h3>职位基本信息</h3>
            <span>为了帮助您更快找到匹配的人才，请详细填写职位基本信息</span>
        </div>
        <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
        <div class="recruitmentType-box">
            <div class="menuText">
                <span class="label-required">*</span> 招聘类型
            </div>
            <el-form-item prop="type">
                <div class="btnBox">
                    <div :class="{ btn: true, select: form.type == '全职' }" @click="form.type = '全职'">社招全职</div>
                    <div :class="{ btn: true, select: form.type == '兼职' }" @click="form.type = '兼职'">兼职招聘</div>
                </div>
            </el-form-item>
        </div>
        <div class="job-box">
            <div class="ctxBox">
                
                <div>
                    <div class="menuText">
                        <span class="label-required">*</span> 
                        职位名称
                    </div>
               
                        <PositionInput @positionModel="handleOpen" :flag="flag" v-model="form.name"></PositionInput>  
               
                    <!-- <el-select popper-class="select-item" placeholder="请选择职位名称" v-model="form.name" @change="changeAddress">
                        <el-option v-for="(item, index) in jobNameList" :key="index" :label="item.label"
                            :value="item.value" />
                    </el-select> -->
                </div>
                <div>
                    <div class="menuText">
                        <span class="label-required">*</span> 工作地址
                    </div>
                    <el-form-item style="margin-bottom: 0;" prop="cityArr">
                        <el-cascader style="width: 100%;" v-model="form.cityArr" :options="cityList" @change="handleChange"
                        :props="{
                            value: 'name',    // 根据实际字段名调整
                            label: 'name',  // 根据实际字段名调整
                            children: 'children'  // 根据实际字段名调整 
                        }" />                        
                    </el-form-item>

                    <!-- <el-select popper-class="select-item" placeholder="请选择工作地址" v-model="form.city" >
                        <el-option v-for="(item, index) in cityList" :key="index" :label="item.itemLabel
                        " 
                            :value="item.itemLabel" />
                    </el-select> -->
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        楼栋/单元/室/门牌号
                    </div>
                    <div  v-if="form.location != undefined && form.location != null">
                        <div class="tip">
                            <!-- <div class="len">
                                <span>{{ form.location.length }}</span><span class="max">{{ maxLen }}</span>
                            </div> -->
                            <!-- <div class="useAi uselink">Ai帮填</div> -->
                        </div>
                        <el-input style="outline:none" placeholder="请输入楼栋/单元/室/门牌号" v-model="form.location" />
                        <!-- <textarea placeholder="请输入楼栋/单元/室/门牌号"
                            v-model="form.location" class="textCtx"></textarea> -->
                    </div>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        <span class="label-required">*</span> 职位标题
                    </div>
                    <el-form-item prop="title">
                        <el-input popper-class="select-item"  placeholder="请填写职位标题" v-model="form.title" />
                    </el-form-item>
            <!--         <el-select popper-class="select-item" placeholder="请选择职位名称" v-model="form.title">
                        <el-option v-for="(item, index) in jobTitleList" :key="index" :label="item.label"
                            :value="item.value" />
                    </el-select> -->
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        <span class="label-required">*</span> 职位详情
                    </div>

                    <div class="textBox">
                        <div class="tip">
                            <div class="len">
                                <span v-if="form.description != undefined">{{ form.description.length }}</span>
                                <span v-else>0</span>
                                <span class="max">{{ maxLen }}</span>
                            </div>
                            <!-- <div class="useAi uselink">Ai帮填</div> -->
                        </div>
                        <el-form-item style="height:208px"  prop="description">
                            <textarea placeholder="请填写岗位详情，请勿填写电话、QQ、微信等联系方式、性别歧视、地域歧视、海外招工、违反法律法规的相关内容"
                                v-model="form.description" class="textCtx"></textarea>                            
                        </el-form-item>

                    </div>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        <span class="label-required">*</span> 任职要求
                    </div>
                    <div class="textBox">
                        <div class="tip">
                            <div class="len">
                                <span v-if="form.requirement != undefined">{{ form.requirement.length }}</span>
                                <span v-else>0</span>
                                <span class="max">{{ maxLen }}</span>
                            </div>
                            <!-- <div class="useAi uselink">Ai帮填</div> -->
                        </div>
                        <el-form-item style="position:relative; height:200px" prop="requirement">
                            <textarea placeholder="请填写岗位详情，请勿填写电话、QQ、微信等联系方式、性别歧视、地域歧视、海外招工、违反法律法规的相关内容"
                                v-model="form.requirement" class="textCtx"></textarea>
                        </el-form-item>
                    </div>
                </div>
            </div>
        </div>
        <div class="top">
            <div class="num">2</div>
            <h3>职位信息</h3>
            <span>为了帮助您精准推荐更合适的人才，请填写具体要求</span>
        </div>
        <div class="job-box">
            <div class="ctxBox">
                <div>
                    <div class="menuText">
                        <span class="label-required">*</span> 工资
                    </div>
                    <div class="ctxBox than">
                        <el-form-item prop="salaryDown">
                            <el-select popper-class="select-item" class="dark" placeholder="请选择最低工资" v-model="form.salaryDown">
                                <el-option v-for="(item, index) in salaryMinList" :key="index" :label="item.label"
                                    :value="item.value" />
                            </el-select>
                        </el-form-item>

                        <span>~</span>
                        <el-form-item prop="salaryUp">
                            <el-select popper-class="select-item" class="dark" placeholder="请选择最高工资" v-model="form.salaryUp">
                                <el-option v-for="(item, index) in salaryMaxList" :key="index" :label="item.label"
                                    :value="item.value" />
                            </el-select>                            
                        </el-form-item>

                    </div>
                </div>
                <div>
                    <div class="menuText">
                        单位
                    </div>
                    <el-form-item>
                        <el-select popper-class="select-item" class="dark" placeholder="请选择结算时长" v-model="form.salaryUnit">
                            <el-option v-for="(item, index) in settlementList" :key="index" :label="item.label"
                                :value="item.value" />
                        </el-select>                        
                    </el-form-item>

                </div>
            </div>
            <template v-if="form.type == '全职'">
                <div class="ctxBox">
                    <div>
                        <div class="menuText">
                            学历要求
                        </div>
                    <el-form-item>
                        <el-select popper-class="select-item" class="dark" v-model="form.education" placeholder="请选择学历">
                            <el-option v-for="(item, index) in educationLevel" :key="index" :label="item.label"  :value="item.value">{{item.label}}</el-option>
                        </el-select>
                    </el-form-item>
                    </div>
                    <div>
                        <div class="menuText">
                            <span class="label-required">*</span> 工作年限
                        </div>
                        <el-form-item prop="workExperience">
                            <el-select popper-class="select-item" class="dark" v-model="form.workExperience" placeholder="请选择工作年限要求">
                                <el-option v-for="(item, index) in workExperienceList" :key="index" :label="item.label" :value="item.value">{{item.label}}</el-option>
                            </el-select>                            
                        </el-form-item>

                    </div>
                </div>
            </template>
            <template v-else>
                <div class="ctxBox">
                    <div>
                        <div class="menuText">
                            人数
                        </div>
                        <el-input v-model="form.quantity" popper-class="select-item" placeholder="职位招聘人数" />
                        <!-- <el-select popper-class="select-item" placeholder="职位招聘人数">
                        </el-select> -->
                    </div>
                    <div>
                        <div class="menuText">
                            工资结算方式
                        </div>
                        <el-input v-model="form.salarySettlement" popper-class="select-item" placeholder="请选择工资结算方式" />
                        <!-- <el-select popper-class="select-item" placeholder="请选择工资结算方式">
                        </el-select> -->
                    </div>
                </div>
                <div class="ctxBox">
                    <div>
                        <div class="menuText">
                            学历要求
                        </div>
                        <el-select popper-class="select-item" class="dark" v-model="form.education" placeholder="请选择学历">
                            <el-option v-for="(item, index) in educationLevel" :key="index" :label="item.label" :value="item.value">{{item.label}}</el-option>
                        </el-select>
                    </div>
                    <div>
                        <div class="menuText">
                            <span class="label-required">*</span> 工作年限
                        </div>
                        <el-select popper-class="select-item" class="dark" v-model="form.workExperience" placeholder="请选择工作年限要求">
                            <el-option v-for="(item, index) in workExperienceList" :key="index" :label="item.label"  :value="item.value">{{item.label}}</el-option>
                        </el-select>
                    </div>
                </div>
            </template>
            <div class="ctxBox">
                <template v-if="form.type == '全职'">
                    <div>
                        <div class="menuText">
                            岗位关键词
                        </div>
                        <el-input-tag
                        v-model="form.positionArr"
                        class="dark"
                        multiple
                        placeholder="请填写岗位关键词"
                        popper-class="select-item"
                      />
                        <!-- <PositionInput v-model="form.positionArr"></PositionInput> -->
                    </div>
                    <div>
                        <div class="menuText">
                            福利待遇
                        </div>
                        <el-select props-class="select-item" class="dark" v-model="form.benefitsArr"  multiple>
                            <el-option v-for="(item, index) in benefitsList" :key="index" :value="item.value">{{ item.label }}</el-option>
                        </el-select>
                    </div>
                </template>

            </div>
        </div>
    </el-form>
        <div class="subBtn">
            <span>发布信息即表示遵守《和光通职位信息发布规则》，如果违反规则则可能导致您的账号异常</span>
            <!-- <div class="btn del">删除</div> -->
            <div class="btn submit" @click="subb">确认发布</div>
        </div>
    </div>
</template>

<script setup>
import { computed, ref, onBeforeMount, onMounted, reactive, watch, provide } from 'vue';
import { getEnterprisePositionItemAPI } from '@/apis/enterprisePosition';
import PositionInput from '@/components/PositionInput.vue';
import { getWorkCitiesAPI } from '@/apis/common';
import cityList from '@/assets/address.json'
// const cityList = ref([])
const flag = ref(1)
const formRef = ref()
const emit = defineEmits(['flag','form'])
const props = defineProps({
    // id: { type: Number, default: null }
    everyId: {
        type: [String, Number],
        required: true,
        validator: (value) => {
            // 简单验证：确保ID有效
            return value !== null && value !== undefined && value !== '';
        }
    },
    // 新增：接收抽屉是否显示的状态
    visible: {
        type: Boolean,
        default: false
    }
})
onMounted(()=>{
   // getCityList()
})

const rules = reactive({
    name:[
        { required: true, message: '职位名称不能为空', trigger: 'blur' },
    ],
    title:[
        { required: true, message: '职位标题不能为空', trigger: 'blur' },
    ],
    description:[
        { required: true, message: '职位详情不能为空', trigger: 'blur' },
    ],

    city:[
        { required: true, message: '请选择工作地址', trigger: 'blur' },
    ],
    salaryDown:[
        { required: true, message: '请选择最低工资', trigger: 'change' },
    ],
    salaryUp:[
        { required: true, message: '请选择最高工资', trigger: 'change' },
    ],
    requirement:[
        { required: true, message: '任职要求不能为空', trigger: 'blur' },
    ],
    workExperience:[
        { required: true, message: '工作年限不能为空', trigger: 'change' },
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

//打开弹窗
const handleOpen = (e) =>{
    
   // flag.value = e.value

    console.log("打开职位弹窗", e, flag)
    emit("flag", flag)
}
const getPositionTags = (newVal)=>{
    console.log("newVal", newVal)
    form.value.name = newVal.name
    form.value.code = newVal.code
  // 提取 newVal 中的所有 name，并用 Set 去重
//   const uniqueNames = [...new Set(newVal.map(item => item.name))];
//   // 直接赋值给 positionTags
//   form.value.positionTags = uniqueNames;
}
//获取职位弹窗位置
const getCreatePosition = () => {
    if(flag.value == 0){
        Top.value = 270
        Left.value = 506
    }
}
provide("getPositionTags", getPositionTags)
// const getCityList = async() => {
//     const res = await getWorkCitiesAPI()
//     cityList.value = res
//     console.log("城市", res)
// }
//const form = ref({})

const jobNameList = ref([
    { label: "客服经理", value: '客服经理' },
    { label: "项目总监", value: '项目总监' }
])

const addressList = ref([
    { label: "西安", value: '西安' },
    { label: "北京", value: '北京' }
])

const jobTitleList = ref([
    { label: "教育客服经理", value: '教育客服经理' },
    { label: "AI人工智能工程师", value: 'AI人工智能工程师' }
])

const salaryMinList = ref([
    { label: "1k", value: 1 },
    { label: "2k", value: 2 },
    { label: "3k", value: 3 },
    { label: "4k", value: 4 },
    { label: "5k", value: 5 },
    { label: "6k", value: 6 },
    { label: "7k", value: 7 },
    { label: "8k", value: 8 },
    { label: "9k", value: 9 },
    { label: "10k", value: 10 },
    { label: "11k", value: 11 },
    { label: "12k", value: 12 },
    { label: "13k", value: 13 },
    { label: "14k", value: 14 },
    { label: "15k", value: 15 },
    { label: "16k", value: 16 },
    { label: "17k", value: 17 },
    { label: "18k", value: 18 },
    { label: "19k", value: 19 },
    { label: "20k", value: 20 },
    { label: "21k", value: 21 },
    { label: "22k", value: 22 },
    { label: "23k", value: 23 },
    { label: "24k", value: 24 },
    { label: "25k", value: 25 },
    { label: "26k", value: 26 },
    { label: "27k", value: 27 },
    { label: "28k", value: 28 },
    { label: "29k", value: 29 },
    { label: "30k", value: 30 },
    { label: "35k", value: 35 },
    { label: "40k", value: 40 },
    { label: "45k", value: 45 },
    { label: "50k", value: 50 },
    { label: "55k", value: 55 },
    { label: "60k", value: 60 },
    { label: "65k", value: 65 },
    { label: "70k", value: 70 },
    { label: "75k", value: 75 },
    { label: "80k", value: 80 },
    { label: "85k", value: 85 },
    { label: "90k", value: 90 },
    { label: "95k", value: 95 },
    { label: "100k", value: 100 },
    { label: "110k", value: 110 },
    { label: "120k", value: 120 },
    { label: "130k", value: 130 },
    { label: "140k", value: 140 },
    { label: "150k", value: 150 },
    { label: "160k", value: 160 },
    { label: "170k", value: 170 },
    { label: "180k", value: 180 },
    { label: "190k", value: 190 },
    { label: "200k", value: 200 },
    { label: "210k", value: 210 },
    { label: "220k", value: 220 },
    { label: "230k", value: 230 },
    { label: "240k", value: 240 },
    { label: "250k", value: 250 },
    { label: "300k", value: 300 },
    { label: "350k", value: 350 },
    { label: "400k", value: 400 },
    { label: "450k", value: 450 },
])
// 右侧薪资列表：只显示比左侧选中值大的选项，且包含260k
const salaryMaxList = computed(() => {
    const minValue = form.value.salaryDown;
    // 基础列表：从左侧列表中过滤出大于左侧选中值的选项
    let maxList = salaryMinList.value.filter(item => item.value > minValue);
    
    // 确保260k被包含（即使左侧列表中没有，也手动添加）
    const has500 = maxList.some(item => item.value === 500);
    if (!has500) {
        maxList.push({ label: "500k", value: 500 });
    }
    
    // 按数值从小到大排序（可选，保证选项顺序）
    return maxList.sort((a, b) => a.value - b.value);
});
// const salaryMaxList = computed(() => {
//     return salaryMinList.value.filter((item) => item.value >= form.value.salaryDown)
// })

const settlementList = ref([
    { label: "元/月", value: '元/月' },
    { label: "元/日", value: '元/日' }
])

// 工作年限
const workExperienceList = ref([
    {
        label:"1年以下",
        value:"LT_1_YEAR"
    },
    {
        label:"1~3年",
        value:"ONE_TO_THREE"
    },
    {
        label:"3~5年",
        value:"THREE_TO_FIVE"
    },
    {
        label:"5~8年",
        value:"FIVE_TO_EIGHT"
    },
    {
        label:"8~10年",
        value:"EIGHT_TO_TEN"
    },
    {
        label:"10年以上",
        value:"GT_TEN"
    },
    {
        label:"经验不限",
        value:"ANY"
    }
])
//学历
const educationLevel = ref([
    {
        label:"高中及以下",
        value:"HIGH_SCHOOL"
    },
    {
        label:"大专",
        value:"JUNIOR_COLLEGE"
    },
    {
        label:"本科",
        value:"BACHELOR"
    },
    {
        label:"硕士",
        value:"MASTER"
    },    
    {
        label:"博士",
        value:"DOCTOR"
    },
    {
        label:"学历不限",
        value:"ANY"
    }
])

//福利待遇
const benefitsList = ref([
    {
        label:"五险一金",
        value:"五险一金"
    },
    {
        label:"年终奖",
        value:"年终奖"
    },
    {
        label:"带薪年假",
        value:"带薪年假"
    }
])
const form = ref({
    // type: '社招全职',
    // jobName: '',
    // address: '',
    // detail: '',
    // title: '',
    // min: '',
    // max: '',
    // day: '',
    // tags: []
})

//const maxLen = ref(2500)

const getEveryId = (id) => {
    console.log("everyId", props.everyId, id)
    getEnterprisePositionItemAPI(id).then((res) => {
        console.log("详情11", res, form)
        form.value = res.data
        if(res.data.positionTags){
            form.value.positionArr = res.data.positionTags.split(",")
        }
        
        if(res.data.benefits){
            form.value.benefitsArr = res.data.benefits.split(",")
        }
        if(res.data.city){
            form.value.cityArr = res.data.city.split(",")
        }
        
       
    }).catch((err) => {
            console.log("err", err)
    })

}

const handleChange = (e) => {
    console.log(e)
}

onBeforeMount(() => {

    getEveryId(props.everyId)
})
const maxLen = ref(2500)

// 监听 description 长度
watch(
    () => form.value.description,
    (newVal) => {
        if (newVal && newVal.length > maxLen.value) {
            form.value.description = newVal.slice(0, maxLen.value)
        }
        console.log(form.value.description);
    }
)

// 监听 requirement 长度
watch(
    () => form.value.requirement,
    (newVal1) => {
        if (newVal1 && newVal1.length > maxLen.value) {
            form.value.requirement = newVal1.slice(0, maxLen.value)
        }
        console.log(form.value.requirement);
    }
)

// 监听 everyId 和 visible 变化
watch(
    [() => props.everyId, () => props.visible],
    ([newId, newVisible], [oldId, oldVisible]) => {
        console.log("newVisible:", newVisible, newId)
        if (newVisible && newId) {
            console.log("新的everyId", newId);
            getEveryId(newId);  // ID变化时重新加载数据
        }
    },
    { immediate: true }  // 初始化时执行一次
)
// const getPositionTags = (newVal)=>{
//   // 提取 newVal 中的所有 name，并用 Set 去重
//   const uniqueNames = [...new Set(newVal.map(item => item.name))];
//   // 直接赋值给 positionTags
//   form.value.positionArr = uniqueNames;
// }
// provide("getPositionTags", getPositionTags)
const subb = async() => {
    if(form.value.requirement==''){
        ElMessage.error('任职要求不能为空') 
        return
    }
    await validateForm()
    emit('form', form)

}
</script>

<style lang="scss" scoped>
.menuText {
    font-size: 18px;
    color: #666666;
    margin: 8px 0;
}
.label-required {
    color: #f56c6c;
  }
.el-input-tag{
    height: 50px;
    font-size: 20px;
    border-radius: 10px;
}

.drawer-content {
    padding: 0 32px;
    padding-bottom: 10px;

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

    .recruitmentType-box {
        .btnBox {
            display: flex;
            align-items: center;
            margin-bottom: 24px;
            gap: 24px;

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 162px;
                height: 49px;
                background: #E0E0E0;
                border: 1px solid #e0e0e0;
                border-radius: 4px;

                &.select {
                    background-image: var(--background-golden);
                    color: #fff;
                    border: none;
                }
            }
        }

    }

    .job-box {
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