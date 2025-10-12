<template>
    <div class="base-box">
        <div class="select-nav">
            <div :class="{ item: true, select: currentIndex == -1 }" @click="btn(-1)"><span>推荐</span></div>
            <div v-for="(item, index) in typeList" :key="index" :class="{ item: true, select: currentIndex == item.id }" @click="bttn(item, index)"><span>{{item.name}}</span></div>
            <!-- <div :class="{ item: true, select: false }"><span>直播合作</span></div>
            <div :class="{ item: true, select: false }"><span>金融合作</span></div>
            <div :class="{ item: true, select: false }"><span>创业合作</span></div>
            <div :class="{ item: true, select: false }"><span>周边合作</span></div>
            <div :class="{ item: true, select: false }"><span>其他合作</span></div> -->
        </div>
        
        <div class="content">
            <div class="left">
                <ProjectItem @projects="projects"  v-if="projectsList.length > 0" :projectsList="projectsList"></ProjectItem>
                  <!-- 数据未加载时显示占位内容 -->
                <div v-else>
                    <div v-if="isLoading">加载中...</div>
                    <div v-else>暂无数据</div>
                </div>
            </div>
            <div class="right">
                <ProjectDetail v-if="projects1 != null" :projects1="projects1"></ProjectDetail>
                                <!-- 数据未加载时显示占位内容 -->
                                <div v-else>
                                    <div v-if="isLoading1">加载中...</div>
                                    <div v-else>暂无数据</div>
                                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import ProjectDetail from './components/ProjectDetail.vue';
import ProjectItem from './components/ProjectItem.vue';
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router'; 
import { getTypies, getProjectsLists, getProjectsListsByTitle } from '@/apis/together';
const typeList = ref([])
const currentIndex = ref()
currentIndex.value=-1
const projectsList = ref([])
const projects1 = ref({})
const isLoading = ref(false)
const isLoading1 = ref(false)
const emit = defineEmits(['sumit'])
const route = useRoute();
onMounted(()=>{
    // projects()
    getTypiess()
    getProjectsList()
})
 const getTypiess = () => {
    
    getTypies(1).then((res)=>{
        typeList.value = res.data
    
    }).catch((err)=>{
        
    })
 }
 const keyword = route.query.keyword; 
 // 监听参数变化（路由不变，参数变化时触发）
watch(
  () => route.query,
  (newQuery) => {
    console.log('查询参数变化：', newQuery);
    // 例如：重新加载数据
    getProjectsListsByTitle(newQuery.keyword).then((res)=>{
        console.log("查查", res)
        projectsList.value = res.data
    }).catch((err)=>{
        
    })

  },
  { deep: true } // 深度监听对象变化
);

 const getProjectsList = async() => {
    isLoading.value = true
    const rees = await getProjectsLists()
    projectsList.value = rees.data
    console.log("列表", rees, projectsList.value[0])
    projects(projectsList.value[0])
 }



 const bttn = async(item, index) =>{
    currentIndex.value = item.id
    console.log(item)
    const rees = await getProjectsLists(item.name)
    projectsList.value = rees.data
    console.log("列表1", rees, projectsList)
   
 }

 const btn = (index) =>{
    currentIndex.value = index
    getProjectsList()
 }

const projects = (e) =>{
    isLoading1.value = true
    projects1.value = { ...e };
    console.log("项目id", e, projects1.value)
}
</script>

<style lang="scss" scoped>
.base-box {
    padding: 24px 0;

    .select-nav {
        display: flex;
        gap: 24px;
        margin-bottom: 24px;

        .item {
            padding: 8px 16px;
            background: #ffffff;
            border-radius: 8px;

            span {
                font-size: 18px;
            }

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

    .content {
        display: flex;
        width: 100%;
        gap: 24px;

        .left {
            flex: 1;
            padding: 0 1px;
        }

        .right {
            flex: 2;
        }
    }
}
</style>