<template>
    <div class="base-content-box">
        <div class="nav-box">
            <div class="nav-bar-list">
                <router-link class="item" to="/compsystem/together">
                    <span>项目合作</span>
                </router-link>
                <router-link class="item" to="/compsystem/together/business">
                    <span>创业项目</span>
                </router-link>
            </div>
            <div class="search-box">
                <div class="search-item">
                    <div class="search-content">
                        <img src="@/assets/images/搜索icon@2x.png" class="search-icon">
                        <input v-model="keyword" @keyup.enter="search" type="text" placeholder="搜索技能、项目...">
                    </div>
                    <div class="btn" @click="search">搜索</div>
                </div>
                <div class="excellent-btn" @click="myProjectModel = true">
                    <span>我的发布</span>
                </div>
                <div class="sub-need" @click="openDrawer">发布需求</div>
            </div>
        </div>
        <div class="together-router-box">
            <RouterView></RouterView>
        </div>
    </div>
    <TogetherProjectDrawer v-model="createProjectModel" :flag = "flag"></TogetherProjectDrawer>
    <TogetherMyDrawer v-model="myProjectModel" :flag = "flag"></TogetherMyDrawer>
    <EditDrawer v-model="editModel" :id="currentId" :type="currentType"></EditDrawer>
</template>

<script setup>
import { ref, onMounted, provide } from 'vue';
import TogetherProjectDrawer from '../../Other/TogetherProject/TogetherProjectDrawer.vue';
import TogetherMyDrawer from '../../Other/TogetherMy/TogetherMyDrawer.vue';
import EditDrawer from './components/EditDrawer.vue';
const createProjectModel = ref(false)
const myProjectModel = ref(false)
const flag = ref(1)
const emit = defineEmits(['flag'])

const keyword = ref('')
// 点击编辑后,弹出窗口
const editModel = ref(false)
const currentId = ref(0)
const currentType = ref('cooperation') // 类型决定:cooperation/space
const projectItems = ref({})
const sharedSearchKeyword = ref('');
//打开编辑窗口
const openEditFn = (id) => {
    currentId.value = id
    editModel.value = true
}

provide('edit-model', { openEditFn, currentId, currentType })

onMounted(() => {
    // getTypiess()
})
//发布需求
const openDrawer = () => {
    createProjectModel.value = true
    flag.value = 1
    emit('flag', flag)
}
// 定义刷新数据的方法
const refreshProjectList = async () => {
 // const keyword = searchState.value.keyword.trim();
  if (keyword.value === '') {
    // 无关键词：加载项目合作默认数据
    const res = await getProjectsLists();
    projectsList.value = res.data;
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
   // currentId1.value = id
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
    console.log("搜索", keyword)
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

provide('edit-model', { openEditFn, currentId, currentType, projectItems })
provide('detail-model', { openDetailFn })
// const getTypiess(){

// }
</script>

<style lang="scss" scoped>
.base-content-box {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    overflow: auto;

    .nav-box {
        flex-shrink: 0;
        position: sticky;
        z-index: 999;
        top: 0px;
        height: 72px;
        background-color: #fff;
        user-select: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 40px;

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
                    color: #000;
                }

                &.router-link-exact-active {
                    background-image: var(--background-golden);

                    span {
                        color: #fff;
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
                border: 1px solid #e0e0e0;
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
                        margin-right: 6px;
                    }

                    input[type="text"] {
                        font-size: 18px;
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
                    background-color: #e0e0e0;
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

    .together-router-box {
        flex: 1;
        flex-shrink: 0;
        padding: 0 40px;
        background-color: #f1f3f8;
        overflow: auto;
    }
}
</style>