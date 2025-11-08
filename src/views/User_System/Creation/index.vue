<template>
    <div class="jobWant-box">
        <div class="menu-box">
            <div class="item" v-for="(item, index) in typeList" :key="index"  :class="{ tag: true, select: item.value == selectType }"
            @click="selectOne(item.value)">
                <span>{{ item.label }}</span>
            </div>

        </div>
        <div class="creation-content">
            <CreationItem :projectList = "projectList"></CreationItem>
        </div>
    </div>
</template>

<script setup>
import {  ref, onMounted } from 'vue';
import { useUserStore } from '@/stores/user';

import CreationItem from './components/CreationItem.vue';
import { open } from '@/apis/cooperation';
import { openSpace } from '@/apis/space';
import { allProjectsByFlag, getMyCollections } from '@/apis/myPosts';
import { getProjectsListsByFlagUserId, getProjectOverviewListsByFlagUserId } from '@/apis/together';
const emit = defineEmits(['projectList'])
const userStore = useUserStore()
const selectType = ref('')
const projectList = ref([])
const userId = userStore.userInfo.id
console.log("userStore", userStore.userInfo.id, userId)
const typeList = ref([
    { label: '全部', value: '' },
    { label: '项目合作', value: '项目合作' },
    { label: '创业空间', value: '创业空间' },
    // { label: '我的收藏', value: '我的收藏' }
])

onMounted(()=>{
    getAllProjects(userId)
})

const getAllProjects = (userId) =>{
    allProjectsByFlag(userId, 0).then((res)=>{
        projectList.value = res.data
        for(let i = 0; i < projectList.value.length; i++){
            if(projectList.value[i].capacityTags != undefined && projectList.value[i].teamRecruitmentDO==undefined){
                projectList.value[i]["capacityArr"] = projectList.value[i].capacityTags.split(',')
            }else if(projectList.value[i].capacityTags == undefined && projectList.value[i].teamRecruitmentDO.lookingTeamsTags!=undefined){
                projectList.value[i].teamRecruitmentDO["lookingTeamsArr"] = projectList.value[i].teamRecruitmentDO.lookingTeamsTags.split(',')
            }
        }
        emit("projectList", projectList)
        console.log("全部", projectList, res)
    }).catch((err)=>{
        
    })
}

const selectOne = (value) => {
    selectType.value = value
    if(selectType.value == "全部" || selectType.value == ""){
        getAllProjects(userId) 
    }else if(selectType.value == "项目合作"){
        getProjectsListsByFlagUserId(userId, 0).then((res)=>{
            projectList.value = res.data 
            for(let i = 0; i < projectList.value.length; i++){
            if(projectList.value[i].capacityTags != undefined && projectList.value[i].teamRecruitmentDO==undefined){
                projectList.value[i]["capacityArr"] = projectList.value[i].capacityTags.split(',')
            }else if(projectList.value[i].capacityTags == undefined && projectList.value[i].teamRecruitmentDO.lookingTeamsTags!=undefined){
                projectList.value[i].teamRecruitmentDO["lookingTeamsArr"] = projectList.value[i].teamRecruitmentDO.lookingTeamsTags.split(',')
            }
        }
           
        }).catch((err)=>{
            
        })
        console.log("项目合作")
    }else if(selectType.value == "创业空间"){
        getProjectOverviewListsByFlagUserId(userId, 0).then((res)=>{
            projectList.value = res.data 
            for(let i = 0; i < projectList.value.length; i++){
            if(projectList.value[i].capacityTags != undefined && projectList.value[i].teamRecruitmentDO==undefined){
                projectList.value[i]["capacityArr"] = projectList.value[i].capacityTags.split(',')
            }else if(projectList.value[i].capacityTags == undefined && projectList.value[i].teamRecruitmentDO.lookingTeamsTags!=undefined){
                projectList.value[i].teamRecruitmentDO["lookingTeamsArr"] = projectList.value[i].teamRecruitmentDO.lookingTeamsTags.split(',')
            }
        }

        }).catch((err)=>{
            
        })
        console.log("创业空间")
    }
}


</script>

<style lang="scss" scoped>
.jobWant-box {
    display: flex;
    flex-direction: column;
    gap: 21px;

    .menu-box {
        flex-shrink: 0;
        display: flex;
        gap: 24px;

        .item {
            padding: 8px 16px;
            background-color: #fff;
            border-radius: 8px;

            span {
                font-size: 18px;
            }

            &.select {
                background-image: var(--background-lightGolden3);

                span {
                    font-weight: 800;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }
    }

    .creation-content {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }
}
</style>