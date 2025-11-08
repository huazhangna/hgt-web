<template>
    <div class="base-box">
        <div class="select-nav">
            <div :class="{ item: true, select: currentIndex == -1 }" @click="btn(-1)"><span>全部项目</span></div>
            <div v-for="(item, index) in typeList" :key="index" :class="{ item: true, select: currentIndex == index }" @click="bttn(item,index)"><span>{{item.name}}</span></div>
            <!-- <div :class="{ item: true, select: false }"><span>品牌设计</span></div>
            <div :class="{ item: true, select: false }"><span>工商财税</span></div>
            <div :class="{ item: true, select: false }"><span>生活服务</span></div>
            <div :class="{ item: true, select: false }"><span>代运营</span></div>
            <div :class="{ item: true, select: false }"><span>直播</span></div>
            <div :class="{ item: true, select: false }"><span>金融</span></div> -->
        </div>
        <div class="content">
            <div class="left">
                <BusinessItem  @projects="projects" v-if="projectOverviewList.length > 0" :projectOverviewList="projectOverviewList"></BusinessItem>
                <!-- <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem> -->
            </div>
            <div class="right">
                <BusinessDetail v-if="projects1 != null" :projects1="projects1"></BusinessDetail>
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
import BusinessDetail from './components/BusinessDetail.vue';
import BusinessItem from './components/BusinessItem.vue';
import { ref, inject, onMounted, watch } from 'vue';
import {getProjectsListsByTitle, getTypies, getProjectOverviewLists } from '@/apis/together';
const typeList = ref([])
const projectOverviewList = ref([])
const projects1 = ref({})
const isLoading = ref(false)
const isLoading1 = ref(false)
const currentIndex = ref()
currentIndex.value=-1
// 1. 同样注入父组件共享的关键词（和项目合作页面用同一个）
const { keyword: searchKeyword } = inject('global-search');
onMounted(()=>{
    getTypiess()
    getProjectOverviewList()
})
 const getTypiess = () => {
    console.log("别人")
    getTypies(2).then((res)=>{
        typeList.value = res.data.slice(0,5)
        console.log("类11", res, typeList)
    }).catch((err)=>{
        
    })
 }

  // 2. 监听关键词变化，实时触发搜索
watch(
  searchKeyword,
  async (newVal) => {
    console.log("搜")
    isLoading1.value = true;
    try {
      // 调用创业项目的搜索接口，传入同一个关键词
      const res = await getProjectsListsByTitle(newVal, "business");
      console.log("搜索bus", res)
      projectOverviewList.value = res.data; // 渲染创业项目数据
    } catch (err) {
      console.error('创业项目搜索失败：', err);
      projectOverviewList.value = [];
    } finally {
        isLoading1.value = false;
    }
  },
  { immediate: true } // 组件加载时立即执行一次
);
 const getProjectOverviewList = async() => {
    const rs = await getProjectOverviewLists()
    projectOverviewList.value = rs.data
    console.log("创业空间列表", projectOverviewList, projectOverviewList.value[0])
    projects(projectOverviewList.value[0])
 }

 const bttn = async(item,index) =>{
    currentIndex.value = index
    console.log("点击", index, item)
    const rees = await getProjectOverviewLists(item.name)
    projectOverviewList.value = rees.data
 }

 const projects = (e) =>{
    isLoading1.value = true
    projects1.value = { ...e };
    // projects1.value.teamRecruitmentDO['lookingTeamsTagsArr'] = projects1.value.teamRecruitmentDO.lookingTeamsTags.split(",")
    console.log("项目id", projects1.value, projects1.value.teamRecruitmentDO.lookingTeamsTags)
}

const btn = (index) =>{
    currentIndex.value = index
    getProjectOverviewList()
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
            width: 460px;
            padding: 0 1px;
        }

        .right {
            flex: 2;
        }
    }
}
</style>