<template>
    <div class="content">
      <UserSubViewDetail v-model="userInfo"></UserSubViewDetail>
      <UserAdvViewDetail v-model="userAdv" ></UserAdvViewDetail>
      <UserWantJobViewDetail v-model="userWantJob" ></UserWantJobViewDetail>
      <UserJobExperienceViewDetail   v-model="jobExperience"></UserJobExperienceViewDetail>
      <UserProjectExperienceViewDetail v-model="projectExperience" />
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
        GetJobExperience(jobExperience.resumeId)
        GetProjectExperience(projectExperience.resumeId)  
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
