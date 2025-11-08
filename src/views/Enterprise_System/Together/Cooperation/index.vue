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
                <ProjectDetail v-if="projects1 != null && projects1.title != undefined && projects1.name == undefined" :projects1="projects1"></ProjectDetail>
                <BusinessDetail v-if="projects1 != null && projects1.title == undefined && projects1.name != undefined" :projects1="projects1"></BusinessDetail>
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
import BusinessDetail from './components/BusinessDetail.vue';
import ProjectItem from './components/ProjectItem.vue';
import { ref, inject, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router'; 
import { getProjectsListsByTitle, getTypies, getProjectsLists } from '@/apis/together';
const typeList = ref([])
const currentIndex = ref()
currentIndex.value=-1
const { keyword: searchKeyword } = inject('global-search');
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
 watch(
  searchKeyword,
  async (newVal) => {
   if (route.path === '/compsystem/together') { // 仅在项目合作页面执行
      isLoading.value = true;
      try {
        const trimKeyword = newVal.trim();
        if (trimKeyword === '') {
          // 关键词为空：只加载项目合作数据（默认推荐列表）
          const res = await getProjectsLists(); // 原默认接口（项目合作）
          projectsList.value = res.data;
          // 默认选中第一个项目（保持原有体验）
          if (res.data.length > 0) {
            projects(res.data[0]);
          }
        } else {
          // 关键词非空：合并项目合作+创业空间数据
          const [cooperationRes, businessRes] = await Promise.all([
            getProjectsListsByTitle(trimKeyword, "cooperation"), // 项目合作搜索
            getProjectsListsByTitle(trimKeyword, "business")    // 创业空间搜索
          ]);
          projectsList.value = [
            ...(cooperationRes.data || []),
            ...(businessRes.data || [])
          ];
          console.log("projectsList", projectsList)
          // 搜索结果默认选中第一个
          if (projectsList.value.length > 0) {
            projects(projectsList.value[0]);
          } else {
            projects1.value = null; // 无结果时清空详情
          }
        }
      } catch (err) {
        console.error('搜索失败：', err);
        projectsList.value = [];
        projects1.value = null;
      } finally {
        isLoading.value = false;
      }
    }
  },
  { immediate: true } // 组件加载时立即执行（初始关键词为空，加载项目合作数据）
);

 // 监听参数变化（路由不变，参数变化时触发）
watch(
  () => route.query,
  (newQuery) => {
    console.log('查询参数变化：', newQuery);
    // 例如：重新加载数据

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