<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>教育经历 3/6</h3>
                <div class="line-box">
                    <span style="width: calc(16.6% * 3)"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title">你的学历是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="educationInfoDTOs.educationLevel">
                            <el-select class="dark" :class="{'eduActive' : edu != null}" v-model="form.educationInfoDTOs.educationLevel" placeholder="选择学历及学历类型" @change="changeEdu">
                                <el-option v-for="(item, index) in educationLevel" :key="index" :value="item.value">{{item.value}}</el-option>
                            </el-select>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">你毕业于</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="educationInfoDTOs.university">
                            <el-select class="dark" filterable remote v-model="form.educationInfoDTOs.university" :filter-method="handleFilter" placeholder="请输入学校名称">
                                <el-option v-for="(item, index) in universityList" :key="index" :value="item.universityName">{{item.universityName}}</el-option>
                            </el-select>
                            <!-- <el-input filterable class="dark" v-model="form.educationInfoDTOs.university"
                                placeholder="输入学校名称，如：北京大学"></el-input> -->
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">你的专业</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="educationInfoDTOs.major">
                            <el-input class="dark" v-model="form.educationInfoDTOs.major" placeholder="输入或选择你的专业"></el-input>
                        </el-form-item>
                    </div>
                </div>
           
                <div class="column-item">
                    <div class="title">学习时间(选填)</div>
                    <div class="option-item" style="gap: 8px;">
                        <el-form-item class="item" prop="">
                            <el-date-picker :disabled-date="disabledDate" v-model="form.educationInfoDTOs.enrollmentDate" class="dark" style="width: 100%;height: 52px;"
                                type="month" placeholder="选择入校时间"  value-format="YYYY-MM-DD" @change="changeEnrollmentDate"  />
                        </el-form-item>
                        <span style="margin-top: 10px;">至</span>
                        <el-form-item class="item"  prop="">
                            <!-- <el-date-picker 
                            :popper-options="{
                                placement: 'bottom',
                                modifiers: [
                                    {
                                        name: 'offset',
                                        options: {
                                            offset: [182, -316] // [水平, 垂直]
                                        }
                                    }
                                ]
                            }"
                        v-model="form.educationInfoDTOs.graduationDate" 
                        class="dark" 
                        style="width: 100%; height: 52px;"
                        type="month"
                        popper-class="my-date-picker"
                        :placeholder="form.isUntilNow ? '至今' : '选择离校时间'"
                        :disabled-date="disabledDate"
                        :class="{'utilActive':form.isUntilNow==true}"
                        :format="form?.isUntilNow ? '至今' : 'YYYY-MM'"
                        value-format="YYYY-MM-DD"
                        :teleported="false"
                        :shortcuts="dateShortcuts" 
                        @change="handleEndDateChange"
                        ref="endDatePickerRef"
                    />
                        
                        <div v-if="form.isUntilNow" class="mask-layer" @click="resetEndDate"></div> -->
                            <el-date-picker v-model="form.educationInfoDTOs.graduationDate" class="dark" style="width: 100%;height: 52px;"
                                type="month" placeholder="选择毕业时间" value-format="YYYY-MM-DD" @change="changeGraduationDate" />
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">培训与核心经验（选填）</div>
                    <div class="option-item">
                        <div class="item">
                            <div class="textBox" v-if="form">
                                <div class="tip">
                                    <div class="len">
                                        <span>{{ form.educationInfoDTOs.campusExperience.length }}</span><span class="max">{{ maxLen }}</span>
                                    </div>
                                </div>
                                <textarea placeholder="填写重要培训经历与您的核心职位经验更好展示自己" v-model="form.educationInfoDTOs.campusExperience"
                                    class="textCtx"></textarea>
                            </div>
                        </div>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <div class="btn" @click="step = 3">上一步</div>
                <div class="btn next" @click="next">下一步</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, computed } from 'vue'
import { searchUniversities, getUniwersities } from '@/apis/university'

const form = defineModel()
const universityList = ref([])
const step = defineModel('step')
const formRef = ref()
const edu = ref(null)

//禁用日期
const disabledDate = (time) => {
  return time.getTime() > Date.now()
}

// 限制工作内容最大输入长度
const maxLen = ref(5000)
watch(() => {
    // 完全安全的链式访问
    return form.value?.educationInfoDTOs?.campusExperience || ''
}, (newVal) => {
    // 确保 newVal 是字符串
    if (newVal && newVal.length > maxLen.value) {
        // 安全地设置值
        if (form.value?.educationInfoDTOs) {
            form.value.educationInfoDTOs.campusExperience = newVal.slice(0, maxLen.value)
        }
    }
})
onMounted(() => {
    getUnitiesList()
})

//学历
const changeEdu = (e) => {
    edu.value = e
    console.log('学历', e)
}

const getUnitiesList = async() => {

}

const endDatePickerRef = ref(null)

// 在 script setup 中添加这个常量
// const dateShortcuts = [
//   {
//     text: '至今', // 按钮显示的文字
//     onClick: (picker) => {
//       // 1. 执行你原有的逻辑
//     //  setUntilNow();
//             // 获取当前日期
//             const today = new Date();
//       const year = today.getFullYear();
//       const month = String(today.getMonth() + 1).padStart(2, '0');

    
//       // 格式化为 YYYY-MM
//       const todayStr = `${year}-${month}`;
//           // 设置日期值
//           form.value.workExperiences.endDate = todayStr;

//       // 2. 关键：通知组件“选择”已完成，从而关闭弹窗
//       picker.emit('pick', null); 
//     },
//   },
// ]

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
      form.value.educationInfoDTOs.graduationDate = '至今'
      form.value.educationInfoDTOs.graduationDates = todayStr
      form.value.isUntilNow = true
      
      // 通知选择器
      picker.emit('pick', null)
      
      // 清除校验
      formRef.value?.clearValidate('educationInfoDTOs.graduationDate')
    },
  },
]

const handleEndDateChange = (val) => {

  if (val) {
    form.value.isUntilNow = false
  }
}

// 获取显示的文本
const getDisplayText = () => {
  if (form.value.isUntilNow) {
    return '至今'
  }
  return form.value.workExperiences.endDate || ''
}

const formatDate = (date) => {
    return form.value.isUntilNow ? '至今' : (date || '')
}

const resetEndDate = () => {
    form.value.isUntilNow = false;
    // 自动打开面板让用户重新选
    endDatePickerRef.value?.focus();
}

const handleFilter = async(e) => {
   if(e){
        const res = await getUniwersities(e)
        universityList.value = res.data
   }

   
    
}

// 表单校验
const rules = reactive({
    "educationInfoDTOs.educationLevel": [
        { required: true, message: '请选择学历', trigger: 'change' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'change'
        }
    ],
    "educationInfoDTOs.university": [
        { required: true, message: '请输入毕业院校', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
    "educationInfoDTOs.major": [
        { required: true, message: '请输入你的专业', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ]
})
const educationLevel = reactive({
    0:{
        key:1,
        value:"高中及以下"
    },
    1:{
        key:2,
        value:"大专"
    },
    2:{
        key:3,
        value:"本科"
    },
    3:{
        key:4,
        value:"硕士"
    },    
    4:{
        key:5,
        value:"博士"
    },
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

const changeEnrollmentDate = (e)=>{
    console.log("ee", e)
    const formattedDate = e.replace(/=/g, '-');
    console.log("frmm", form)
    form.value.educationInfoDTOs.enrollmentDate = formattedDate
    console.log("入校日期", form)
}
const changeGraduationDate = (e)=>{
    console.log("eee", e)
    const formattedDate1 = e.replace(/=/g, '-');
    form.value.educationInfoDTOs.graduationDate = formattedDate1
    console.log("毕业日期", form)
}

const next = async () => {

    if(form.value.educationInfoDTOs.graduationDate== null && form.value.educationInfoDTOs.graduationDates){
       form.value.educationInfoDTOs.graduationDate = form.value.educationInfoDTOs.graduationDates
    }    
    console.log('至今', form)
    // await validateForm()
    step.value = 5
}
</script>

<style lang="scss" scoped>
    :deep(.column-item .option-item .item) {
        position: relative !important;
    }
    :deep(.el-date-picker.dark.is-until-now .el-input__inner) {
        color: var(--el-input-text-color,var(--el-text-color-regular)) !important;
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

/* 遮罩层：当“至今”激活时，点击输入框区域可以恢复选择状态 */
.mask-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10;
    cursor: pointer;
}
.until-now-text {
    color: #606266; /* 字体颜色 */
    font-size: 14px;
}

/* 设置 el-input 和 el-select 的通用样式 */
:deep(.el-input.dark .el-input__inner), 
:deep(.el-select.dark .el-input__inner) {
    color: var(--el-input-text-color,var(--el-text-color-regular)) !important; /* 主要修改：添加这行 */
    
 /*   &::placeholder {
       color: #a8abb2 !important;
    }*/
}


/* 单独设置 el-select 的选中项颜色 */
/*:deep(.el-select.dark .el-select__selected-item) {
    color: #000 !important;
}*/

/* 确保选中后的文字颜色为黑色 */
:deep(.el-select.dark.eduActive .el-select__selection span) {
    color: var(--el-input-text-color,var(--el-text-color-regular)) !important;
}
:deep(.el-input.dark.utilActive  .el-input__inner) {
    &::placeholder {
        color: var(--el-input-text-color,var(--el-text-color-regular)) !important;
    }
    &::-webkit-input-placeholder {
        color: var(--el-input-text-color,var(--el-text-color-regular)) !important;
    }
    &::-moz-placeholder {
        color: var(--el-input-text-color,var(--el-text-color-regular)) !important;
        opacity: 1;
    }
    &:-ms-input-placeholder {
        color: var(--el-input-text-color,var(--el-text-color-regular)) !important;
    }
}

/* 未选中时显示 placeholder 的灰色 */
/*:deep(.el-select.dark:not(.is-selected) .el-input__inner) {
    color: #a8abb2;
}*/

/* 选中后显示黑色 */
/*:deep(.el-select.dark.is-selected .el-input__inner) {
    color: #000;
}*/

/* 始终设置输入框文字为黑色 */
/*:deep(.el-select.dark .el-input__inner) {
    color: #000 !important;
}*/

/* placeholder 单独处理 */
/*:deep(.el-select.dark .el-input__inner::placeholder) {
    color: #a8abb2 !important;
}*/

/* 确保选中项也是黑色 */
/*:deep(.el-select.dark .el-select__selected-item) {
    color: #000 !important;
}*/

/* 确保 placeholder 样式 */
/*:deep(.el-select.dark .el-input__inner::placeholder) {
    color: #a8abb2 !important;
}


:deep(.el-input.dark .el-input__inner), :deep(.el-select.dark .el-input__inner) {
    &::placeholder {
       color: #a8abb2 !important;
    }

}

:deep(.el-select.dark:not(.is-selected) .el-select__placeholder) {
    color: #a8abb2 !important;
}*/

/* 确保选中后的文字颜色为黑色 */
/*:deep(.el-select.dark .el-select__selection span) {
    color: #000 !important;
}

:deep(.el-select.dark .el-select__placeholder) {
    color: #a8abb2 !important;
}

:deep(.el-select.dark .el-select__placeholder.is-transparent) {
    color: #a8abb2 !important;
    opacity: 1 !important;
}*/

    :deep(.el-picker-panel__footer) {
        display: block !important; 
        padding: 0 !important; /* 去掉默认边距 */
        border-top: 1px solid #f0f0f0;
    }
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
