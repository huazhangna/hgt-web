<template>
    <div class="content-box" ref="baseCtx">
        <div class="w" v-if="userStore.userInfo && ((userStore.userInfo.user?.hasResume == 1) || (userStore.userInfo.hasResume == 1))">
            <div class="nav-menu">
                <div class="title">
                    简历内容
                </div>
                <div class="nav-bar">
                    <a :class="{ item: true, select: selectItem == '_sub' }"
                        @click="jumpTo('_sub')"><span>个人信息</span></a>
                    <a :class="{ item: true, select: selectItem == '_adv' }"
                        @click="jumpTo('_adv')"><span>个人优势</span></a>
                    <a :class="{ item: true, select: selectItem == '_wantJob' }"
                        @click="jumpTo('_wantJob')"><span>期望职位</span></a>
                    <a :class="{ item: true, select: selectItem == '_jobExperience' }"
                        @click="jumpTo('_jobExperience')"><span>工作经历</span></a>
                    <a :class="{ item: true, select: selectItem == '_projectExperience' }"
                        @click="jumpTo('_projectExperience')"><span>项目经历</span></a>
                    <a :class="{ item: true, select: selectItem == '_education' }"
                        @click="jumpTo('_education')"><span>教育经历</span></a>
                    <!-- <a :class="{ item: true, select: selectItem == '_certificate' }"
                        @click="jumpTo('_certificate')"><span>资格证书</span></a>
                    <a :class="{ item: true, select: selectItem == '_custom' }"
                        @click="jumpTo('_custom')"><span>自定义添加</span></a> -->
                </div>
            </div>
            <div class="fill"></div>
            <div class="user-router-box" ref="resumeCtx">
                <div class="user-card">
                    <div class="title">
                        <div class="navText">我的在线简历</div>
                        <div class="tip">
                            <span class="uselink" @click="preview">预览</span>
                            <!-- <span>|</span>
                            <span>导入现有简历</span> -->
                        </div>
                    </div>
                    <div class="content">
                        <UserSubView id="_sub" @update = "update" v-model="userInfo" />
                        <UserAdvView id="_adv" @update = "update" v-model="userAdv" />
                        <UserWantJobView id="_wantJob"  @currentForm="currentForm3" v-model="userWantJob" />
                        <UserJobExperienceView id="_jobExperience" @status="status" @idd="idd" :jobExperienceList="jobExperienceList" @currentForm="currentForm" v-model="jobExperience" />
                        <UserProjectExperienceView id="_projectExperience" @status="status" @idd="idd1" :projectExperienceList="projectExperienceList"  @currentForm="currentForm1" v-model="projectExperience" />
                        <UserEducationalView id="_education"  @status="status" @idd="idd2" :educationalLists="educationalLists" @currentForm="currentForm2" v-model="educationalList" />
                        <!-- <UserCertificateView id="_certificate" v-model="certificateList" />
                        <UserCustomView id="_custom" v-model="userCustomData" /> -->
                    </div>
                </div>
            </div>
            <div class="right-fill"></div>
            <div class="more">
                <AttachedAdd @delResume = 'delResume' v-model="attachList"></AttachedAdd>
                <!-- <PrivacySettings v-model="userInfo"></PrivacySettings> -->
        
                
            </div>
           <FooterView></FooterView> 
        </div>
        <div class="block" style="height:auto" v-else>
            <div class="image">
                <div class="title">
                    <span></span>
                    <span>
                   完善简历后，将为您进行 1对1<br>人岗匹配
                </span> 
                </div>
                
            </div>
            <h1>您尚未创建在线简历</h1>
            <!-- <p>完善简历后，平台合伙人将为您进行1对1入岗匹配</p> -->
            <button @click="openReaume=true" class="createResume">立即创建简历</button>
            <ReaumeDrawer @success="success" v-model="openReaume"></ReaumeDrawer>
        </div>
        
        <ResumeUploadModal 
        @fileChange = "fileChange"
        v-for="(item, index) in modalList" 
        :key="index"
        @close="handleClose(index)"
        v-model="fileList"
      />
        <el-drawer class="roundedDrawer" size="50%" v-model="openDrawer">
            <UserResume></UserResume>
        </el-drawer>
        <promptModel v-model="openModel">
            <template #title>
                <h3 class="tip">温馨提示</h3>
            </template>
            <template #default>
                <div class="delbox">
                    您的简历尚未完成
                    <div class="btnBox">
                  
                        <div class="btn suss" @click="openModel=false">
                            <span>知道了</span>
                        </div>
                    </div>
                </div>
            </template>
        </promptModel>
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, onUnmounted, provide } from 'vue';
import UserSubView from './components/UserSubView.vue';
import UserAdvView from './components/UserAdvView.vue';
import UserWantJobView from './components/UserWantJobView.vue';
import UserJobExperienceView from './components/UserJobExperienceView.vue';
import UserProjectExperienceView from './components/UserProjectExperienceView.vue';
import UserEducationalView from './components/UserEducationalView.vue';
import UserCertificateView from './components/UserCertificateView.vue';
import UserResume from './components/UserResumeDraswer.vue';
import ReaumeDrawer from '@/views/Other/Resume/ReaumeDrawer.vue';
import ResumeUploadModal from './components/ResumeUploadModal.vue';
import promptModel from '@/components/PromptModel_white.vue'
import { GetResumeAPI, UpdateResumeAPI, 
    saveWorkExperiences, getResumeDetail, 
    delWorkExperiences, saveProjectExperiences, 
    getProjectDetail, delProjectExperiences, 
    saveEducationExperiences, getAllEducations,
     delEducation, UpdatePositionAPI, UploadResume,
     GetAttachListAPI} from '@/apis/user'
const state = ref(0)
const openReaume = ref(false)
const openModel = ref(false)
const emit = defineEmits(['jobExperienceList', 'projectExperienceList'])
const userInfo = ref({})
import { useUserStore } from '@/stores/user';
const userStore = useUserStore()
console.log("userStore", userStore)
const userAdv = reactive({
    content : ""
})
const jobExperience = reactive({})
const jobExperienceList = ref([])
const projectExperienceList = ref([])
const projectExperience = ref([])
const educationalList  = ref([])
const educationalLists  = ref([])
const attachList = ref([])
const userWantJob = ref({})
const openDrawer = ref(false)
// 存储所有弹框的实例（数组长度即为弹框数量）
const modalList = ref({});
// if(userStore){
//     userInfo.value = userStore.userInfo
//         console.log("存在", userStore, userStore.userInfo)
// }
const status = (e) =>  {
    state.value = e
    if(state.value > 0){
        openModel.value = true
    }
    console.log("eeeeee", e)
}
// 图片素材
import work_1 from '@/assets/images/作品图1@2x.png'
import work_2 from '@/assets/images/作品图2@2x.png'
import work_3 from '@/assets/images/作品图3@2x.png'
import UserCustomView from './components/userCustomView.vue';
import AttachedAdd from './components/AttachedAdd.vue';
import PrivacySettings from './components/PrivacySettings.vue';
import { useRouter } from 'vue-router';

const fileList = ref([]);
const selectItem = ref('')
const jumpIng = ref(false)
let timer = null
let offsetCount = 0;
// 组件
const baseCtx = ref(null)
const router = useRouter()
const setRefTo = [
    '_sub',
    '_adv',
    '_wantJob',
    '_jobExperience',
    '_projectExperience',
    '_education',
    // '_certificate',
    // '_custom'
]

const createRsume = () =>{
    router.push('/position')
}

//打开弹框
const openNewModal = () =>{
    console.log("打开")
    modalList.value={ id: Date.now() }; // 用时间戳做唯一标识

    console.log("modalList", modalList)
}
provide("openNewModal", openNewModal)
const handleClose = (index) => {
  modalList.value={};
};
// 实现目标跳转
const jumpTo = (id) => {
    timer && clearTimeout(timer)
    jumpIng.value = true
    const dom = document.querySelector(`#${id}`)
    selectItem.value = id
    baseCtx.value.scrollTo({
        top: dom.offsetTop - 10,
        behavior: 'smooth'
    })
    timer = setTimeout(() => {
        jumpIng.value = false
        timer = null
    }, 800);
}
// 获取每个下标的位置区域
const getDomScrollLocal = (val) => {
  
    const offsetInfo = setRefTo.map((keys) => { 
        if(document.querySelector(`#${keys}`) != null){
            return {
                name: keys,
                offset: document.querySelector(`#${keys}`).offsetTop
            }  
        }
          
        
    })
    console.log("offsetInfo", offsetInfo)
    const data = offsetInfo.reverse().find((item) => val + 10 > item.offset)
    if(data != null){
        if (selectItem.value == data.name) return
        selectItem.value = data.name        
    }

}


onMounted(() => {

    if (baseCtx.value) {
        baseCtx.value.addEventListener('scroll', function (e) {
            if (jumpIng.value) return
            getDomScrollLocal(this.scrollTop)
        });
    }
    GetResumeInfo()
   
   
})
//预览
const preview = () => {
    openDrawer.value = true 
}
//获取简历信息
const GetResumeInfo = async() => {
    console.log("个人", userStore.userInfo)
    // 安全访问用户ID，支持两种数据结构
    const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id
    if (!userId) {
        console.error('无法获取用户ID')
        return
    }
    const res = await GetResumeAPI(userId)
    userInfo.value = res.data.records[0]
    console.log("简历api", res)
    if(userInfo.value != null || userInfo.value != undefined){
        userAdv.content = userInfo.value.personalAdvantage
        userAdv.resumeId = userInfo.value.resumeId
        jobExperience.resumeId = userInfo.value.resumeId
        projectExperience.resumeId = userInfo.value.resumeId
        educationalList.resumeId = userInfo.value.resumeId
        userWantJob.value.userId = userInfo.value.userId
        userWantJob.value.resumeId = userInfo.value.resumeId
        userWantJob.value.workType = userInfo.value.workType
        userWantJob.value.expectedPosition = userInfo.value.expectedPosition
        userWantJob.value.expectedSalaryMin = userInfo.value.expectedSalaryMin
        userWantJob.value.expectedSalaryMax = userInfo.value.expectedSalaryMax
        userWantJob.value.expectedWorkCity = userInfo.value.expectedWorkCity
        userWantJob.value['positionTags'] = userInfo.value.expectedPosition
        GetJobExperience(jobExperience.resumeId)
        GetProjectExperience(projectExperience.resumeId)  
        GetAllEducationsList(educationalList.resumeId)   
        getAttachList(userInfo.value.resumeId)
    }

    console.log("个人简历", res, userInfo, userWantJob)
}

// 获取简历附件列表
const getAttachList = async(resumeId) => {
    const res = await GetAttachListAPI(resumeId)
    attachList.value = res.data
    console.log("附件列表", res, attachList)
}

//附件上传
const fileChange = async(e) => {
    console.log("图片上传", e)
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const maxSize = 20 * 1024 * 1024; // 20M限制
    const maxTotal = 3; // 最多3个文件
    const resumeId = userInfo.value.resumeId;
 //   const file = e.target.files[0];
 if (!resumeId) {
        ElMessage.error('简历ID不存在，无法上传附件');
        return;
    }
    for (const file of files) {
        // 跳过已达上限的文件
        if (attachList.value.length >= maxTotal) {
            ElMessage.warning(`文件数量已达上限`); 
            return
        }
        // 校验文件大小
    if (file.size > maxSize) {
      ElMessage.warning(`文件${file.name}大小超过20M，已跳过`);
      e.target.value = ''; // 清空输入框
      return;
    }
    // 为文件添加唯一标识（避免重复）和格式化大小
    const fileInfo = {
      id: Date.now(), // 用时间戳作为唯一ID
      name: file.name,
      size: formatFileSize(file.size), // 格式化文件大小（如1.2MB）
      raw: file // 存储原始文件对象，用于后续上传
    };
    fileList.value.push(fileInfo); // 添加到文件列表
    console.log('选择的文件：', file, fileList, userInfo); 
    e.target.value = ''; // 清空输入框，支持重复选同一文件
    const form = ref({
        file:file,
        resumeId:resumeId,
        attachmentType:"RESUME"
    })
    const res = await UploadResume(form)
    console.log('图传',res)
    ElMessage({
                message: res.message,
                type: 'success',
            })
    
  }
  GetResumeInfo()
}

//删除附件简历
const delResume = () =>  {
    GetResumeInfo() 
}
// 辅助函数：格式化文件大小
const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + 'B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + 'KB';
  return (bytes / (1024 * 1024)).toFixed(1) + 'MB';
};
//工作经历
const GetJobExperience = async(resumeId) => {
    const res = await getResumeDetail(resumeId)
    jobExperienceList.value = res.data
    emit('jobExperienceList', jobExperienceList);
    console.log("工作经历", res)
}
//项目经历
const GetProjectExperience = async(resumeId) => {
    const res = await getProjectDetail(resumeId)
    projectExperienceList.value = res.data
    emit('projectExperienceList', projectExperienceList);
    console.log("项目经历", res)
}
onUnmounted(() => {
    if (baseCtx.value) {
        baseCtx.value.removeEventListener('scroll');
    }
})

// const userAdv = ref({
//     content: GetResumeInfo().userInfo.value.personalAdvantage
// })

// const userWantJob = ref([
//     {
//         id: 1,
//         type: '全职',
//         job: '其他职业',
//         salaryUp: '15k',
//         salaryDown: '10k',
//         city: ''
//     }
// ])

//更新个人信息
const update = async(e) =>{
    console.log("更新11", e)
    const res = await UpdateResumeAPI(e)
    console.log("更新", res, e)
    ElMessage({
                message: res.message,
                type: 'success'
            })
    
}
//更新期望职位
const currentForm3 = async(e) => {
   const res = await UpdatePositionAPI(e)
   ElMessage({
        message: res.message,
        type: 'success',
     })
    GetResumeInfo()
}
//工作经历
const currentForm = async(e) =>{
    console.log("经历", e)
   const res = await saveWorkExperiences(jobExperience.resumeId, e)
   ElMessage({
        message: res.message,
        type: 'success',
     })
     GetJobExperience(jobExperience.resumeId)
   console.log("res", res)
}
//项目经历
const currentForm1 = async(e) =>{
    console.log("项目经历", e)
   const res = await saveProjectExperiences(projectExperience.resumeId, e)
   ElMessage({
        message: res.message,
        type: 'success',
     })
     GetProjectExperience(projectExperience.resumeId)
   console.log("res", res)
}

//删除工作经历
const idd = async(e) =>{
   const res = await delWorkExperiences(e)
   ElMessage({
                message: res.message,
                type: 'success',
            })
            GetJobExperience(jobExperience.resumeId)
    console.log("删除11", e)
}
//删除项目经历
const idd1 = async(e) =>{
   const res = await delProjectExperiences(projectExperience.resumeId)
   ElMessage({
                message: res.message,
                type: 'success',
            })
    GetProjectExperience(projectExperience.resumeId)
    console.log("删除项目经历", e)
}

//保存教育经历
const currentForm2 = async(e) => {
   const res = await saveEducationExperiences(educationalList.resumeId, e)
   ElMessage({
        message: res.message,
        type: 'success',
     })
     GetAllEducationsList(educationalList.resumeId) 
}
//获取教育经历信息
const GetAllEducationsList = async(resumeId) => {
    const res = await getAllEducations(resumeId)
    educationalLists.value = res.data
    console.log("教育", educationalLists)
    for(let i = 0; i < educationalLists.value.length; i++){
        // 安全地处理日期字段，避免 undefined 或 null 导致的错误
        if (educationalLists.value[i].enrollmentDate) {
            educationalLists.value[i].enrollmentDate = String(educationalLists.value[i].enrollmentDate).substring(0, 10)
        }
        if (educationalLists.value[i].graduationDate) {
            educationalLists.value[i].graduationDate = String(educationalLists.value[i].graduationDate).substring(0, 10)
        }
    }  
}

//删除教育经历
const idd2 = async(e) =>{
   const res = await delEducation(educationalList.resumeId)
   ElMessage({
                message: res.message,
                type: 'success',
            })
    GetAllEducationsList(educationalList.resumeId) 
    console.log("删除项目经历", e)
}
// const jobExperience = ref([
//     {
//         id: 1,
//         company: '西安快小手科技有限公司',
//         job: '项目经理',
//         startTime: '2022-08',
//         lastTime: '今',
//         department: '',
//         content: '1.负责快小手相关业务用户体验设计工作\n2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地\n3.跟进用户诉求完成探索创新，把控落地的可行性\n4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识5.主动性强，对新事物有好奇心，善于运用各类设计方法解决用户体验问题',
//         performance: ''
//     },
//     {
//         id: 2,
//         company: '西安软通动刀科技有限公司',
//         job: '项目助理',
//         startTime: '2012-09',
//         lastTime: '2022-07',
//         department: '',
//         content: '1.辅助设计app相关业务用户体验设计工作:\n2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地\n3.跟进用户诉求完成探索创新，把控落地的可行性\n4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识',
//         performance: ''
//     }
// ])

// const projectExperience = ref([
//     {
//         id: 1,
//         company: '光明游侠',
//         role: '游戏ui设计',
//         startTime: '2022-08',
//         lastTime: '2024-06',
//         department: '',
//         content: '负责部分UI界面设计，绘制技能BOFF装备功能图标，参与游戏跑测，问题整理等；项目上线后获得千万用户的使用和喜爱，项目估值达1.2亿。',
//         performance: ''
//     },
//     {
//         id: 2,
//         company: '小小湾之守护',
//         role: 'MMO游戏',
//         startTime: '2018-05',
//         lastTime: '2019-08',
//         department: '',
//         content: '负责移动端二分之一的U界面设计，并为新功能提供创意以及设计方案，参与产品讨论，从用户角度提出建议以及解决方案，与策划程序沟通，共同创建完善游戏界面，绘制游戏主界面，装备，材料等图标；项目上线后获得日活百万游戏玩家的使用和喜爱，净利润达1200多万。',
//         performance: ''
//     }
// ])

// const educationalList = ref([
//     {
//         id: 1,
//         school: '武汉大学',
//         academic: '本科',
//         major: '产品设计',
//         startTime: '2015',
//         lastTime: '2018',
//         experience: '表现优良，参与了多个设计相关的比赛，其中米兰设计周命题赛道-天空盒的省份拟人化荣获全国一等奖'
//     }
// ])

const certificateList = ref([
    { id: 1, name: '软件设计师' },
    { id: 2, name: 'NPDP产品经理' },
    { id: 3, name: '多媒体应用设计师' },
    { id: 4, name: '计算机辅助设计师' }
])

const userCustomData = ref([
    {
        id: 1,
        title: '我的作品',
        content: '作品分为两种类型，游戏(多种风格的游戏界面，字体设计，图标绘制)和平面类(海报，H5，插画)',
        imgList: [
            { id: 1, path: work_1 },
            { id: 2, path: work_2 },
            { id: 3, path: work_3 },
            { id: 4, path: work_1 },
            { id: 5, path: work_2 }
        ]
    }
])

const success = (e) => {
    userStore.userInfo.hasResume = 1;
    GetResumeInfo()
}
</script>

<style lang="scss" scoped>
.tip {
    font-size: 24px;
}

.delbox {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-top: 24px;
    width: 400px;
    .phone{
        font-size: 18px;
        display: flex;
        align-items: center;
        margin-bottom: 10px;    
    }


    .btnBox {
        margin-top: 32px;
        display: flex;
        justify-content: end;
        align-items: center;
        gap: 16px;

        .btn {
            font-weight: 800;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 8px;
            width: 112px;
            height: 46px;

            &.close {
                background-color: #fff;

                span {
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }

            &.suss {
                background-image: var(--background-golden);
                color: #fff;
            }
        }
    }
}
.block{
 
    display: flex;
    flex-direction: column;

    align-items:center;
    margin: 12px auto;
    width:1424px;
    min-height: calc(100% - 56px);
    background: #ffffff;
    border-radius: 20px;
    padding-top: 120px;
    padding-bottom: 20px;
    
    h1{
        font-size:28px;
        font-weight:bold;
    }
    p{
        font-size:36px;
        color:#666
    }
    .image{
        width:568px;
        height: 284px;
        background-image: url('@/assets/images/简历icon.png');
        background-size: cover;
        margin-bottom: 8px;
        font-size: 16px;

        .title{
         
            height: 77px;
            display: flex;
            justify-content: flex-end;
            align-items: center;
            padding-right: 15px;
        }
    }
}
.createResume{
/*    position: relative;
    top:50%;
    left:30%;*/
    width:236px;
    height: 65px;
    font-size: 18px;
    border-radius: 10px;
    background-image: var(--background-golden);
    margin-top:40px;
    border: none;
    color: #fff;
}

.content-box {
    display: flex;
    flex-direction: column;
    padding-top: 24px;
    width: 100%;
    height: calc(100vh - 64px);
    background-color: #eeeded;
    overflow: auto;
    gap: 24px;

    &::-webkit-scrollbar {
        display: none;
    }

    .w {
        position: relative;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: start;
        gap: 24px;

        .fill {
            width: 167px;
        }

        .right-fill {
            width: 348px;
        }

        .nav-menu {
            position: fixed;
            width: 157px;
            left: 258px;
            top: 88px;
            background: #ffffff;
            border-radius: 20px;
            min-height: 300px;
            padding-bottom: 16px;

            .title {
                display: flex;
                justify-content: center;
                align-items: center;
                background-image: var(--background-lightGolden);
                border-radius: 20px 20px 0 0;
                width: 100%;
                height: 60px;
            }

            .nav-bar {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .item {
                    display: flex;
                    align-items: center;
                    padding-left: 30%;
                    height: 41px;
                    color: #000;

                    &.select {
                        background-color: #f7f7f7;

                        span {
                            color: transparent;
                            background-clip: text;
                            -webkit-background-clip: text;
                            background-image: var(--background-golden);
                        }
                    }
                }
            }
        }

        .more {
            position: fixed;
            display: flex;
            flex-direction: column;
            gap: 24px;
            width: 338px;
            right: 258px;
            top: 88px;
            flex: 2;
            min-height: 300px;
        }

        .user-router-box {
            flex: 5;
            min-height: calc(100vh - 64px - 48px - 288px);

            .user-card {
                background: #ffffff;
                border-radius: 20px;

                &>.title {
                    border-radius: 20px 20px 0 0;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 32px;
                    font-size: 16px;
                    background-image: var(--background-lightGolden);
                    height: 60px;

                    .navText {
                        color: #666666;
                    }

                    .tip {
                        display: flex;
                        gap: 16px;
                    }
                }


                .content {
                    padding: 0 16px;
                  //  padding-top: 100px;
                    padding-bottom: 32px;
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                }
            }
        }
    }
}
</style>