<template>
    <el-drawer :close-on-click-modal="false" size="60%" class="roundedDrawer" v-model="openDrawer">
        <template #title>
            <h3 style="padding: 10px 32px;">我的发布</h3>
        </template>
        <template #default>
            <div class="drawer-box">
                <div class="tags">
                    <div v-for="item in typeList" :class="{ tag: true, select: item.value == selectType }"
                        @click="selectOne(item.value)">
                        <span>{{ item.label }}</span>
                    </div>
                </div>
                <div class="scroll-container" v-infinite-scroll="getList" :infinite-scroll-distance="100">
                    <ul class="project-box">
                        <ProjectItem @openn="openn" @close="close" class="project-item" v-for="item in projectList" :key="item.id"
                            :projectItem="item" />
                    </ul>
                    <!-- 加载状态提示 -->
                    <div v-if="loading" class="loading-text">加载中...</div>
                    <div v-if="noMore" class="no-more-text">没有更多数据了</div>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { reactive, ref, computed, onMounted, watch,inject } from 'vue';
import { ElMessage } from 'element-plus';
import ProjectItem from './components/ProjectItem.vue';
import { open } from '@/apis/cooperation';
import { openSpace } from '@/apis/space';
import { allProjects, getMyCollections } from '@/apis/myPosts';
import { getProjectsListsByUserId, getProjectOverviewListsByUserId } from '@/apis/together';
import { useUserStore } from '@/stores/user';
const userStore = useUserStore()
const openDrawer = defineModel()
const loading = ref(false)
const noMore = ref(false)
const page = ref(1)
const pageSize = 10
const userId = userStore.userInfo.id
console.log("userStore", userStore.userInfo.id, userId)

const selectType = ref('')
const projectList = ref([])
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
    allProjects(userId).then((res)=>{
        projectList.value = res.data
        for(let i = 0; i < projectList.value.length; i++){
            if(projectList.value[i].capacityTags != undefined && projectList.value[i].teamRecruitmentDO==undefined){
                projectList.value[i]["capacityArr"] = projectList.value[i].capacityTags.split(',')
            }else if(projectList.value[i].capacityTags == undefined && projectList.value[i].teamRecruitmentDO.lookingTeamsTags!=undefined){
                projectList.value[i].teamRecruitmentDO["lookingTeamsArr"] = projectList.value[i].teamRecruitmentDO.lookingTeamsTags.split(',')
            }
        }
        console.log("全部", projectList, res)
    }).catch((err)=>{
        
    })
}
const selectOne = (value) => {
    selectType.value = value
    console.log(selectType.value)
    if(selectType.value == "全部" || selectType.value == ""){
        getAllProjects(userId) 
    }else if(selectType.value == "项目合作"){
        getProjectsListsByUserId(userId).then((res)=>{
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
        getProjectOverviewListsByUserId(userId).then((res)=>{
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
    }else if(selectType.value == "我的收藏"){
        getMyCollections(userId).then((res)=>{
           
            projectList.value = res.data 
            
            for(let i = 0; i < projectList.value.length; i++){
            if(projectList.value[i].projectsDO != undefined && projectList.value[i].teamRecruitmentDO==undefined){
                console.log(projectList.value[i].projectsDO)
                projectList.value[i].projectsDO["capacityArr"] = projectList.value[i].projectsDO.capacityTags.split(',')
            }else if(projectList.value[i].capacityTags == undefined && projectList.value[i].teamRecruitmentDO.lookingTeamsTags!=undefined){
                projectList.value[i].teamRecruitmentDO["lookingTeamsArr"] = projectList.value[i].teamRecruitmentDO.lookingTeamsTags.split(',')
            }
        }
            console.log("我的收藏", projectList)
        }).catch((err)=>{
            
        })
    }
    console.log(value)
}
// 模拟数据
// const projectList = ref([
//     {
//         id: 1,
//         title: '公司税务管理',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 1
//     },
//     {
//         id: 2,
//         title: 'AI人工智能工程师',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 0
//     },
//     {
//         id: 3,
//         title: '前端开发工程师',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 2
//     },
//     {
//         id: 4,
//         title: 'JAVA开发工程师',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 4
//     },
//     {
//         id: 5,
//         title: '后期制作助理',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 3
//     },
//     {
//         id: 6,
//         title: '公司税务管理',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 1
//     },
//     {
//         id: 7,
//         title: 'AI人工智能工程师',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 0
//     },
//     {
//         id: 8,
//         title: '前端开发工程师',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 2
//     },
//     {
//         id: 9,
//         title: 'JAVA开发工程师',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 4
//     },
//     {
//         id: 10,
//         title: '后期制作助理',
//         sub: ['小时制结算', '西安', 'IOS', '移动开发'],
//         salary: '1K',
//         time: '月',
//         status: 3
//     },
// ])



// 获取数据
const getList = () => {
    loading.value = true
    setTimeout(() => {
        loading.value = false
    }, 2000)
}

// 重置数据
const resetData = () => {
    projectList.value = []
    page.value = 1
    loading.value = false
    noMore.value = false
}

// 打开抽屉时加载数据
watch(openDrawer, (newVal) => {
    if (newVal) {
        // resetData()
        // getList()
    }
})
const openn = (projectItem) => {
    console.log("pitm", projectItem)
    if(projectItem.title != undefined && projectItem.name == undefined && projectItem.pid == undefined){
        projectItem.isOpen = 0
        open(projectItem).then((res)=>{
        console.log(res) 
        }).catch((err)=>{
            
        })
    }
    if(projectItem.title == undefined && projectItem.name == undefined && projectItem.pid > 0){
        projectItem.projectsDO.id = projectItem.pid
        projectItem.projectsDO.isOpen = 0
        open(projectItem.projectsDO).then((res)=>{
        console.log(res) 
        }).catch((err)=>{
            
        })
    }
    if(projectItem.title == undefined && projectItem.name == undefined && projectItem.sid > 0){
        projectItem.projectOverviewDO.id = projectItem.sid
        projectItem.projectOverviewDO.isOpen = 0
        openSpace(projectItem.projectOverviewDO).then((res)=>{
        console.log(res) 
        }).catch((err)=>{
            
        })
    }
    if(projectItem.title == undefined && projectItem.name != undefined){
        projectItem.isOpen = 0
        openSpace(projectItem).then((res)=>{
            console.log(res) 
        }).catch((err)=>{
            
        })        
    }
}
const close = (projectItem) => {
    console.log("projectItem", projectItem)
    if(projectItem.title != undefined && projectItem.name == undefined){
        projectItem.isOpen = 1
        open(projectItem).then((res)=>{
            console.log(res) 
        }).catch((err)=>{
            
        })        
    }
    if(projectItem.title == undefined && projectItem.name == undefined && projectItem.pid > 0){
        projectItem.projectsDO.id = projectItem.pid
        projectItem.projectsDO.isOpen = 1
        open(projectItem.projectsDO).then((res)=>{
        console.log(res) 
        }).catch((err)=>{
            
        })
    }
    if(projectItem.title == undefined && projectItem.name == undefined && projectItem.sid > 0){
        projectItem.projectOverviewDO.id = projectItem.sid
        projectItem.projectOverviewDO.isOpen = 1
        openSpace(projectItem.projectOverviewDO).then((res)=>{
        console.log(res) 
        }).catch((err)=>{
            
        })
    }
    if(projectItem.title == undefined && projectItem.name != undefined){
        projectItem.isOpen = 1
        openSpace(projectItem).then((res)=>{
            console.log(res) 
        }).catch((err)=>{
            
        })        
    }

}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    height: 100%;

    .drawer-box {
        display: flex;
        flex-direction: column;
        gap: 24px;
        height: 100%;
        padding: 32px;
        padding-right: 0;
        background-color: #f5f6fa;
    }

    .tags {
        display: flex;
        justify-content: start;
        align-items: center;
        padding-right: 32px;
        height: 41px;
        gap: 24px;

        .tag {
            padding: 8px 16px;
            background: #f4f4f4;
            border-radius: 8px;
            cursor: pointer;

            span {
                font-size: 18px;
            }

            &.select {
                background-image: var(--background-lightGolden3);

                span {
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }
    }

    .scroll-container {
        flex: 1;
        overflow-y: auto;
        padding-right: 32px;
        height: calc(100% - 80px);
    }

    .project-box {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }

    .loading-text,
    .no-more-text {
        text-align: center;
        padding: 20px;
        color: #666;
        font-size: 14px;
    }

    .project-item {
        flex-shrink: 0;
    }
}
</style>
