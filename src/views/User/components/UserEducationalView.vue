<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>教育经历</h3>
            <div class="edit" @click="addEducational">
                <img src="@/assets/images/添加 icon@2x.png"
                    style="height: 12px;vertical-align: middle;margin-right: 2px;">
                <span>添加</span>
            </div>
        </div>
        <div class="item" v-if="educationalLists.length>0">
            <div class="school-item" v-for="(item, index) in educationalLists" :key="index">
                <div class="school-info">
                    <!-- <img :src="item.universityLogoUrl || defaultLogoUrl" class="avatar" 
                         @error="handleImageError"> -->
                    <div class="info-box">
                        <div class="top">
                            <h3>{{ item.university }}</h3>
                            <span>
                               <span v-if="item.enrollmentDate">{{ item.enrollmentDate.substring(0,7) }}</span>  至 
                                <span v-if="item.graduationDate">{{ item.graduationDate.substring(0,7) }}</span> </span>
                        </div>
                        <div class="sub">
                            <span>{{ item.major }}</span>
                            <span>{{ item.educationLevel }}</span>
                        </div>
                    </div>
                </div>
                <div class="experience-box">
                    <h3 style="font-size: 16px;">培训与核心经验</h3>
                    <span>{{ item.campusExperience }}</span>
                </div>
                <div class="edit">
                    <div class="btn" @click="changeEducational(item)">
                        <img src="@/assets/images/编辑 icon@2x.png"
                            style="height: 12px;vertical-align: middle;margin-right: 2px;">
                        <span>编辑</span>
                    </div>
                    <div class="btn" @click="delEducational(item)">
                        <span>删除</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="item" v-else>尚未填写</div>
    </div>
    <div v-show="startEdit" class="editBox">
        <h3  v-if="currentForm.id>0">修改教育经历</h3>
        <h3 v-else>添加教育经历</h3>
        <div >
            <el-form class="column-box" :model="currentForm" :rules="rules" ref="formRef">
                <div class="column-item">
                    <div class="title">学校名称</div>
                    <el-form-item prop="university">
                        <div class="item">
                            <el-autocomplete
                                class="white"
                                v-model="currentForm.university"
                                :fetch-suggestions="searchUniversities"
                                :trigger-on-focus="false"
                                placeholder="例如: 清华大学"
                                @select="handleUniversitySelect"
                                style="width: 100%"
                                clearable
                            >
                                <template #default="{ item }">
                                    <div class="university-option">
                                        <img v-if="item.logoUrl" :src="item.logoUrl" class="university-logo" />
                                        <span>{{ item.universityName }}</span>
                                    </div>
                                </template>
                            </el-autocomplete>
                        </div>                        
                    </el-form-item>

                </div>
                <div class="column-item">
                    <div class="title">学历</div>
                    <div class="item">
                        <el-select class="white" v-model="currentForm.educationLevel">
                            <el-option v-for="(item, index) in educationLevel" :key="index" :value="item.value">{{item.value}}</el-option>
                        </el-select>
                        <!-- <el-select class="white" v-model="currentForm.academic" placeholder="选择学历"></el-select> -->
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">专业</div>
                    <el-form-item prop="major">
                            <div class="item">
                                <el-input class="white" v-model="currentForm.major" placeholder="例如：数字媒体艺术"></el-input>
                                <!-- <el-select class="white" v-model="currentForm.major" placeholder="例如：数字媒体艺术"></el-select> -->
                            </div>                        
                    </el-form-item>

                </div>
                <div class="column-item">
                    <div class="title">时间段</div>
                    <div class="item">
                        <el-date-picker class="white" v-model="currentForm.enrollmentDate" @change="changeStartTime" style="width: 100%;height: 52px;"
                        type="month" :disabled-date="disabledDate" value-format="YYYY-MM-DD" placeholder="选择年月" />
                        <!-- <el-select class="white" v-model="currentForm.startTime" placeholder="选择年份"></el-select> -->
                        <span>至</span>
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
                    v-model="currentForm.graduationDate" 
                    class="white" 
                    :disabled-date="disabledDate"
                    style="width: 100%; height: 52px;"
                    type="month"
                    popper-class="my-date-picker"
                    :placeholder="currentForm.isUntilNow ? '至今' : '选择年月'"
                    :class="{'utilActive':currentForm.isUntilNow==true}"
                    :format="form?.isUntilNow ? '至今' : 'YYYY-MM'"
                    value-format="YYYY-MM-DD"
                    :teleported="false"
                    :shortcuts="dateShortcuts" 
                    @change="handleEndDateChange"
                    ref="endDatePickerRef"
                />
                    
                    <div v-if="form.isUntilNow" class="mask-layer" @click="resetEndDate">
                   
                    </div>
                        <!-- <el-date-picker class="white" v-model="currentForm.graduationDate" @change="changeLastTime" style="width: 100%;height: 52px;"
                        type="date" value-format="YYYY-MM-DD" placeholder="选择年月" /> -->
                        <!-- <el-select class="white" v-model="currentForm.lastTime" placeholder="选择年份"></el-select> -->
                    </div>
                </div>
                <div class="column-item" style="grid-column: 3 / 1;">
                    <div class="title">培训与核心经验(选填)</div>
                    <div class="item">
                        <TextareaBox v-model="currentForm.campusExperience" :max-len="3000"
                            :placeholder="'1.在校获得的荣誉...\n2.所学的主要课程...\n3.在校担任的职位...'" :show-ai="true">
                        </TextareaBox>
                    </div>
                </div>                
            </el-form>

        </div>
        <div class="sub-box">
            <div class="noneMe"></div>
            <div class="btnBox">
                <div class="btn" @click="cancel">取消</div>
                <div class="btn sub" @click="submit">保存</div>
            </div>
        </div>
    </div>
    <!-- 二次确认弹窗 -->
    <SecondConfirm v-model="confirmModel" @success="startEdit = false"></SecondConfirm>
    <SecondConfirmDel v-model="confirmModel3" @success="submitDel()"></SecondConfirmDel>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, computed, reactive } from 'vue'
import deepEqual from './general/deepequal'
import SecondConfirm from './SecondConfirm.vue'
import SecondConfirmDel from './SecondConfirmDel.vue'
import { searchUniversities as searchUniversitiesAPI } from '@/apis/university'

const emit = defineEmits(['update', 'currentForm', 'status'])
const props = defineProps(['id', 'educationalLists'])
const form = defineModel()
const formRef = ref()
const startEdit = ref(false)
const confirmModel = ref(false)
const confirmModel3 = ref(false)
const idd = ref(0)
const obj = ref({})

if(props.projectExperienceList){
  if(props.projectExperienceList.length<=0 ){
    emit("status", 1)
}  
}

//禁用日期
const disabledDate = (time) => {
  return time.getTime() > Date.now()
}

const beforForm = ref({})
const currentForm = ref({
    id: undefined,
    university: '',
    universityLogoUrl: '',
    educationLevel: '',
    major: '',
    graduationDate: '',
    enrollmentDate: '',
    isUntilNow:false,
    campusExperience: ''
})
const clear = () => {
    currentForm.value = {
        id: undefined,
        university: '',
        universityLogoUrl: '',
        educationLevel: '',
        major: '',
        graduationDate: '',
        enrollmentDate: '',
        isUntilNow:false,
        campusExperience: ''
    }
    beforForm.value = {
        id: undefined,
        university: '',
        universityLogoUrl: '',
        educationLevel: '',
        major: '',
        graduationDate: '',
        enrollmentDate: '',
        isUntilNow:false,
        campusExperience: ''
    }
}

const rules = reactive({
    university: [
        { required: true, message: '请输入学校名称', trigger: 'blur' }
    ],
    major: [
        { required: true, message: '请输入专业名称', trigger: 'blur' }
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
      currentForm.value.graduationDate = '至今'
      currentForm.value.graduationDates = todayStr
      currentForm.value.isUntilNow = true
      
      // 通知选择器
      picker.emit('pick', null)
      
      // 清除校验
      formRef.value?.clearValidate('endDate')
    },
  },
]

const handleEndDateChange = (val) => {
  if (val) {
    currentForm.value.isUntilNow = false
  }
}

// 获取显示的文本
const getDisplayText = () => {
  if (currentForm.value.isUntilNow) {
    return '至今'
  }
  return currentForm.value.graduationDate || ''
}

const resetEndDate = () => {
    currentForm.value.isUntilNow = false;
    // 自动打开面板让用户重新选
    endDatePickerRef.value?.focus();
};

const addEducational = () => {
    clear()
    startEdit.value = true
}
const changeEducational = (item) => {
    beforForm.value = item
    currentForm.value = JSON.parse(JSON.stringify(item))
    startEdit.value = true
}
const delEducational = (item) => {
    console.log('itemm', item)
    obj.value = item
    confirmModel3.value = true
  //  form.value = form.value.filter((i) => i.id !== item.id)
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
    currentForm.value.enrollmentDate = formattedDate
   
}

const changeLastTime = (e) =>{
    const formattedDate = e.replace(/=/g, '-');
    currentForm.value.graduationDate = formattedDate
}
const submit = async() => {
    if(currentForm.value.graduationDate==null && currentForm.value.graduationDates){
        currentForm.value.graduationDate = currentForm.value.graduationDates
    }
    await validateForm()
    emit("currentForm", currentForm)

    clear()
    startEdit.value = false
}

const submitDel = () => {
    emit("idd", obj.value)
}

// 搜索学校
let searchTimer = null
const searchUniversities = async (queryString, cb) => {
    if (!queryString || queryString.trim().length < 1) {
        cb([])
        return
    }
    
    // 防抖处理
    if (searchTimer) {
        clearTimeout(searchTimer)
    }
    
    searchTimer = setTimeout(async () => {
        try {
            const res = await searchUniversitiesAPI(queryString.trim(), 20)
            if (res && res.data && Array.isArray(res.data)) {
                const options = res.data.map(uni => ({
                    value: uni.universityName,
                    universityName: uni.universityName,
                    logoUrl: uni.logoUrl,
                    ...uni
                }))
                cb(options)
            } else {
                cb([])
            }
        } catch (error) {
            console.error('搜索学校失败:', error)
            cb([])
        }
    }, 300)
}

// 选择学校
const handleUniversitySelect = (item) => {
    currentForm.value.university = item.universityName
    currentForm.value.universityLogoUrl = item.logoUrl || ''
}

// 图片加载失败处理
const handleImageError = (event) => {
    // 如果图片加载失败，使用默认图片
    event.target.src = defaultLogoUrl
    event.target.onerror = null // 防止无限循环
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
        gap: 0px;
        font-size: 16px;
        white-space: pre-wrap;
        word-wrap: break-word;

        .school-item {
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

            .school-info {
                display: flex;
                gap: 8px;
                margin-bottom: 16px;

                img.avatar {
                    width: 68;
                    height: 68px;
                }

                .info-box {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;

                    .top {
                        display: flex;
                        align-items: center;
                        gap: 16px;

                        h3 {
                            font-size: 20px;
                        }

                        span {
                            font-size: 16px;
                            color: #666666;
                        }
                    }

                    .sub {
                        display: flex;
                        font-size: 16px;
                        color: #666666;
                        gap: 16px;
                    }
                }
            }

            .experience-box {
                display: flex;
                flex-direction: column;
                gap: 8px;

                h3 {
                    font-size: 18px;
                }

                span {
                    font-size: 16px;
                }
            }
        }
    }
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

.university-option {
    display: flex;
    align-items: center;
    gap: 8px;
    
    .university-logo {
        width: 24px;
        height: 24px;
        object-fit: contain;
        border-radius: 4px;
    }
}
</style>