<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>工作经历 2/6</h3>
                <div class="line-box">
                    <span style="width: calc(16.6% * 2)"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title">你最近工作的职位是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="workExperiences.position">
                            <el-input class="dark" v-model="form.workExperiences.position" placeholder="请选择工作职位"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">你最近就职的公司是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="workExperiences.company">
                            <el-input class="dark" v-model="form.workExperiences.company" placeholder="请输入公司名称"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">在职时间</div>
                    <div class="option-item" style="gap: 8px;">
                        <el-form-item class="item" prop="workExperiences.startDate">
                            <el-date-picker :disabled-date="disabledDate" v-model="form.workExperiences.startDate" class="dark" style="width: 100%;height: 52px;"
                                type="month" placeholder="请选择入职日期"  value-format="YYYY-MM-DD"  @change="changeStartDate" />
                        </el-form-item>
                        <span style="margin-top: 10px;">至</span>
                        <el-form-item class="item">
                            <UntilNowMonthPicker
                            v-model="form.workExperiences.endDate"
                          
                            placeholder="请选择离职日期"
                          /> 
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
                            v-model="form.workExperiences.endDate" 
                            class="dark" 
                            :disabled-date="disabledDate"
                            style="width: 100%; height: 52px;"
                            type="month"
                            popper-class="my-date-picker"
                            :placeholder="form.isUntilNow ? '至今' : '请选择离职日期'"
                            :class="{'utilActive':form.isUntilNow==true}"
                            :format="form?.isUntilNow ? '至今' : 'YYYY-MM'"
                            value-format="YYYY-MM-DD"
                            :teleported="false"
                            :shortcuts="dateShortcuts" 
                            @change="handleEndDateChange"
                            ref="endDatePickerRef"
                        /> -->
                        <!-- <el-date-picker 
                        v-model="form.workExperiences.endDate" 
                        class="dark" 
                        :disabled-date="disabledDate"
                        style="width: 100%; height: 52px;"
                        type="month"
                        popper-class="my-date-picker"
                        :teleported="true"   
                        placement="bottom-start"
                        :placeholder="form.isUntilNow ? '至今' : '请选择离职日期'"
                        :class="{'utilActive':form.isUntilNow==true}"
                        :format="form?.isUntilNow ? '至今' : 'YYYY-MM'"
                        value-format="YYYY-MM-DD"
                        :shortcuts="dateShortcuts" 
                        @change="handleEndDateChange"
                        ref="endDatePickerRef"
                    /> -->
                    
    
                        
                            <div v-if="form.isUntilNow" class="mask-layer" @click="resetEndDate">
                           
                            </div>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">工作内容</div>
                    <div class="option-item">
                        <div class="item">
                            <div class="textBox">
                                <div class="tip">
                                    <div class="len">
                                        <!-- 富文本编辑器 -->
                                        <!-- <MdEditor v-model="form.workExperiences.description" />                                         -->
                                        <span>{{form ? form.workExperiences.description.length : 0}}</span><span class="max">{{ maxLen }}</span>
                                    </div>
                                    <!-- <div class="useAi uselink">Ai帮填</div> -->
                                </div>

                                    <!-- <TinymceEditor
                                    v-model="form.workExperiences.description"
                                    :height="150"
                                    :config="editorConfig"                            
                                    @input="handleContentChange"
                                /> -->

                                <!-- 提交按钮 -->
                               <!-- <button @click="submitArticle" class="submit-btn">提交文章</button> -->
                                <textarea v-if="form" placeholder="请描述你最近参加工作的工作内容..." v-model="form.workExperiences.description"
                                    class="textCtx"></textarea> 
                            </div>
                        </div>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <div class="btn" @click="step = 2">上一步</div>
                <div class="btn next" @click="next">下一步</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import MdEditor from '@/components/MdEditor.vue'
import UntilNowMonthPicker from '@/components/UntilNowMonthPicker.vue'
const form = defineModel()

const step = defineModel('step')
const formRef = ref()

//禁用日期
const disabledDate = (time) => {
  return time.getTime() > Date.now()
}

// 调试方法
const checkEditorState = () => {
  console.log('当前内容:', form.workExperiences.description)
}

// 文章内容（初始值可从接口获取）
const articleContent = ref('<p>请输入文章内容...</p>')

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
      form.value.workExperiences.endDate = '至今'
      form.value.workExperiences.endDates = todayStr
      form.value.isUntilNow = true
      
      // 通知选择器
      picker.emit('pick', null)
      
      // 清除校验
      formRef.value?.clearValidate('workExperiences.endDate')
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

const resetEndDate = () => {
    form.value.isUntilNow = false;
    // 自动打开面板让用户重新选
    endDatePickerRef.value?.focus();
};


const formatDate = (date) => {
    return form.value.isUntilNow ? '至今' : (date || '')
}

// 提交文章（含 XSS 过滤）
const submitArticle = async () => {
  // 关键：提交前过滤 XSS 危险代码（避免注入攻击）
  const safeContent = DOMPurify.sanitize(articleContent.value)

  // 调用后端接口提交（示例）
  try {
    const res = await fetch('/api/article/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: '文章标题',
        content: safeContent // 提交过滤后的内容
      })
    })
    const data = await res.json()
    if (data.code === 200) {
      alert('提交成功！')
    }
  } catch (err) {
    console.error('提交失败', err)
  }
}
// 限制工作内容最大输入长度
const maxLen = ref(5000)
watch(() => form.value?.workExperiences?.description || '', (newVal) => {
    if (newVal.length > maxLen.value) {
        form.value.workExperiences.description = newVal.slice(0, maxLen.value)
    }
})

// 表单校验
const rules = reactive({
    "workExperiences.position": [
        { required: true, message: '请输入工作职位', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
   "workExperiences.company": [
        { required: true, message: '请输入公司名称', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
    "workExperiences.startDate": [
        { required: true, message: '请选择入职日期', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
    // "workExperiences.endDate": [
    //     { required: true, message: '请选择离职日期', trigger: 'blur' },
    //     {
    //         // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
    //         // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
    //         trigger: 'blur'
    //     }
    // ],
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
const changeStartDate = (e)=>{
    const formattedDate = e.replace(/=/g, '-');

    form.value.workExperiences.startDate = formattedDate
   
}
const changeEndDate = (e)=>{
    const formattedDate1 = e.replace(/=/g, '-');
    form.value.workExperiences.endDate = formattedDate1
}
const next = async () => {
    if(form.value.workExperiences.endDate == null && form.value.workExperiences.endDates){
       form.value.workExperiences.endDate = form.value.workExperiences.endDates 
    }
    
    console.log('至今', form)
    // await validateForm()
    step.value = 4
}
</script>

<style lang="scss" scoped>
    :deep(.column-item .option-item .item) {
        position: relative !important;
    }
/* 强制显示面板底部 */
:deep(.my-date-picker) {
    .el-date-picker.has-sidebar{
        width:340px !important
    }
    
    .el-picker-panel__body {       
        margin-left: 0 !important; 
        margin-bottom: 44px !important; 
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

:deep(.el-input.dark .el-input__inner), :deep(.el-select.dark .el-input__inner)  {
    &::placeholder {
       color: #a8abb2 !important;
    }
}

    :deep(.el-picker-panel__footer) {
        display: block !important; 
        padding: 0 !important; /* 去掉默认边距 */
        border-top: 1px solid #f0f0f0;
    }
    
    .custom-until-now-btn {
        width: 100%;
        height: 44px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: var(--el-input-text-color,var(--el-text-color-regular));
        font-size: 16px;
        cursor: pointer;
        background-color: #fff;
        transition: background-color 0.3s;
    
        &:hover {
            background-color: #fdf6ec; /* 悬浮时的浅金色 */
            color: #febc2f; /* 你的品牌金色 */
        }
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
                            height: 150px;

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
            margin-top: 24px;
            gap: 24px;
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
