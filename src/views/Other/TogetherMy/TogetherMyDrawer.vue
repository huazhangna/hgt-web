<template>
    <el-drawer :close-on-click-modal="false" size="60%" class="roundedDrawer" v-model="openDrawer">
        <template #title>
            <h3 style="padding: 10px 32px;">我的发布</h3>
        </template>
        <template #default>
            <div class="drawer-box">
                <div class="tags">
                    <div v-for="(item, index) in typeList" :key="index" :class="{ tag: true, select: item.value == selectType }"
                        @click="selectOne(item.value)">
                        <span>{{ item.label }}</span>
                    </div>
                </div>
                <div class="scroll-container" v-infinite-scroll="getList" :infinite-scroll-distance="100">
                    <ul class="project-box">
                        <ProjectItem @openn="openn" @close="close" @del="del" class="project-item" v-for="item in projectList" :key="item.id"
                            :projectItem="item" />
                    </ul>
                    <!-- 加载状态提示 -->
                    <div v-if="projectList.length == 0 " class="loading-text">暂无数据</div>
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
import { allProjectsByFlag, getMyCollections } from '@/apis/myPosts';
import { getProjectsListsByFlagUserId, getProjectOverviewListsByFlagUserId } from '@/apis/together';
import { useUserStore } from '@/stores/user';

const emit = defineEmits(['event-name']);
const userStore = useUserStore()
const openDrawer = defineModel()
const loading = ref(false)
const noMore = ref(false)
const refreshProjectList = inject('refreshProjectList', () => {});
const getProjectsList = inject('getProjectsList', () => {});
const page = ref(1)
const pageSize = 10
const userId = userStore.userInfo.id
const props = defineProps({
    flag:{
        type:Number,
        default:-1       
    }
})
console.log("flagg", props.flag)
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
    allProjectsByFlag(userId, props.flag).then((res)=>{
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
        getProjectsListsByFlagUserId(userId, props.flag).then((res)=>{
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
        getProjectOverviewListsByFlagUserId(userId, props.flag).then((res)=>{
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
        console.log("我的创业空间",projectList)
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
const del = () => {
    selectOne(selectType.value)
    console.log("selectType", selectType)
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
         getList()
    }
})

const openn = async(projectItem) => {
    console.log("pitm", projectItem);
    // 统一获取当前项目的唯一 ID 和目标 isOpen 状态
    let targetId, targetItem, updateKey = 'isOpen';
    let apiFn, apiParams;

    // 匹配不同类型的项目，提取关键信息
    if (projectItem.title !== undefined && projectItem.name === undefined && projectItem.pid === undefined) {
        targetId = projectItem.id;
        targetItem = projectItem;
        apiFn = open;
        apiParams = { ...projectItem, isOpen: 0 };
        getProjectsList()
    } else if (projectItem.title === undefined && projectItem.name === undefined && projectItem.pid > 0) {
        targetId = projectItem.pid;
        targetItem = projectItem.projectsDO;
        updateKey = 'projectsDO.isOpen'; // 嵌套字段的更新路径
        apiFn = open;
        apiParams = { ...projectItem.projectsDO, id: targetId, isOpen: 0 };
        getProjectsList()
    } else if (projectItem.title === undefined && projectItem.name === undefined && projectItem.sid > 0) {
        targetId = projectItem.sid;
        targetItem = projectItem.projectOverviewDO;
        updateKey = 'projectOverviewDO.isOpen';
        apiFn = openSpace;
        apiParams = { ...projectItem.projectOverviewDO, id: targetId, isOpen: 0 };
        getProjectsList()
    } else if (projectItem.title === undefined && projectItem.name !== undefined) {
        targetId = projectItem.id;
        targetItem = projectItem;
        apiFn = openSpace;
        apiParams = { ...projectItem, isOpen: 0 };
        getProjectsList()
    }
    
    // 执行接口请求并更新本地数据
    apiFn(apiParams)
        .then((res) => {
            console.log(res);
            ElMessage.success('操作成功');
            // 找到 projectList 中对应的项，更新 isOpen 状态
            const index = projectList.value.findIndex(item => {
                // 匹配不同类型项目的 ID
                if (item.id === targetId) return true;
                if (item.pid === targetId) return true;
                if (item.sid === targetId) return true;
                return false;
            });
            if (index !== -1) {
                // 根据更新路径修改状态（支持嵌套字段）
                if (updateKey.includes('.')) {
                    const [parentKey, childKey] = updateKey.split('.');
                    projectList.value[index][parentKey][childKey] = 0;
                } else {
                    projectList.value[index][updateKey] = 0;
                }
            }
            
        })
        refreshProjectList()
        .catch((err) => {
            console.error('操作失败', err);
            ElMessage.error('操作失败，请重试');
        });
};

const close = (projectItem) => {
    console.log("projectItem", projectItem);
    let targetId, targetItem, updateKey = 'isOpen';
    let apiFn, apiParams;

    if (projectItem.title !== undefined && projectItem.name === undefined) {
        targetId = projectItem.id;
        targetItem = projectItem;
        apiFn = open;
        apiParams = { ...projectItem, isOpen: 1 };
    } else if (projectItem.title === undefined && projectItem.name === undefined && projectItem.pid > 0) {
        targetId = projectItem.pid;
        targetItem = projectItem.projectsDO;
        updateKey = 'projectsDO.isOpen';
        apiFn = open;
        apiParams = { ...projectItem.projectsDO, id: targetId, isOpen: 1 };
    } else if (projectItem.title === undefined && projectItem.name === undefined && projectItem.sid > 0) {
        targetId = projectItem.sid;
        targetItem = projectItem.projectOverviewDO;
        updateKey = 'projectOverviewDO.isOpen';
        apiFn = openSpace;
        apiParams = { ...projectItem.projectOverviewDO, id: targetId, isOpen: 1 };
    } else if (projectItem.title === undefined && projectItem.name !== undefined) {
        targetId = projectItem.id;
        targetItem = projectItem;
        apiFn = openSpace;
        apiParams = { ...projectItem, isOpen: 1 };
    }

    apiFn(apiParams)
        .then((res) => {
            console.log(res);
            ElMessage.success('操作成功');
            const index = projectList.value.findIndex(item => {
                if (item.id === targetId) return true;
                if (item.pid === targetId) return true;
                if (item.sid === targetId) return true;
                return false;
            });
        
            if (index !== -1) {
                if (updateKey.includes('.')) {
                    const [parentKey, childKey] = updateKey.split('.');
                    projectList.value[index][parentKey][childKey] = 1;
                } else {
                    projectList.value[index][updateKey] = 1;
                }
            }
        })
        refreshProjectList()
        .catch((err) => {
            console.error('操作失败', err);
            ElMessage.error('操作失败，请重试');
        });
};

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
