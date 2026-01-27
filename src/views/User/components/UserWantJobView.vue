<template>
    <div>
        <div class="user-column-box" v-show="!startEdit">
            <div class="nav-title" :id="id">
                <h3>期望职位</h3>
                
                <!-- <div class="edit" @click="addWantJob">
                    <span>添加</span>
                </div> -->
            </div>
            <div class="item">
                <div class="tag" v-if="hasData">
                    <span>{{ form.workType == 'FULL_TIME' ? '全职' : form.workType == 'PART_TIME' ? '兼职' : '尚未选择求职类型' }} | {{ form.expectedPosition || '尚未填写期望职位' }} | 
                        <span>{{ form.expectedSalaryMin || '请选择最低薪资' }}</span>
                        <span v-if="form.expectedSalaryMin">k</span>-
                        <span>{{ form.expectedSalaryMax || '请选择最高薪资' }}</span>
                        <span v-if="form.expectedSalaryMax">k</span>
                        <span v-if="form.expectedWorkCity"> | {{ form.expectedWorkCity }}</span>
                    </span>
                    <div class="edit">
                        <div class="btn" @click="changeWantJob(form)">
                            <span>修改</span>
                        </div>
                    </div>
                </div>
                <div class="empty-state" v-else>
                    <div class="empty-content">
                        <div class="empty-icon">📋</div>
                        <div class="empty-text">尚未填写期望职位信息</div>
                        <div class="empty-hint">点击上方"添加"按钮开始填写</div>
                    </div>
                </div>
            </div>
        </div>
        <div v-show="startEdit" class="editBox">
           
            <h3>{{ isEditMode ? '修改' : '添加' }}求职期望</h3>
         
            <el-form class="column-box" :model="currentForm" :rules="rules" ref="formRef">
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 求职类型</div>
                    <div class="item">
                      <el-form-item prop="workType">
                        <div :class="{ btn: true, select: currentForm.workType == 'FULL_TIME' }" :model="currentForm.workType" @click="currentForm.workType = 'FULL_TIME'">
                            <span>全职</span>
                        </div>
                        <div :class="{ btn: true, select: currentForm.workType == 'PART_TIME' }" :model="currentForm.workType" @click="currentForm.workType = 'PART_TIME'">
                            <span>兼职</span>
                        </div> 
                       </el-form-item> 

                    </div>
                </div>
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 期望岗位</div>
                    <div class="item">
                        <el-form-item prop="positionTags">
                            <PositionInput class="white" v-model="currentForm.positionTags"></PositionInput>
                        </el-form-item>
                        
                        <!-- <el-input class="white" v-model="currentForm.job" placeholder="选择期望职业" /> -->
                    </div>
                </div>
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 薪资要求</div>
                    <div class="item">
                        <!-- <el-input type="number" class="white" v-model="currentForm.expectedSalaryMin" placeholder="选择薪资范围"></el-input> -->
                        <el-form-item prop="expectedSalaryMin">
                            <el-select class="white" v-model="currentForm.expectedSalaryMin" placeholder="选择薪资范围">
                                <el-option v-for="(item, index) in salaryMinList" :key="index" :label="item.label"
                                :value="item.value" />
                            </el-select>                            
                        </el-form-item>

                        <span>至</span>
                        <!-- <el-input type="number" class="white" v-model="currentForm.expectedSalaryMax"  placeholder="选择薪资范围"></el-input> -->
                        <el-form-item prop="expectedSalaryMax">
                          <el-select class="white" v-model="currentForm.expectedSalaryMax" placeholder="选择薪资范围">
                            <el-option v-for="(item, index) in salaryMaxList" :key="index" :label="item.label"
                            :value="item.value" />
                          </el-select>                          
                        </el-form-item>

                    </div>
                </div>
                <div class="column-item">
                    <div class="title"><span class="label-required">*</span> 工作城市</div>
                    <div class="item">
                      <el-form-item prop="expectedWorkCity">
                              <el-select 
                            class="white" 
                            v-model="currentForm.expectedWorkCity" 
                            placeholder="选择或输入工作城市"
                            filterable
                            allow-create
                            default-first-option
                            clearable
                        >
                            <el-option v-for="(item, index) in cityList" :key="index" :value="item.itemLabel" :label="item.itemLabel"></el-option>
                        </el-select>                  
                      </el-form-item>

                        <!-- <el-select class="white" v-model="currentForm.city" placeholder="选择工作城市">
                            <el-option></el-option>
                        </el-select> -->
                    </div>
                </div>
            </el-form>
            <div class="sub-box">
                <div class="btn" @click="cancel">取消</div>
                <div class="btn sub" @click="submit">保存</div>
            </div>
        
        </div>
        <!-- 二次确认弹窗 -->
        <SecondConfirm v-model="confirmModel" @success="startEdit = false"></SecondConfirm>
    </div>
</template>

<script setup>
import { ref, computed, provide, onMounted } from 'vue'
import SecondConfirm from './SecondConfirm.vue'
import deepEqual from './general/deepequal'
import PositionInput from '@/components/PositionInput2.vue';
import { getWorkCitiesAPI } from '@/apis/common';
import { ElMessage } from 'element-plus'
const formRef = ref()
const props = defineProps(['id'])
const form = defineModel()
const startEdit = ref(false)
const confirmModel = ref(false)
const cityList = ref([])
const beforForm = ref({})
console.log("期望职位", form)

// 判断是否有数据
const hasData = computed(() => {
    if (!form.value) return false
    return !!(form.value.workType || form.value.expectedPosition || form.value.expectedSalaryMin || form.value.expectedSalaryMax || form.value.expectedWorkCity)
})

// 判断是否为编辑模式
const isEditMode = computed(() => {
    return !!(currentForm.value.workType || currentForm.value.expectedPosition || currentForm.value.expectedSalaryMin || currentForm.value.expectedSalaryMax || currentForm.value.expectedWorkCity)
})

const currentForm = ref({
    id: undefined,
    workType: '',
    job: '',
    expectedSalaryMin:'',
    expectedSalaryMax:'',
    salaryUp: '',
    salaryDown: '',
    city: '',
    expectedWorkCity: ''
})
const clear = () => {
    currentForm.value = {
        id: undefined,
        workType: '',
        job: '',
        expectedSalaryMin:'',
        expectedSalaryMax:'',
        salaryUp: '',
        salaryDown: '',
        city: '',
        expectedWorkCity: '',
        positionTags: []
    }
    beforForm.value = {
        id: undefined,
        workType: '',
        job: '',
        salaryUp: '',
        salaryDown: '',
        city: ''
    }
}
const salaryMinList = ref([
    // { label: "面议", value: -1 },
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

const rules = {
  workType: [
    { required: true, message: '请选择求职类型', trigger: 'blur' }
  ],
  positionTags: [
    { 
      required: true,
      message: '请选择期望职位',
      trigger: 'blur'
    }
  ],
  expectedSalaryMin: [
    { 
      required: true,
      validator: (rule, value, callback) => {
        if (!value && value !== 0) {
          callback(new Error('请选择最低薪资'))
        } else if (value < 0) {
          callback(new Error('薪资不能为负数'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  expectedSalaryMax: [
    { 
      required: true,
      validator: (rule, value, callback) => {
        if (!value && value !== 0) {
          callback(new Error('请选择最高薪资'))
          return
        }
        
        const minValue = currentForm.value.expectedSalaryMin
        if (minValue !== undefined && minValue !== '' && value !== undefined && value !== '') {
          if (parseFloat(value) <= parseFloat(minValue)) {
            callback(new Error('最高薪资必须大于最低薪资'))
            return
          }
        }
        
        callback()
      },
      trigger: 'blur'
    }
  ],
  expectedWorkCity: [
    { 
      required: true, 
      message: '请选择或输入工作城市', 
      trigger: 'blur' 
    }
  ]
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

// 右侧薪资列表：只显示比左侧选中值大的选项，且包含260k
const salaryMaxList = computed(() => {
    const minValue = currentForm.value.expectedSalaryMin;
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
const getPositionTags = (newVal)=>{
   console.log('newVal', newVal)
    currentForm.value.positionTags = newVal.name
  // 提取 newVal 中的所有 name，并用 Set 去重
//   const uniqueNames = [...new Set(newVal.map(item => item.name))];
//   // 直接赋值给 positionTags
//   form.value.positionTags = uniqueNames;
}
provide("getPositionTags", getPositionTags)

//工作城市（优化：添加错误处理）
const getWorkCities = async() => {
    try {
        const res = await getWorkCitiesAPI()
        // API现在直接返回数组（经过响应拦截器处理）
        if (Array.isArray(res)) {
            cityList.value = res
            console.log('城市列表加载成功，共', res.length, '个城市')
        } else if (res && res.data && Array.isArray(res.data)) {
            // 兼容其他可能的格式
            cityList.value = res.data
        } else {
            console.warn('城市数据格式异常:', res)
            cityList.value = []
            ElMessage.warning('城市列表数据格式异常')
        }
        
        // 检查数据是否为空
        if (cityList.value.length === 0) {
            console.warn('城市列表为空')
            ElMessage.warning('城市列表为空，请检查数据配置')
        }
    } catch (error) {
        console.error('获取工作城市列表失败:', error)
        // 设置空数组，避免组件崩溃
        cityList.value = []
        // 提示用户
        ElMessage.error('工作城市列表加载失败: ' + (error.message || '请稍后重试'))
    }
}

onMounted(() => {
    getWorkCities() 
})
const emit = defineEmits(['update', 'currentForm'])
const addWantJob = () => {
    clear()
    startEdit.value = true
}
const changeWantJob = (form) => {
    beforForm.value = form
    currentForm.value = JSON.parse(JSON.stringify(form))
    startEdit.value = true
    
}
const delWantJob = (item) => {
    form.value = form.value.filter((i) => i.id !== item.id)
}

//手写工作城市
const handleInput = () => {

}
const cancel = () => {
    // 是否有未提交的数据
    if (!deepEqual(beforForm.value, currentForm.value)) {
        confirmModel.value = true
        return
    }
    clear()
    startEdit.value = false
}
const submit = async() => {
    await validateForm()
    // 确保包含必要的ID字段（从form中获取）
    if (form.value && form.value.resumeId) {
        currentForm.value.resumeId = form.value.resumeId
    }
    if (form.value && form.value.userId) {
        currentForm.value.userId = form.value.userId
    }
    
    console.log('提交期望职位数据:', currentForm.value)
    emit('currentForm', currentForm)
    startEdit.value = false
}

</script>

<style lang="scss" scoped>
    .label-required {
        color: #f56c6c;
      }
    
.user-column-box {
    border-radius: 6px;

    &:hover {
        .nav-title {
            .edit {
                opacity: 1;
            }
        }
    }


    .nav-title {
        display: flex;
        align-items: center;
        position: relative;
        font-weight: 800;
        margin-bottom: 24px;
        padding: 0 16px;
        gap: 4px;
        font-size: 22px;

        h3 {
            font-size: 22px;
        }

        .edit {
            position: absolute;
            top: 50%;
            right: 32px;
            transform: translateY(-50%);
            opacity: 0;
            font-size: 14px;
            padding: 4px 16px;
            background-image: var(--background-lightGolden2);
            border-radius: 28px;

            span {
                background-image: var(--background-golden);
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
            }

        }

        &::before {
            content: '';
            display: block;
            width: 4px;
            height: 20px;
            background-image: var(--background-golden);
        }
    }


    .item {
        display: flex;
        flex-direction: column;
        gap: 0px;
        font-size: 16px;
        white-space: pre-wrap;
        word-wrap: break-word;



        .tag {
            position: relative;
            display: flex;
            padding: 0 16px;
            align-items: center;
            border-radius: 6px;
            height: 54px;

            &:hover {
                background-color: #f2f2f2;

                .edit {
                    opacity: 1;
                }
            }

            .edit {
                position: absolute;
                display: flex;
                gap: 16px;
                top: 50%;
                right: 32px;
                transform: translateY(-50%);
                opacity: 0;

                .btn {
                    font-size: 14px;
                    padding: 4px 16px;
                    background-image: var(--background-lightGolden2);
                    border-radius: 28px;
                  

                    span {
                        background-image: var(--background-golden);
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                    }
                }
            }

            &.empty-state {
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 40px 20px;
                min-height: 120px;

                .empty-content {
                    text-align: center;

                    .empty-icon {
                        font-size: 48px;
                        margin-bottom: 12px;
                        opacity: 0.5;
                    }

                    .empty-text {
                        font-size: 16px;
                        color: #666;
                        font-weight: 500;
                        margin-bottom: 8px;
                    }

                    .empty-hint {
                        font-size: 13px;
                        color: #999;
                    }
                }
            }
        }
    }
}
:deep(.el-form-item){
    width:100%
}
.editBox {
    border-radius: 20px;
    padding: 16px;
    background-color: #f8f8f8;

    .column-box {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 23px;
        padding: 24px 0;

        .column-item {
            display: flex;
            flex-direction: column;
            gap: 11px;

            .title {
                font-size: 14px;
            }

            .item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 24px;

                .btn {
                    display: flex;
                    position: relative;
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    z-index: 1;
                    height: 52px;
                    background: #fff;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;
                    margin-right:12px;



                    &.select {
                        background-image: var(--background-lightGolden2);

                        span {
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                            -webkit-background-clip: text;
                        }

                        &::before {
                            content: '';
                            position: absolute;
                            z-index: -1;
                            top: -1px;
                            left: -1px;
                            right: -1px;
                            bottom: -1px;
                            background: linear-gradient(90deg, #b58542, #dfbd81);
                            border-radius: 8px;
                            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            mask-composite: exclude;
                            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            -webkit-mask-composite: xor;
                            padding: 1px;
                        }
                    }
                }
            }
        }
    }

    .sub-box {
        display: flex;
        justify-content: end;
        gap: 24px;

        .btn {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 132px;
            height: 41px;
            border: 1px solid #000000;
            border-radius: 8px;

            &.sub {
                background-image: var(--background-golden);
                border: none;
                color: #fff;
            }
        }
    }
}
</style>