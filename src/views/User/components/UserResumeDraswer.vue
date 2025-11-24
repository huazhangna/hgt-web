<template>
    <div class="content">
      <UserSubViewDetail v-model="userInfo" />
      <UserAdvViewDetail v-model="userAdv"  />
      <UserWantJobViewDetail v-model="userWantJob" />
      <UserJobExperienceViewDetail   v-model="jobExperience" />
      <UserProjectExperienceViewDetail v-model="projectExperience" />
      <UserEducationalView  v-model="educationalList" />
      <!-- <UserCertificateView v-model="certificateList" />
      <UserCustomView v-model="userCustomData" /> -->
    </div>
    
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useUserStore } from '@/stores/user';
import UserSubViewDetail from "./UserSubViewDetail.vue"
import UserAdvViewDetail from './UserAdvViewDetail.vue';
import UserJobExperienceViewDetail from './UserJobExperienceViewDetail.vue';
import UserProjectExperienceViewDetail from './UserProjectExperienceViewDetail.vue';
import UserWantJobViewDetail from './UserWantJobViewDetail.vue';
import UserEducationalView from './UserEducationalViewDetail.vue';
import UserCertificateView from './UserCertificateViewDetail.vue';
import UserCustomView from './userCustomViewDetail.vue';
// 图片素材
import work_1 from '@/assets/images/作品图1@2x.png'
import work_2 from '@/assets/images/作品图2@2x.png'
import work_3 from '@/assets/images/作品图3@2x.png'
const userAdv = reactive({
    content : ""
})
const userWantJob = ref({})
const projectExperience = ref([])
import { GetResumeAPI, 
     getResumeDetail, 
    getProjectDetail, 
    getAllEducations} from '@/apis/user'
const jobExperienceList = ref([])
onMounted(()=>{
  getResume()
})
const userStore = useUserStore()
const userInfo = ref({})
const jobExperience = ref([])
const educationalList  = ref([])
//项目经历
const GetProjectExperience = async(resumeId) => {
    const res = await getProjectDetail(resumeId)
    projectExperience.value = res.data
    console.log("项目经历", res)
}
const getResume = async() =>{
  const res = await GetResumeAPI(userStore.userInfo.id)
  userInfo.value = res.data.records[0]
  if(userInfo.value != null || userInfo.value != undefined){
        userAdv.content = userInfo.value.personalAdvantage
        userAdv.resumeId = userInfo.value.resumeId
        jobExperience.resumeId = userInfo.value.resumeId
        projectExperience.resumeId = userInfo.value.resumeId
        userWantJob.value.userId = userInfo.value.userId
        userWantJob.value.resumeId = userInfo.value.resumeId
        userWantJob.value.workType = userInfo.value.workType
        userWantJob.value.expectedPosition = userInfo.value.expectedPosition
        userWantJob.value.expectedSalaryMin = userInfo.value.expectedSalaryMin
        userWantJob.value.expectedSalaryMax = userInfo.value.expectedSalaryMax
        userWantJob.value.expectedWorkCity = userInfo.value.expectedWorkCity
        userWantJob.value['positionTags'] = userInfo.value.expectedPosition
        educationalList.resumeId = userInfo.value.resumeId
        GetJobExperience(jobExperience.resumeId)
        GetProjectExperience(projectExperience.resumeId)
        GetAllEducationsList(educationalList.resumeId)    
  }
  console.log("简历详情", res)
}
//工作经历
const GetJobExperience = async(resumeId) => {
    const res = await getResumeDetail(resumeId)
    jobExperience.value = res.data
  //  emit('jobExperienceList', jobExperienceList);
    console.log("工作经历", res)
}

//获取教育经历信息
const GetAllEducationsList = async(resumeId) => {
    const res = await getAllEducations(resumeId)
    educationalList.value = res.data
    console.log("查看教育详情", educationalList)
    for(let i = 0; i < educationalList.value.length; i++){
        educationalList.value[i].enrollmentDate = (educationalList.value[i].enrollmentDate).substring(0,10)
        educationalList.value[i].graduationDate = (educationalList.value[i].graduationDate).substring(0,10)
    }  
}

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
</script>
<style  lang="scss" scoped>
.content {
  padding: 0 16px;
  padding-top: 100px;
  padding-bottom: 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
</style>
