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
        
        <div class="content" v-if="isLoggedIn">
            <div class="left">
                <ProjectItem @projects="projects"  v-if="projectsList.length > 0" :projectsList="projectsList"></ProjectItem>
                  <!-- 数据未加载时显示占位内容 -->
                <div v-else>
                    <div v-if="isLoading">加载中...</div>
                    <div v-else>暂无数据</div>
                </div>
            </div>
            <div class="right"  >
                <div v-if="projects1 != null">
                    <ProjectDetail v-if="projects1.title != undefined && projects1.name == undefined" :projects1="projects1"></ProjectDetail>  
                    <BusinessDetail v-if="projects1.title == undefined && projects1.name != undefined" :projects1="projects1"></BusinessDetail>  
                </div>
                
                                <!-- 数据未加载时显示占位内容 -->
                                <div v-else>
                                    <div v-if="isLoading1">加载中...</div>
                                    <div v-else>暂无数据1111</div>
                                </div>
            </div>
        </div>
        <div v-else>
          <TouristCode></TouristCode>
        </div>
    </div>
</template>

<script setup>
import ProjectDetail from './components/ProjectDetail.vue';
import BusinessDetail from './components/BusinessDetail.vue';
import TouristCode from './components/TouristCode.vue';
import ProjectItem from './components/ProjectItem.vue';
import { ref, onMounted, watch, provide, inject, computed } from 'vue';
import { useUserStore } from '@/stores/user';
import { useRoute } from 'vue-router'; 
import { getTypies, getProjectsLists, getProjectsListsByTitle } from '@/apis/together';
const typeList = ref([])
const combinedList = ref([]);
const currentIndex = ref()
currentIndex.value=-1
const { keyword: searchKeyword } = inject('global-search');
const userStore = useUserStore()

const projectsList = ref([])
const projects1 = ref({})
const isLoading = ref(false)
const isLoading1 = ref(false)
const emit = defineEmits(['sumit','projects'])
const route = useRoute();
// 使用计算属性确保响应式更新
const isLoggedIn = computed(() => {
  const userInfo = userStore.userInfo
  // 检查 userInfo 是否存在且有实际内容（至少有一个属性）
  return userInfo !== null && userInfo !== undefined && typeof userInfo === 'object' && Object.keys(userInfo).length > 0
})
onMounted(()=>{
    // projects()
    if(userStore.userInfo){
      getTypiess()
      getProjectsList()      
    }
 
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
    if (route.path === '/together') { // 仅在项目合作页面执行
      isLoading.value = true;
      if(userStore.userInfo){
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

    }
  },
  { immediate: true } // 组件加载时立即执行（初始关键词为空，加载项目合作数据）
);

//  watch(
//   searchKeyword,
//   async (newVal) => {
//     if (route.path === '/together') { // 仅在项目合作页面执行
//       isLoading.value = true;
//       try {
//         // 同时请求两个接口
//         const [cooperationRes, businessRes] = await Promise.all([
//           getProjectsListsByTitle(newVal, "cooperation"), // 项目合作数据
//           getProjectsListsByTitle(newVal, "business")    // 创业空间数据
//         ]);
//         // 合并两个接口的结果（需确保数据结构兼容）
//         projectsList.value = [
//           ...(cooperationRes.data || []),
//           ...(businessRes.data || [])
//         ];
//         console.log("combinedList:", projectsList)
//       } catch (err) {
//         console.error('搜索失败：', err);
//         projectsList.value = [];
//       } finally {
//         isLoading.value = false;
//       }
//     }
//   },
//   { immediate: true }
// );

 const getProjectsList = async() => {
    isLoading.value = true
    const rees = await getProjectsLists()
    projectsList.value = rees.data
    console.log("列表", rees, projectsList.value[0])
    projects(projectsList.value[0])
 }

 provide("getProjectsList", getProjectsList)
 
// 分类筛选
const bttn = async(item, index) =>{
  currentIndex.value = item.id;
  isLoading.value = true;
  try {
    const trimKeyword = searchKeyword.value.trim();
    if (trimKeyword === '') {
      // 无搜索关键词：按分类加载项目合作数据（原有逻辑）
      const rees = await getProjectsLists(item.name);
      projectsList.value = rees.data;
    } else {
      // 有搜索关键词：按分类+关键词筛选（需后端接口支持，若无则过滤本地数据）
      const [cooperationRes, businessRes] = await Promise.all([
        getProjectsListsByTitle(trimKeyword, "cooperation"),
        getProjectsListsByTitle(trimKeyword, "business")
      ]);
      let combinedData = [
        ...(cooperationRes.data || []),
        ...(businessRes.data || [])
      ];
      // 本地过滤出当前分类的项目（假设项目有 type 字段匹配分类名称）
      combinedData = combinedData.filter(project => 
        project.type === item.name || project.projectType === item.name
      );
      projectsList.value = combinedData;
    }
    // 选中第一个项目
    if (projectsList.value.length > 0) {
      projects(projectsList.value[0]);
    } else {
      projects1.value = null;
    }
  } catch (err) {
    console.error('分类筛选失败：', err);
    projectsList.value = [];
  } finally {
    isLoading.value = false;
  }
};

// 推荐按钮
const btn = async(index) =>{
  currentIndex.value = index;
  isLoading.value = true;
  try {
    const trimKeyword = searchKeyword.value.trim();
    if (trimKeyword === '') {
      // 无搜索关键词：加载默认推荐（项目合作）
      await getProjectsList();
    } else {
      // 有搜索关键词：重新执行搜索（合并数据）
      const [cooperationRes, businessRes] = await Promise.all([
        getProjectsListsByTitle(trimKeyword, "cooperation"),
        getProjectsListsByTitle(trimKeyword, "business")
      ]);
      projectsList.value = [
        ...(cooperationRes.data || []),
        ...(businessRes.data || [])
      ];
      if (projectsList.value.length > 0) {
        projects(projectsList.value[0]);
      } else {
        projects1.value = null;
      }
    }
  } catch (err) {
    console.error('加载推荐列表失败：', err);
    projectsList.value = [];
  } finally {
    isLoading.value = false;
  }
};

//  const bttn = async(item, index) =>{
//     currentIndex.value = item.id
//     console.log(item)
//     const rees = await getProjectsLists(item.name)
//     projectsList.value = rees.data
//     console.log("列表1", rees, projectsList)
   
//  }

//  const btn = (index) =>{
//     currentIndex.value = index
//     getProjectsList()
//  }

const projects = async(e) =>{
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