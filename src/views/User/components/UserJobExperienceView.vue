<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>工作经历</h3>
            
            <div class="edit" @click="addJobExperience">
                <img src="@/assets/images/添加 icon@2x.png"
                    style="height: 12px;vertical-align: middle;margin-right: 2px;">
                <span>添加</span>
            </div>
        </div>
        <div class="item" v-if="jobExperienceList && jobExperienceList.length > 0">
               
            <div class="experience-item" v-for="(item, index) in jobExperienceList" :key="item.id || index">
                <div class="title">
                    <div class="job-name">
                        <span>{{ item.company }}</span>
                        <span>{{ item.position }}</span>
                    </div>
                    <div class="time">
                       
                        <span v-if="item.startDate">{{ formatMonth(item.startDate) }}</span>至 
                        <!-- <span v-if="item.endDate">{{ item.endDate.substring(0,7) }}</span> 
                     
                        <span v-else>至今</span>-->
  
                  
                        <span v-if="item.endDate">{{ formatMonth(item.endDate) }}</span> 
                        <!-- 兜底：没有结束日期也没有status → 显示【至今】 -->
                        <span v-else-if="item.endDate==null || item.endDate==''">至今</span>
                    </div> 
                </div>
                <div class="detail">
                    {{ item.description || '工作描述尚未填写' }}
                    <div class="achievements"><span>{{ item.achievements }}</span></div>
                </div>

                <div class="edit">
                    <div class="btn" @click="changeJobExperience(item)">
                        <span>
                            <img src="@/assets/images/编辑 icon@2x.png" style="height: 12px;vertical-align: middle;">
                            编辑
                        </span>
                    </div>
                    <div class="btn" @click="delJobExperience(item)">
                        <span>删除</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="item empty-state" v-else>
            <div class="empty-content">
                <div class="empty-icon">💼</div>
                <div class="empty-text">尚未填写工作经历</div>
                <div class="empty-hint">点击上方"添加"按钮开始填写</div>
            </div>
        </div>
    </div>
    <div v-show="startEdit" class="editBox">
        <h3 v-if="currentForm.id>0">修改工作经历</h3>
        <h3 v-else>添加工作经历</h3>
        <el-form class="column-box" :model="currentForm" :rules="rules" ref="formRef">
        <div class="column-box">
            <div class="column-item">
                <div class="title"><span class="label-required">*</span> 公司名称</div>
                <div class="item">
                    <el-form-item prop="company">
                        <el-input class="white" v-model="currentForm.company" placeholder="您入职公司的名称"></el-input>
                    </el-form-item>
                    
                </div>
            </div>
            <div class="column-item">
                <div class="title"><span class="label-required">*</span> 职位名称</div>
                <div>
                    <el-form-item prop="position">
                        <el-input class="white" v-model="currentForm.position" placeholder="您的职位名称"></el-input>
                    </el-form-item>
                    
                    <!-- <el-select class="white" v-model="currentForm.job" placeholder="您入职公司的名称"></el-select> -->
                </div>
            </div>
            <div class="column-item">
                <div class="title">所属部门</div>
                <div class="item">
                    <el-input class="white" v-model="currentForm.department" placeholder="您所在的部门"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title"><span class="label-required">*</span> 在职时间</div>
                <div class="item">
                    <el-form-item prop="startDate">
                        <el-date-picker :disabled-date="disabledDate" class="white" v-model="currentForm.startDate" @change="changeStartTime" style="width: 100%;height: 52px;"
                                    type="month" value-format="YYYY-MM" placeholder="选择入职时间" />                        
                    </el-form-item>

                   
                    <!-- <el-select class="white" v-model="currentForm.startTime" placeholder="选择入职时间">
                        <el-option></el-option>
                    </el-select> -->
                    <span>至</span>
                    <el-form-item prop="endDate">
                            <el-date-picker 
                            :popper-options="{
                                placement: 'bottom',
                                modifiers: [
                                    {
                                        name: 'offset',
                                        options: {
                                            offset: [0, 0] // [水平, 垂直]
                                        }
                                    }
                                ]
                            }"
                        v-model="currentForm.endDate" 
                        class="white" 
                        :disabled-date="disabledDate"
                        style="width: 100%; height: 52px;"
                        type="month"
                        popper-class="my-date-picker"
                        :placeholder="currentForm.isUntilNow ? '至今' : '请选择离职日期'"
                        :class="{'utilActive':currentForm.isUntilNow==true}"
                        :format="currentForm?.isUntilNow ? '至今' : 'YYYY-MM'"
                        value-format="YYYY-MM"
                        :teleported="false"
                        :shortcuts="dateShortcuts" 
                        @change="handleEndDateChange"
                        ref="endDatePickerRef"
                    />
                        
                        <div v-if="currentForm.isUntilNow" class="mask-layer" @click="resetEndDate">
                    
                        </div>                        
                    </el-form-item>

                    <!-- <el-date-picker class="white" v-model="currentForm.endDate" @change="changeLastTime" style="width: 100%;height: 52px;"
                    type="date" value-format="YYYY-MM-DD" placeholder="选择离职时间" /> -->
                    <!-- <el-select class="white" v-model="currentForm.lastTime" placeholder="选择离职时间">
                        <el-option></el-option>
                    </el-select> -->
                </div>
            </div>
            <div class="column-item" style="grid-column: 3 / 1;">
                <div class="title"><span class="label-required">*</span> 工作内容</div>
                <div class="item">
                    <el-form-item style="width:100%" prop="description">
                        <TextareaBox v-model="currentForm.description" :max-len="3000"
                            :placeholder="'1.为老客户在线解决异议问题，维护更新客户信息\n2.通知高客参加活动及活动礼品领取登记\n3.为公司养老、医养业务板块发展新客户'">
                        </TextareaBox>                        
                    </el-form-item>

                </div>
            </div>
            <div class="column-item" style="grid-column: 3 / 1;">
                <div class="title">工作业绩(选填)</div>
                <div class="item">
                    <TextareaBox v-model="currentForm.achievements" :max-len="1000"
                        :placeholder="'展现完整、有吸引力的业绩，吸引更多的老板的关注\n如：\n1.取得的成绩\n2.实现的突破\n3.获得的表彰'"></TextareaBox>
                </div>
            </div>
        </div>
    </el-form>
        <div class="sub-box">
            <div class="noneMe">
                <input v-model="isHidden" type="checkbox" @change="changeBox" class="golden">
                <span>对该公司隐藏我的信息</span>
            </div>
            <div class="btnBox">
                <div class="btn" @click="cancel">取消</div>
                <div class="btn sub" @click="submit">保存</div>
            </div>
        </div>
    </div>
     <!-- 二次确认弹窗 -->
    <SecondConfirm v-model="confirmModel" @success="startEdit = false"></SecondConfirm>
    <SecondConfirmDel v-model="confirmModel1" @success="submitDel()"></SecondConfirmDel>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, computed, reactive, watch, toRefs } from 'vue'
import deepEqual from './general/deepequal'
import SecondConfirm from './SecondConfirm.vue'
import SecondConfirmDel from './SecondConfirmDel.vue'
import { addPositionItemAPI } from '@/apis/position';
import axios from 'axios';
import { delProjectExperiences } from '@/apis/user';
const emit = defineEmits(['currentForm', 'idd', 'status'])
const formRef = ref()
const props = defineProps(['id', 'jobExperienceList'])
const form = defineModel()
const startEdit = ref(false)
const confirmModel =ref(false)
const confirmModel1 =ref(false)
const beforForm = ref({})
const isHidden = ref(false)
const status = ref([])
const idd = ref(0)

// 使用 computed 确保响应式更新
const jobExperienceList = computed(() => {
    return props.jobExperienceList || []
})
console.log('jobExperienceList', jobExperienceList)
//禁用日期
const disabledDate = (time) => {
  return time.getTime() > Date.now()
}

// 检查工作经历列表是否为空
watch(() => props.jobExperienceList, (newVal) => {
    if(!newVal || (Array.isArray(newVal) && newVal.length <= 0)){
        emit("status", 1)
    } else {
        emit("status", 0)
    }
}, { immediate: true })
const currentForm = ref({
    id: undefined,
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    department: '',
    description: '',
    achievements: '',
    isUntilNow:false,
    isHideCurrentCompany:0
})
const clear = () => {
    currentForm.value = {
        id: undefined,
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        department: '',
        description: '',
        achievements: '',
        isUntilNow:false,
        isHideCurrentCompany:0
    }
    beforForm.value = {
        id: undefined,
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        department: '',
        description: '',
        achievements: '',
        isUntilNow:false,
        isHideCurrentCompany:0
    }
}

const rules = reactive({
    company: [
        { required: true, message: '请输入公司名称', trigger: 'blur' }
    ],
    position: [
        { required: true, message: '请输入职位名称', trigger: 'blur' }
    ],
    startDate: [
        { required: true, message: '请输入入职时间', trigger: 'change' }
    ],
    endDate: [
        // 修改为自定义验证器，排除 null 值
        { 
            validator: (rule, value, callback) => {
                // 如果是“至今”状态，跳过验证
                if (currentForm.value.isUntilNow) {
                    callback()
                    return
                }
                
                // 如果值是 null，也跳过验证（编辑时从后端拿的数据）
                if (value === null) {
                    callback()
                    return
                }

                // 如果项目结束时间大于开始时间
                if (value && currentForm.value.startDate && value > currentForm.value.startDate ) {
                    callback()
                    return
                }
                
                // 否则需要验证：空字符串才报错
                if (value === '') {
                    callback(new Error('请选择离职时间'))
                    return
                }

          // 验证离职时间不能早于入职时间
            const startDate = currentForm.value.startDate
            if (startDate && value < startDate) {
                callback(new Error('离职日期不能早于入职日期'))
                return
            }
            }, 
            trigger: 'change' 
        }
    ],
    description: [
        { required: true, message: '请输入工作内容', trigger: 'blur' },
        { 
            min: 20, 
            message: '工作内容长度不能少于20个字符', 
            trigger: 'blur' 
        },
        { 
            max: 2000, 
            message: '工作内容长度不能超过2000个字符', 
            trigger: 'blur' 
        },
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

const dateShortcuts = [
  {
    text: '至今',
    onClick: (picker) => {
      // 获取当前日期
      const today = new Date()
      const year = today.getFullYear()
      const month = String(today.getMonth() + 1).padStart(2, '0')
      const date = String(today.getDate()).padStart(2, '0')
      const todayStr = `${year}-${month}-${date}`
      
      // 设置实际值
      currentForm.value.endDate = ''
      currentForm.value.endDates = ''
      currentForm.value.isUntilNow = true
      
      // 通知选择器
      picker.emit('pick', null)
      
      // 清除校验
      formRef.value?.clearValidate('endDate')

    // 触发 change 事件，让验证器知道状态变了
    setTimeout(() => {
        formRef.value?.validateField('endDate')
      }, 100)
    },
  },
]

const handleEndDateChange = (val) => {
    console.log("今天",val)
  if (val) {
    currentForm.value.isUntilNow = false
  }
}

// ✅ 新增：通用日期格式化方法，防止null报错，统一处理年月显示
const formatMonth = (dateStr) => {
  if (!dateStr) return ''
  return dateStr.substring(0,7)
}

// 获取显示的文本
const getDisplayText = () => {
  if (currentForm.value.isUntilNow) {
    return '至今'
  }
  return currentForm.value.endDate || ''
}

const resetEndDate = () => {
    currentForm.value.isUntilNow = false;
    // 自动打开面板让用户重新选
    endDatePickerRef.value?.focus();
};


// const formatDate = (date) => {
//     return currentForm.value.isUntilNow ? '至今' : (date || '')
// }


const addJobExperience = () => {
    clear()
    startEdit.value = true
    // 滚动到编辑框位置，确保编辑框可见
    setTimeout(() => {
        const editBox = document.getElementById(`editBox-${props.id}`)
        if (editBox) {
            editBox.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' })
        }
    }, 100)
}
const changeJobExperience = (item) => {
    console.log('ittem', item)
    beforForm.value = item
    currentForm.value = JSON.parse(JSON.stringify(item))
    if(currentForm.value.endDate==''){
        currentForm.value.isUntilNow = true
    }
    console.log('今', currentForm, currentForm.value.endDate, currentForm.value.isUntilNow)
    startEdit.value = true
    // 滚动到编辑框位置，确保编辑框可见
    setTimeout(() => {
        const editBox = document.getElementById(`editBox-${props.id}`)
        if (editBox) {
            editBox.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' })
        }
    }, 100)
}
const delJobExperience = (item) => {
    idd.value = item.id
    confirmModel1.value = true
}
const submitDel = () => {
    emit("idd", idd.value)
}
//是否对公司隐藏我的信息
const changeBox = (e) => {
    if(isHidden.value==true){
        currentForm.value.isHideCurrentCompany = 1
    }else{
        currentForm.value.isHideCurrentCompany = 0
    }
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

const changeStartTime = (e) =>{
    const formattedDate = e.replace(/=/g, '-');
    currentForm.value.startDate = formattedDate
}

const changeLastTime = (e) =>{
    const formattedDate = e.replace(/=/g, '-');
    currentForm.value.endDate = formattedDate
}

const submit = async() => {
    currentForm.value.endDate==null ? currentForm.value.endDate='':currentForm.value.endDate
    console.log('currentForm', currentForm)
    
    // if(currentForm.value.endDate !="" && currentForm.value.startDate==""){
    //         ElMessage.error("入职日期不能为空")
    //         return
    // }    
    // if(currentForm.value.endDate !='' && currentForm.value.endDate < currentForm.value.startDate){
    //         ElMessage.error("离职日期不能早于入职日期")
    //         return
    // }
   // getMockJobList()
   await validateForm()
    emit("currentForm", currentForm)
    clear()
    startEdit.value = false

}

</script>

<style lang="scss" scoped>
    :deep(.column-item .option-item .item) {
        position: relative !important;
    }
    :deep(.el-input.white.utilActive  .el-input__inner) {
        &::placeholder {
            color:#000 !important;
        }
        &::-webkit-input-placeholder {
            color: #000 !important;
        }
        &::-moz-placeholder {
            color: #000 !important;
            opacity: 1;
        }
        &:-ms-input-placeholder {
            color: #000 !important;
        }
    }
/* 强制显示面板底部 */
:deep(.my-date-picker) {
    .el-date-picker.has-sidebar{
        width:340px !important
    }
    
    .el-picker-panel__body {       
        margin-left: 0 !important; 
        margin-bottom: 40px; 
        border-bottom: 1px solid #e4e7ed; /* 分割线 */
    }

    /* 2. 劫持 sidebar (原本是侧边栏)，把它变到底部 */
    .el-picker-panel__sidebar {
        width: 100% !important;     /* 宽度铺满 */
        position: absolute;         /* 绝对定位 */
        bottom: 0;                  /* 固定到底部 */
        left: 0;
        top: auto;                  /* 取消顶部定位 */
        height: 44px;               /* 按钮高度 */
        padding: 0;                 /* 去掉内边距 */
        background-color: #fff;
        border-right: none;         /* 去掉侧边栏默认的右边框 */
        z-index: 10;
        
        /* 让内部按钮居中 */
        display: flex;
        justify-content: center;
        align-items: center;
    }

    /* 3. 修改“至今”按钮的样式 */
    .el-picker-panel__shortcut {
        display: block;
        width: 100%;
        height: 100%;
        line-height: 44px;          /* 垂直居中 */
        padding: 0;                 /* 重置 padding */
        text-align: center;
        color: #409EFF;             /* BOSS 风格青绿色 */
        font-size: 15px;
        font-weight: 500;
        
        &:hover {
            color: #409EFF;         /* 保持文字颜色 */
            background-color: #f5f7fa; /* 悬浮背景色 */
        }
    }

}

.label-required {
    color: #f56c6c;
  }
  
.custom-footer {
    width: 100%;
    .until-now-btn {
        width: 100%;
        height: 44px;
        line-height: 44px;
        text-align: center;
        cursor: pointer;
        color: #409EFF; /* BOSS典型的青绿色，你可以改回你的金色 */
        font-weight: 500;
        transition: background 0.2s;

        &:hover {
            background-color: #f5f7fa;
        }
    }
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
            right: 16px;
            transform: translateY(-50%);
            opacity: 0;
            font-size: 14px;
            padding: 4px 16px;
            background: #f2f2f2;
            border-radius: 28px;

            span {
                color: #000000;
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
      
        font-size: 16px;
        white-space: pre-wrap;
        word-wrap: break-word;

        .experience-item {
            position: relative;
            padding: 16px 16px;
            border-radius: 6px;
            display: flex;
            flex-direction: column;

            &:hover {
                background-color: #f2f2f2;

                .edit {
                    opacity: 1;
                }

                .time {
                    display: none;
                }
            }

            .edit {
                position: absolute;
                display: flex;
                gap: 16px;
                top: 16px;
                right: 16px;
                opacity: 0;

                .btn {
                    font-size: 14px;
                    padding: 4px 16px;
                    background: #e0e0e0;
                    border-radius: 28px;

                    span {
                        color: #000000;
                    }
                }
            }

            .title {
                position: relative;
                display: flex;
                padding-left: 10px;
                margin-bottom: 8px;
                justify-content: space-between;
                align-items: center;

                &::before {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 0;
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    transform: translateY(-50%);
                    background-image: var(--background-golden);
                }

                .job-name {
                    display: flex;
                    gap: 40px;
                    font-weight: 800;
                    font-size: 18px;
                }

                .time {
                    font-size: 16px;
                    color: #666666;
                }
            }

            .detail {
                font-size: 16px;
                color: #000000;
                line-height: 32px;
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

.editBox {
    position: relative;
    z-index: 10;
    border-radius: 20px;
    padding: 16px;
    background-color: #f8f8f8;
    margin-top: 24px;

    .column-box {
        display: grid;
     /*   grid-template-columns: 1fr 1fr;*/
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
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    height: 52px;
                    background: #f2f2f2;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;

                    &.select {
                        background-image: var(--background-lightGolden2);

                        span {
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                            -webkit-background-clip: text;
                        }
                    }
                }
            }
        }
    }

    .sub-box {
        display: flex;
        justify-content: space-between;
        gap: 24px;

        .noneMe {
            padding-left: 5px;
            display: flex;
            gap: 3px;
            align-items: center;

            span {
                font-size: 16px;
            }
        }

        .btnBox {
            display: flex;
            justify-content: center;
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
}
</style>