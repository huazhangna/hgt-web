<template>
    <el-drawer :close-on-click-modal="false" size="70%" class="roundedDrawer removeTitle" v-model="openDrawer">
        <template #default>
            <div class="drawer-box">
                <img @click="openDrawer = false" class="close" src="@/assets/images/close_2@2x.png">
                <div class="pic">
                    <div class="logo">
                        <img src="@/assets/images/和光通35 logo@2x.png">
                        <span>创建你的简历哦</span>
                    </div>
                </div>
                <div class="content">
                    <!-- <SelectUse v-show="step == 0" v-model="form" v-model:step="step"></SelectUse> -->
                    <AiAutoCreateUse v-show="step == 1" v-model="form" v-model:step="step"></AiAutoCreateUse>
                    <BasicInformation v-show="step == 2" v-model="form" v-model:step="step"></BasicInformation>
                    <WorkExperience v-show="step == 3" v-model="form" v-model:step="step"></WorkExperience>
                    <EducationalHostory v-show="step == 4" v-model="form" v-model:step="step"></EducationalHostory>
                    <JobExpectations v-show="step == 5" v-model="form" v-model:step="step"></JobExpectations>
                    <PersonalStrengths v-show="step == 6" v-model="form" v-model:step="step"></PersonalStrengths>
                    <UploadAvatar @sumit="sumit" v-show="step == 7" v-model="form" v-model:step="step"></UploadAvatar>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { reactive, ref } from 'vue';
import SelectUse from './components/SelectUse.vue';
import AiAutoCreateUse from './components/AiAutoCreateUse.vue';
import BasicInformation from './components/BasicInformation.vue';
import WorkExperience from './components/WorkExperience.vue';
import EducationalHostory from './components/EducationalHostory.vue';
import JobExpectations from './components/JobExpectations.vue'; 
import PersonalStrengths from './components/PersonalStrengths.vue';
import UploadAvatar from './components/UploadAvatar.vue';
import { SaveResume } from '@/apis/user'
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()
const userInfo=ref({})
const openDrawer = defineModel()
const step = ref(2)
const emit = defineEmits(['success'])
const form = reactive({
    name: '',
    sex: 'MALE',
    jobType:"FULL_TIME",
    workYears:"",
    birthDate:'',
    birthday: '',
    jobStatus: '离职-随时到岗',
    jobStatusOptions:"immediately",
    personalAdvantage:'',
    email: '',
    recentlyJob: '',
    recentlyCompany: '',
    jobTime: '',
    jobContent: '',
    academic: '',
    school: '',
    major: '',
    schoolTime: '',
    schoolContent: '',
    wantCity: '',
    wantJob: '',
    expectedSalary:'',
    expectedPositionCode:'',
    expectedWorkCity:'',
    expectedSalaryMin:'',
    expectedSalaryMax:'',
    wantSalary: {
        min: '',
        max: ''
    },
    introduction: '',
    avatar: '',
    positionTags: [],
    expectedWorkPosition:'',
    "projectExperiences": [
      {
        "projectName": "",
        "role": "",
        "startDate": "",
        "endDate": "",
        "projectDescription": ""
      }
    ],
    "workExperiences": 
      {
        "company": "",
        "position": "",
       // "duration": "",
        "description": "",

        "startDate": "",
        "endDate": "",
       
      },
    "educationInfoDTOs":
      {
        "university": "",
        "major": "",
        "educationLevel": "",
       
        "enrollmentDate": "",
        "graduationDate": "",
        "campusExperience": "",
        "graduationProject": ""
      }
})
const sumit = async(e)=>{
    Object.assign(form, e);
    //form.expectedPosition="程序员"
    const res = await SaveResume(form)
        
        ElMessage({
                message: res.message,
                type: 'success',
            }) 
            setTimeout(async()=>{
                    if(res.code == 200){
                        await userStore.fetchUserInfo()
                    openDrawer.value = false  
                    emit('success', 1)
                    }                
            }, 1000)

            
    //  alert(res.message)

}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    position: relative;
    height: 100%;

    .drawer-box {
        display: flex;
        height: 100%;

        .close {
            position: absolute;
            right: 32px;
            top: 16px;
            width: 36px;
            height: 36px;
        }

        .pic {
            position: relative;

            gap: 8px;
            width: 496px;
            height: 100%;

            .logo {
                position: absolute;
                display: flex;
                flex-direction: column;
                align-items: start;
                top: 84px;
                left: 56px;
                font-size: 32px;
                color: #fff;

                img {
                    width: 172px;
                    height: 55px;
                }
            }

            &::after {
                content: '';
                position: absolute;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 0;
                background-image: url('@/assets/images/导航图@2x.png');
                background-position: center right;
                background-size: 440px 568px;
                background-repeat: no-repeat;
            }

            &::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 0;
                background-image: var(--background-golden);
            }
        }

        .content {
            flex: 1;
            height: 100%;
            overflow: auto;
        }
    }

}
</style>