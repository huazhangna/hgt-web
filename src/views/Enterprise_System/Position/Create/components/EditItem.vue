<template>
    <div class="drawer-content">
        <div class="top">
            <div class="num">1</div>
            <h3>职位基本信息</h3>
            <span>为了帮助您更快找到匹配的人才，请详细填写职位基本信息</span>
        </div>
        <div class="recruitmentType-box">
            <div class="menuText">
                招聘类型
            </div>
            <div class="btnBox">
                <div :class="{ btn: true, select: form.type == '全职' }" @click="choseType">社招全职</div>
                <div :class="{ btn: true, select: form.type == '兼职' }" @click="choseType1">兼职招聘</div>
            </div>
        </div>
        <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
        <div class="job-box">
            <div class="ctxBox" >
                <div>
                    <div class="menuText">
                        职位名称
                    </div>
                    <el-form-item prop="name">
                        <PositionInput @positionModel="handleOpen"  v-model="form.name"></PositionInput>  
                    </el-form-item>
                                        
   
                </div>
                <div>
                    <div class="menuText">
                        工作地址
                    </div>
                    <el-form-item prop="city">
                        <el-cascader style="width: 100%;" v-model="form.city" :options="cityList" @change="handleChange"
                        :props="{
                            value: 'name',    // 根据实际字段名调整
                            label: 'name',  // 根据实际字段名调整
                            children: 'children'  // 根据实际字段名调整 
                        }" />                        
                    </el-form-item>

                    <!-- <el-select popper-class="select-item" placeholder="请选择工作地址" v-model="form.city">
                        <el-option v-for="(item, index) in cityList" :key="index" :label="item.itemLabel"
                            :value="item.itemLabel" />
                    </el-select> -->
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        楼栋/单元/室/门牌号
                    </div>
                   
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
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        职位标题
                    </div>
                    <el-input popper-class="select-item"  placeholder="请填写职位标题" v-model="form.title" />
              <!--       <el-select popper-class="select-item" placeholder="请选择职位名称" v-model="form.title">
                        <el-option v-for="(item, index) in jobTitleList" :key="index" :label="item.label"
                            :value="item.value" />
                    </el-select> -->
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        职位详情
                    </div>
                    <div class="textBox" v-loading='loading'>
                        <div class="tip">
                            <div class="len">
                                <span>{{ form.description != null ? form.description.length : 0 }}</span><span class="max">{{ maxLen }}</span>
                            </div>
                            <div class="useAi uselink" @click="getDescription">Ai帮填</div>
                        </div>
                        <textarea  placeholder="请填写岗位详情，请勿填写电话、QQ、微信等联系方式、性别歧视、地域歧视、海外招工、违反法律法规的相关内容"
                            v-model="form.description" class="textCtx"></textarea>
                    </div>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText" >
                        任职要求
                    </div>
                    
                    <div v-loading='loading1'>
   
                        <div class="textBox">
                            <div class="tip">
                                <div class="len">
                                    <span>{{form.requirement != null ? form.requirement.length : 0}}</span><span class="max">{{ maxLen }}</span>
                                </div>
                                <div class="useAi uselink" @click="getRequirement">Ai帮填</div>
                            </div>
                        <el-form-item style="position:relative; height:200px" prop="requirement">    
                        <textarea   placeholder="请填写岗位详情，请勿填写电话、QQ、微信等联系方式、性别歧视、地域歧视、海外招工、违反法律法规的相关内容"
                            v-model="form.requirement" class="textCtx"></textarea>
                        </el-form-item>     
                    </div>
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
                        工资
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
                    <el-select popper-class="select-item" class="dark" placeholder="请选择结算时长" v-model="form.salaryUnit">
                        <el-option v-for="(item, index) in settlementList" :key="index" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </div>
            </div>
            <template v-if="form.type == '全职'">
                <div class="ctxBox">
                    <div>
                        <div class="menuText">
                            学历要求
                        </div>
                        <el-select popper-class="select-item" class="dark" v-model="form.education" placeholder="请选择学历">
                            <el-option v-for="(item, index) in educationLevel" :key="index" :label="item.label"  :value="item.value">{{item.label}}</el-option>
                        </el-select>
                    </div>
                    <div>
                        <div class="menuText">
                            工作年限
                        </div>
                        <el-select popper-class="select-item" class="dark"  v-model="form.workExperience" placeholder="请选择工作年限要求">
                            <el-option v-for="(item, index) in workExperienceList" :key="index" :label="item.label" :value="item.value">{{item.label}}</el-option>
                        </el-select>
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
                        <!-- <el-input v-model="form.salarySettlement" popper-class="select-item" placeholder="请选择工资结算方式" /> -->
                        <el-select popper-class="select-item" class="dark" v-model="form.salarySettlement" placeholder="请选择工资结算方式">
                            <el-option value="日结">日结</el-option>
                            <el-option value="周结">周结</el-option>
                            <el-option value="月结">月结</el-option>
                            <el-option value="完工结">完工结</el-option>
                        </el-select>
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
                            工作年限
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
                        v-model="form.positionTags"
                        multiple
                        placeholder="请填写岗位关键词"
                        popper-class="select-item"
                      />
                        <!-- <el-select filterable popper-class="select-item" placeholder="请选择职位名称" v-model="form.name">
                            <el-option v-for="(item, index) in jobNameList" :key="index" :label="item.label"
                                :value="item.value" />
                        </el-select>
                       -->
                    </div>
                    <div>
                        <div class="menuText">
                            福利待遇
                        </div>
                        <el-select props-class="select-item" class="dark" v-model="form.benefits"  multiple>
                            <el-option v-for="(item, index) in benefitsList" :key="index" :value="item.value">{{ item.label }}</el-option>
                        </el-select>
                    </div>
                </template>
                <template v-else>

                </template>
            </div>
        </div>
        </el-form>
        <div class="subBtn">
            <div class="btn submit useBtn" @click="subb">确认发布</div>
            <span>发布信息即表示遵守《和光通职位信息发布规则》，如果违反规则则可能导致您的账号异常</span>
        </div>
    </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import PositionInput from '@/components/PositionInput1.vue';
import { computed, ref, reactive, watch,  onMounted, provide } from 'vue';
import cityList from '@/assets/address.json'
import { addPositionItemAPI } from '@/apis/position';
import { getWorkCitiesAPI } from '@/apis/common';
import { aiDescriptionAPI, aiRequirementAPI } from '@/apis/ai';
const isAdding = ref(false)
const loading = ref(false)
const loading1 = ref(false)
const value1 = ref([])
const optionName = ref('')
const workExperience = ref('')
const positionList = ref([])
const jobNameList = ref([])
//const cityList = ref([])
const formRef = ref()
const Top = ref(0)
const Left = ref(0)
const flag = ref(-1)
const route = useRoute()
const router = useRouter()
console.log('type',route.query.type)

const emit = defineEmits(['positionList']);
const props = defineProps({
    id: { type: Number, default: null }
})

const rules = reactive({
    name:[
        { required: true, message: '职位名称不能为空', trigger: 'blur' },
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
    ]
})


const handleChange1 = (e) =>{
    
    console.log(e)
}


//职位详情ai帮填
const getDescription = async() => {
        console.log('fm',form)
    // setInterval(async()=>{
        if(form.value.title && form.value.name){
            loading.value = true
            const res = await aiDescriptionAPI(form.value.title, form.value.type)
            console.log('rred', res)
            form.value.description = res.data
        
            ElMessage({
                message: res.message,
                type: 'success',
            }) 
            loading.value = false             
        }else if(!form.value.title && form.value.name){
            loading.value = true
            const res = await aiDescriptionAPI(form.value.name, form.value.type)
            console.log('rred', res)
            form.value.description = res.data
        
            ElMessage({
                message: res.message,
                type: 'success',
            }) 
            loading.value = false    
        }
        else{
            ElMessage.error('职位名称不能为空')
        }
       
    // }, 1500)

}

//任职要求ai帮填
const getRequirement = async() => {
    
    // setInterval(async()=>{
        if(form.value.title && form.value.name && form.value.description){
            loading1.value = true
            const res = await aiRequirementAPI(form.value.title,form.value.description, form.value.type)
            form.value.requirement = res.data
            console.log('职求', res)
            ElMessage({
                message: res.message,
                type: 'success',
            }) 
            loading1.value = false             
        }else if(!form.value.title && form.value.name && form.value.description){
            loading1.value = true
            const res = await aiRequirementAPI(form.value.name,form.value.description, form.value.type)
            form.value.requirement = res.data
            console.log('职求', res)
            ElMessage({
                message: res.message,
                type: 'success',
            }) 
            loading1.value = false             
        }
        else{
            ElMessage.error('职位名称、任职要求不能为空')
        }
       
    // }, 1500)

}

//打开弹窗
const handleOpen = (e) =>{
    flag.value = e.value

    console.log("打开职位弹窗", e, flag)
}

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
// const jobNameList = ref([
//     { label: "客服经理", value: '客服经理' },
//     { label: "项目总监", value: '项目总监' },
//     { label: "人事主管", value: '人事主管' },
//     { label: "销售经理", value: '销售经理' },
//     { label: "财务总监", value: '财务总监' },
//     { label: "技术总监", value: '技术总监' },
//     { label: "市场专员", value: '市场专员' },
//     { label: "产品经理", value: '产品经理' },
//     { label: "UI设计师", value: 'UI设计师' },
//     { label: "前端开发", value: '前端开发' },
//     { label: "后端开发", value: '后端开发' },
//     { label: "测试工程师", value: '测试工程师' },
//     { label: "运维工程师", value: '运维工程师' },
//     { label: "数据分析师", value: '数据分析师' },
//     { label: "运营专员", value: '运营专员' },
//     { label: "内容编辑", value: '内容编辑' },
//     { label: "行政助理", value: '行政助理' },
//     { label: "人力资源", value: '人力资源' },
//     { label: "招聘专员", value: '招聘专员' },
//     { label: "培训讲师", value: '培训讲师' },
//     { label: "客户代表", value: '客户代表' },
//     { label: "商务专员", value: '商务专员' },
//     { label: "采购经理", value: '采购经理' },
//     { label: "质量检验", value: '质量检验' },
//     { label: "生产主管", value: '生产主管' },
//     { label: "物流专员", value: '物流专员' },
//     { label: "仓储管理", value: '仓储管理' },
//     { label: "法务顾问", value: '法务顾问' },
//     { label: "公关经理", value: '公关经理' },
//     { label: "品牌策划", value: '品牌策划' },
//     { label: "网络推广", value: '网络推广' },
//     { label: "新媒体运营", value: '新媒体运营' },
//     { label: "会计主管", value: '会计主管' },
//     { label: "出纳专员", value: '出纳专员' },
//     { label: "审计经理", value: '审计经理' },
//     { label: "投资顾问", value: '投资顾问' },
//     { label: "证券分析师", value: '证券分析师' },
//     { label: "保险经纪人", value: '保险经纪人' },
//     { label: "房地产经纪", value: '房地产经纪' },
//     { label: "建筑设计师", value: '建筑设计师' },
//     { label: "室内设计师", value: '室内设计师' },
//     { label: "平面设计师", value: '平面设计师' },
//     { label: "摄影师", value: '摄影师' },
//     { label: "文案策划", value: '文案策划' },
//     { label: "翻译专员", value: '翻译专员' },
//     { label: "教师", value: '教师' },
//     { label: "医生", value: '医生' },
//     { label: "护士", value: '护士' },
//     { label: "厨师", value: '厨师' },
//     { label: "司机", value: '司机' }
// ])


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
//    { label: "500k", value: 500 },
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

const form = ref({
    type: '全职',
    name: '',
    // positionTags:'',
    workExperience:'',
    city:'',
    location: '',
    description: '',
    title: '',
    salaryDown: '',
    salaryUp: '',
    salaryUnit: '',
    positionTags: [],
    benefits:"",
    requirement:'',
    salarySettlement:''
})

//全职
const choseType = () => {
    form.value.type = '全职',
    form.value.name = '',
    form.value.city = '',
    form.value.location = '',
    form.value.description = '',
    form.value.requirement = '',
    form.value.salaryDown = '',
    form.value.salaryUp = '',
    form.value.salaryUnit = '',
    form.value.education = '',
    form.value.workExperience = '',
    form.value.quantity = '',
    form.value.salarySettlement = '',
    form.value.positionTags = [],
    form.value.benefits = []
}

//兼职
const choseType1 = () => {
    form.value.type = '兼职',
    form.value.name = '',
    form.value.city = '',
    form.value.location = '',
    form.value.description = '',
    form.value.requirement = '',
    form.value.salaryDown = '',
    form.value.salaryUp = '',
    form.value.salaryUnit = '',
    form.value.education = '',
    form.value.workExperience = '',
    form.value.quantity = '',
    form.value.salarySettlement = '',
    form.value.positionTags = [],
    form.value.benefits = []
}



if(route.query.type=='full'){
    form.value.type = '全职'
}
if(route.query.type=='part'){
    form.value.type = '兼职'
}
const onAddOption = () => {
  isAdding.value = true
}

const onConfirm = () => {
  if (optionName.value) {
    jobNameList.value.push({
      label: optionName.value,
      value: optionName.value,
    })
    clear()
  }
}

const clear = () => {
  optionName.value = ''
  isAdding.value = false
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
provide("getCreatePosition", getCreatePosition)
const maxLen = ref(5000)
watch(() => form.value.description, (newVal) => {
    if(newVal){
        if (newVal.length > maxLen.value) {
            form.value.description = newVal.slice(0, maxLen.value)
        }
        console.log(form.value.tags);
    }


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
const subb = () => {
    validateForm()
    if(form.value.requirement==''){
        ElMessage.error('任职要求不能为空') 
        return
    }
    addPositionItemAPI(form).then((res) => {
        ElMessage({
            message: res.message,
            type: 'success',
        })
        router.push({path:'/compsystem/position'})
    }).catch((err) => {

    })
}

</script>

<style lang="scss" scoped>
.menuText {
    font-size: 18px;
    color: #666666;
    margin: 8px 0;
}
.el-input-tag{
    height: 50px;
    font-size: 20px;
    border-radius: 10px;
}
::deep .drawer-content .job-box .ctxBox .el-form-item__content {
    display: block !important;
    width:100%
}

:deep(.el-input.dark .el-input__inner), :deep(.el-select.dark .el-input__inner) {
    &::placeholder {
       color: #a8abb2 !important;
    }

}

:deep(.el-select.dark .el-select__placeholder) {
    color: #a8abb2 !important;
}

:deep(.el-select.dark .el-select__placeholder.is-transparent) {
    color: #a8abb2 !important;
    opacity: 1 !important;
}

/* 文字选中效果 */
::selection {
    color: #000 !important;
  //  background-color: rgba(254, 188, 47, 0.3) !important; /* 可以设置选中背景色 */
  }
  
  /* 针对所有输入框和文本区域的选中效果 */
  :deep(.el-input__inner)::selection,
  :deep(.el-textarea__inner)::selection,
  .textCtx::selection,
  textarea::selection {
    color: #000 !important;
   // background-color: rgba(254, 188, 47, 0.3) !important;
  }
  
  /* 针对特定 class 的元素 */
  :deep(.drawer-content){
    *::selection {
    color: #000 !important;
  } 
  }
  
  /* 如果有 el-select 的选中文本 */
  :deep(.el-select__selected-item)::selection,
  :deep(.el-select-dropdown__item)::selection {
    color: #000 !important;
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
        overflow: hidden;

        .tip {
            position: absolute;
            display: flex;
            align-items: center;
            gap: 8px;
            bottom: 20px;
            right: 16px;
            font-size: 18px;
            z-index:10;

            span.max::before {
                content: '/';
            }

            .useAi {
                position: relative;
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
            padding-bottom: 50px; 
            overflow-y:auto;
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
        justify-content: start;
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