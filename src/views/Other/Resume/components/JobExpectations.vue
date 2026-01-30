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
                    <div class="title"><span class="label-required">*</span> 求职类型</div>
                    <div class="option-item" v-if="form">
                        <div class="item">
                            <div class="btn" :class="{ select: form.jobType === 'FULL_TIME' }" @click="form.jobType = 'FULL_TIME'">全职
                            </div>
                        </div>
                        <div class="item">
                            <div class="btn" :class="{ select: form.jobType === 'PART_TIME' }" @click="form.jobType = 'PART_TIME'">兼职</div>
                        </div>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 你理想的工作城市是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="expectedWorkCity">
                            <el-select class="dark"  @input="handleInput" @focus="onFocus" filterable remote v-model="form.expectedWorkCity"  placeholder="请输入城市名称">
                                <el-option v-for="(item, index) in expectedWorkCityList" :key="index" :value="item.itemLabel">{{item.itemLabel}}</el-option>
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 你的期望职位是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="expectedPositionCode">
                            <el-select class="search dark" @input="handleInput1" @focus="onFocus1" 
                    
                            filterable 
                            remote 
                            :remote-method="handleRemoteSearch"
                            @change="handleChange" 
                          
                            :show-no-data="false"  
                            v-model="form.expectedPosition"  
                            placeholder="请输入期望职位">              
                               <el-option  v-for="(item, index) in  filteredOptions" :key="index"  :label="item.name" :value="item">{{item.name}}</el-option> 
                            </el-select>
                            <!-- <input type="text"  @keydown.enter="handleEnter" v-model="keyword" placeholder="请输入职位名称，如销售"> -->
                            
                            <!-- <el-cascader style="width: 100%;" placeholder="选择期望职位"   :show-all-levels="false" v-model="form.expectedPositionCode" :options="expectedWorkPositonList"
                            @change="handleChange" :props="{
                                value: 'code',    // 根据实际字段名调整
                                label: 'name',  // 根据实际字段名调整
                                children: 'children'  // 根据实际字段名调整
                               
                            }" /> -->
                            <!-- <el-select class="dark" v-model="form.expectedPosition" placeholder="选择期望职位"></el-select> -->
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 你的期望月薪是</div>
                    <div class="option-item" style="gap: 8px;">
                        <el-form-item class="item" prop="expectedSalaryMin">
                            <el-select popper-class="select-item" class="dark" placeholder="请选择最低工资" v-model="form.expectedSalaryMin" @change="changeMin">
                                <el-option v-for="(item, index) in salaryMinList" :key="index" :label="item.label"
                                    :value="item.value" />
                            </el-select>
    
                        </el-form-item>
                        <span style="margin-top: 10px;" v-if="status>=0">至</span>
                        <el-form-item class="item" v-if="status>0"  prop="expectedSalaryMax">
                            <el-select v-if="status>=0" popper-class="select-item" class="dark" placeholder="请选择最高工资" v-model="form.expectedSalaryMax">
                                <el-option v-for="(item, index) in salaryMaxList" :key="index" :label="item.label"
                                    :value="item.value" />
                            </el-select>
                          
                        </el-form-item>
                        <el-form-item class="item" v-else>
                            <el-select v-if="status>=0" popper-class="select-item" class="dark" placeholder="请选择最高工资" v-model="form.expectedSalaryMax">
                                <el-option v-for="(item, index) in salaryMaxList" :key="index" :label="item.label"
                                    :value="item.value" />
                            </el-select>
                          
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
import { ref, reactive, watch, onMounted, computed } from 'vue'
import { GetExpectedWorkCity, GetExpectedPosition } from '@/apis/user'
import PositionInput from '@/components/PositionInput1.vue';

const form = defineModel()
const step = defineModel('step')
const formRef = ref()
const selectedItem = ref(null)  // 存储选中的对象
const expectedWorkCityList = ref([])
const expectedWorkPositonList = ref([])
const filteredOptions = ref([]);
const status = ref('')
const isDropdownOpen = ref(false); 
// 限制工作内容最大输入长度
const maxLen = ref(5000)
watch(() => form.value?.introduction, (newVal) => {
    if (newVal && newVal.length > maxLen.value) {
        form.value.introduction = newVal.slice(0, maxLen.value)
    }
})
onMounted(()=>{
    getExpectedWorkCity()
    getExpectedWorkPosition()
    
})

const handleInput1 = (value) => {
      // 当用户开始输入内容时，开启下拉框显示搜索结果
  if (value) {
    isDropdownOpen.value = true;
  } else {
    // 如果清空了输入内容，可以根据需求决定是否隐藏
    isDropdownOpen.value = false;
  }
    handleEnter()
}

//鼠标聚焦工作城市
const onFocus = () => {
  expectedWorkCityList.value = []
}

//  扁平化三级列表（优化渲染，避免多层v-for）
let flatPositionList = computed(() => {
  let flatList = [];
  expectedWorkPositonList.value.forEach(item => {
    if (item.children && item.children.length) {
      item.children.forEach(ittem => {
        if (ittem.children && ittem.children.length) {
          flatList = flatList.concat(ittem.children);
        }
      });
    }
  });
  return flatList;
});
//职位搜索
const handleEnter = () => {

}
// 修改搜索逻辑
const handleRemoteSearch = (query) => {
    if (query) {
        // 从你的计算属性 flatPositionList 中过滤出匹配项
        filteredOptions.value = flatPositionList.value.filter(item => {
            return item.name.toLowerCase().includes(query.toLowerCase());
        });
    } else {
        // 如果没有输入，清空列表，下拉框会自动隐藏
        filteredOptions.value = [];
    }
};

//鼠标聚焦搜索栕
const onFocus1 = (e) => {
    filteredOptions.value = [] 
}

// 表单校验
const rules = reactive({
    expectedWorkCity: [
        { required: true, message: '理想工作城市不能为空', trigger: 'blur' },
    ],
    expectedPositionCode: [
        { required: true, message: '请选择期望职位', trigger: 'change' },
    ],
    expectedSalaryMin: [
        { required: true, message: '请选择最低薪资', trigger: 'change' },
        // {
        //     // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
        //     // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
        //     trigger: 'blur'
        // }
    ],
   expectedSalaryMax: [
       { required: true, message: '请选择最高薪资', trigger: 'change' },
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

const salaryMinList = ref([
    { label: "面议", value: -1 },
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
   
])

// 右侧薪资列表：只显示比左侧选中值大的选项，且包含260k
const salaryMaxList = computed(() => {
    const minValue = form.value.expectedSalaryMin;
    // 基础列表：从左侧列表中过滤出大于左侧选中值的选项
    let maxList = salaryMinList.value.filter(item => item.value > minValue);
    
    // 确保260k被包含（即使左侧列表中没有，也手动添加）
    const has260 = maxList.some(item => item.value === 260);
    if (!has260) {
        maxList.push({ label: "260k", value: 260 });
    }
    
    // 按数值从小到大排序（可选，保证选项顺序）
    return maxList.sort((a, b) => a.value - b.value);
});
// const salaryMaxList = computed(() => {
//     return salaryMinList.value.filter((item) => item.value >= form.value.expectedSalaryMin)
// })

const changeMin = (e) => {
    status.value = e
    console.log("ccccc", e)
    if(e<0){
        form.value.expectedSalary = "NEGOTIATE"
    }
    if(e>0){
        form.value.expectedSalary = "SPECIFY"
        form.value.expectedSalaryMax = ''
    }
}

const handleChange = (e) => {
    console.log('dd',e)
 //   form.value.expectedPosition = e
 form.value.expectedPositionCode = e.code
     // 获取选中的文字
    // form.value.expectedPosition = getSelectedLabels(e);
    if ( form.value.expectedPositionCode ) {
    
    // 查找对应的文字
    form.value.expectedPosition=e.name
    // const labels = findLabelsByCodes(e, expectedWorkPositonList.value)
    // form.value.expectedPosition = labels[labels.length - 1]
    
    console.log('选中的文字:', form.value.expectedPosition)
    console.log('选中的code:', form.value.expectedPositionCode)
  } else {
    form.value.expectedPositionCode = ''
    form.value.expectedPosition = ''
  }
} 

// 修复的查找函数
const findLabelsByCodes = (codes, options) => {
  const labels = []
  let currentOptions = options
  
  for (const code of codes) {
    if (!Array.isArray(currentOptions)) break
    
    const found = currentOptions.find(item => item.code === code)
    if (found) {
      labels.push(found.name)
      currentOptions = found.children
    } else {
      break
    }
  }
  
  return labels
}  

  // 根据选中的 code 值查找对应的文字
 const getSelectedLabels = (selectedCodes) => {
    if (!selectedCodes || selectedCodes.length === 0) return '';
    
    let labels = [];
    let currentOptions = expectedWorkPositonList.value;
    console.log("currentOptions", currentOptions, expectedWorkPositonList)
    for (const code of selectedCodes) {
      const found = currentOptions.find(item => item.code === code);
      if (found) {
        labels.push(found.name);
        currentOptions = found.children || [];
      } else {
        break;
      }
    }
    
    return labels.join(' / '); // 或者返回数组 labels
  }

const next = async () => {
    await validateForm()
    step.value = 6
}
const getExpectedWorkCity = ()=>{
    GetExpectedWorkCity().then((res)=>{
        expectedWorkCityList.value = res
        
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

//手写工作城市
const handleInput = () => {
    getExpectedWorkCity()
}
</script>

<style lang="scss" scoped>
.infomation-box {
    display: flex;
    height: 100%;
    padding-top: 12%;
    flex-direction: column;
    align-items: center;

        .label-required {
        color: #f56c6c;
      }
  /*  :deep(.el-input.dark .el-input__inner), :deep(.el-select.dark .el-input__inner) {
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
    }*/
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
