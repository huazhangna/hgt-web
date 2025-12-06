<template>
    <div class="base-content-box">
        <div class="banner-box">
            <div class="w">
                <div class="title-box">
                    <h3>共创合作平台</h3>
                    <span>连接个人专家、创业者、投资人、技术专家与服务机构，构建完整的创业生态系统</span>
                </div>
                <router-link class="btn goldenBorder" to="/home/more">
                    <span>了解详情</span>
                </router-link>
            </div>
        </div>
        <div class="nav-box">
            <div class="w">
                <div class="nav-bar-list">
                    <router-link class="item" to="/together">
                        <span>项目合作</span>
                    </router-link>
                    <!-- <router-link class="item" to="/together/excellent">
                        <span>优秀企业</span>
                    </router-link> -->
                    <router-link class="item" to="/together/business">
                        <span>创业项目</span>
                    </router-link>
                </div>
                <div class="search-box">
                    <div class="search-item">
                        <div class="search-content">
                            <img src="@/assets/images/搜索icon@2x.png" class="search-icon">
                            <input v-model="keyword"   @keyup.enter="search" type="text" placeholder="搜索技能、项目...">
                        </div>
                        <div class="btn" @click="search">搜索</div>
                    </div>
                    <div class="excellent-btn" @click="myProjectModel = true">
                        <span>我的发布</span>
                    </div>
                    <div class="sub-need" @click="openDrawer">发布需求</div>
                </div>
            </div>
        </div>
        <div class="together-router-box">
            <div class="w">
                <RouterView></RouterView>
            </div>
        </div>
    </div>
    <TogetherProjectDrawer v-model="createProjectModel" :flag = "flag"></TogetherProjectDrawer>
    <TogetherMyDrawer v-model="myProjectModel" :flag = "flag"></TogetherMyDrawer>
   <EditDrawer v-model="editModel" :id="currentId" :type="currentType"></EditDrawer>
   <el-drawer size="55%" class="roundedDrawer" v-model="detailModel" :before-close="handleDrawerClose">
    <DetailDrawer :everyId="currentId1"></DetailDrawer>
   </el-drawer>
   <el-drawer size="55%" class="roundedDrawer" v-model="detailModel1" :before-close="handleDrawerClose1">
    <DetailDrawer1 :everyId="currentId1"></DetailDrawer1>
   </el-drawer> 
    
</template>

<script setup>
import { ref, onMounted, provide } from 'vue';
import TogetherProjectDrawer from '../Other/TogetherProject/TogetherProjectDrawer.vue';
import TogetherMyDrawer from '../Other/TogetherMy/TogetherMyDrawer.vue';
import EditDrawer from './components/EditDrawer.vue';
import DetailDrawer from './components/DetailDrawer.vue';
import DetailDrawer1 from './components/SpaceDetailDrawer.vue';
import { getProjectsLists, getProjectsListsByTitle } from '@/apis/together';
import { useRoute, useRouter } from 'vue-router';
const router = useRouter();
const route = useRoute();
const createProjectModel = ref(false)
const myProjectModel = ref(false)
const keyword = ref('')
const projectInfo = ref({})
const isLoading = ref(false)
const projectsList = ref([])
const sharedSearchKeyword = ref('');
const flag = ref(0)
const emit = defineEmits(['curId', 'flag']);

// 点击编辑后,弹出窗口
const editModel = ref(false)
const detailModel = ref(false)
const detailModel1 = ref(false)
const currentId = ref(0)
const currentId1 = ref(0)

const projectItems = ref({})
const currentType = ref('cooperation') // 类型决定:cooperation/space
//打开编辑窗口
const openEditFn = (id) => {
    console.log("openEditFn", id)
    currentId.value = id
    editModel.value = true,
    projectItems.value = id

}

const getProjectsList = async() => {
    isLoading.value = true
  //  console.log(9999)
    const rees = await getProjectsLists()
    projectsList.value = rees.data
    console.log("列表", projectsList, rees, projectsList.value[0])
  //  projects(projectsList.value[0])
 }

 provide("getProjectsList", getProjectsList)
//发布需求
const openDrawer = () => {
    createProjectModel.value = true
    flag.value = 0
    emit('flag', flag)
}

// 定义刷新数据的方法
const refreshProjectList = async () => {
    console.log("刷")
 // const keyword = searchState.value.keyword.trim();
  if (keyword.value === '') {
    // 无关键词：加载项目合作默认数据
    const res = await getProjectsLists();
    projectsList.value = res.data;
    console.log("项目合作", projectsList)
  } else {
    // 有关键词：加载搜索合并数据（项目合作+创业空间）
    const [cooperationRes, businessRes] = await Promise.all([
      getProjectsListsByTitle(keyword.value, "cooperation"),
      getProjectsListsByTitle(keyword.value, "business")
    ]);
    projectsList.value = [
      ...(cooperationRes.data || []),
      ...(businessRes.data || [])
    ];
  }
  console.log("刷11111")
};

// 提供给子组件（我的发布抽屉）
provide('refreshProjectList', refreshProjectList);

//打开详情窗口
const openDetailFn = (id) => {
    console.log("openDetailFn", id)
    if(id > 0){
      detailModel.value = true
    }
    if(id < 0){
      detailModel1.value = true  
    }
    currentId1.value = id
    projectItems.value = id

}
// 关闭详情窗口
const handleDrawerClose = () => {
    console.log("关闭")
    detailModel.value = false;
  // 清空ID，避免下次打开时保留旧值
   currentId.value = 0;
};

const handleDrawerClose1 = () => {
    console.log("关闭")
    detailModel1.value = false;
  // 清空ID，避免下次打开时保留旧值
   currentId.value = 0;
};

//搜索
const search = () => {
  const trimKeyword = keyword.value.trim();
  sharedSearchKeyword.value = trimKeyword; // 关键：同步关键词到全局
};
provide('global-search', {
  keyword: sharedSearchKeyword // 共享的响应式关键词
});
const getProjects = (e) => {
    projectInfo.value = e
    console.log("getProjects", e, projectInfo)
}
provide("getProjects", getProjects)
//关闭编辑窗口
// const closeEditFn = () => {
//     currentId.value = 0
//     console.log("currentId", currentId)
// }

provide('edit-model', { openEditFn, currentId, currentType, projectItems })
provide('detail-model', { openDetailFn })

onMounted(() => {
    // getTypiess()
})
// const getTypiess(){

// }
</script>

<style lang="scss" scoped>
.base-content-box {
    width: 100%;

    .banner-box {
        height: 160px;
        background-color: #303132;
        background-image: url(@/assets/images/背景图@2x.png);
        background-size: contain;
        background-repeat: no-repeat;

        .w {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 100%;

            .title-box {
                display: flex;
                align-items: end;
                gap: 16px;

                h3 {
                    font-size: 42px;
                    color: transparent;
                    background-image: var(--background-golden);
                    background-clip: text;
                    -webkit-background-clip: text;
                }

                span {
                    font-size: 18px;
                    color: #fff;
                    font-weight: 400;
                    margin-bottom: 5px;
                }
            }

            .btn {
                display: flex;
                padding: 10px 24px;
                background-color: #ffffff1c;

                span {
                    font-size: 18px;
                    color: transparent;
                    font-weight: 800;
                    background-image: var(--background-golden);
                    background-clip: text;
                    -webkit-background-clip: text;
                }
            }
        }
    }

    .nav-box {
        position: sticky;
        z-index: 999;
        top: 0px;
        height: 77px;
        background-color: #303132;
        user-select: none;

        .w {
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;

            .nav-bar-list {
                display: flex;
                gap: 16px;

                .item {
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: 8px;
                    width: 136px;
                    height: 51px;

                    span {
                        font-size: 20px;
                        color: #fff;
                    }

                    &.router-link-exact-active {
                        background-color: #fff;

                        span {
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                            -webkit-background-clip: text;
                        }

                        &::after {
                            position: absolute;
                            content: '';
                            width: 0;
                            height: 0;
                            left: 50%;
                            bottom: -18px;
                            transform: translateX(-50%);
                            border: 10px solid transparent;
                            border-top-color: #fff;
                        }
                    }
                }
            }

            .search-box {
                height: 100%;
                display: flex;
                align-items: center;
                gap: 16px;

                .search-item {
                    display: flex;
                    justify-content: space-between;
                    width: 421px;
                    height: 56px;
                    background-color: #ffffffc8;
                    border-radius: 10px;

                    .search-content {
                        flex: 1;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding-left: 25px;

                        img.search-icon {
                            width: 20px;
                            height: 20px;
                        }

                        input[type="text"] {
                            outline: 0;
                            border: 0;
                            height: 100%;
                            background-color: transparent;
                        }
                    }

                    .btn {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 20px;
                        width: 164px;
                        height: 100%;
                        background-color: #fff;
                        border-radius: 0 10px 10px 0;
                    }
                }

                .sub-need {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 207px;
                    height: 56px;
                    font-size: 20px;
                    border-radius: 10px;
                    background-image: var(--background-golden);
                    transition: background .2s;

                    &:hover {
                        background-image: var(--background-select-golden);
                    }
                }

                .excellent-btn {
                    z-index: 1;
                    display: flex;
                    position: relative;
                    justify-content: center;
                    align-items: center;
                    width: 147px;
                    height: 54px;
                    font-size: 20px;
                    border-radius: 10px;
                    background: inherit;

                    &::before {
                        content: '';
                        position: absolute;
                        z-index: -1;
                        top: -1px;
                        left: -1px;
                        right: -1px;
                        bottom: -1px;
                        border-radius: 10px;
                        mask-composite: exclude;
                        background: linear-gradient(90deg, #b58542, #dfbd81);
                        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                        -webkit-mask-composite: xor;
                        padding: 1px;
                    }

                    span {
                        color: transparent;
                        background-image: var(--background-golden);
                        background-clip: text;
                        -webkit-background-clip: text;
                    }
                }
            }
        }
    }

    .together-router-box {
        background-color: #f1f3f8;
        min-height: calc(100vh - 300px);
    }
}
</style>