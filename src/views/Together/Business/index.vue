<template>
    <div class="base-box">
        <div class="select-nav">
            <div :class="{ item: true, select: currentIndex == -1 }"><span>全部项目</span></div>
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
                <BusinessItem :projectOverviewList="projectOverviewList"></BusinessItem>
                <!-- <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem> -->
            </div>
            <div class="right">
                <BusinessDetail></BusinessDetail>
            </div>
        </div>
    </div>
</template>

<script setup>
import BusinessDetail from './components/BusinessDetail.vue';
import BusinessItem from './components/BusinessItem.vue';
import { ref, onMounted } from 'vue';
import { getTypies, getProjectOverviewLists } from '@/apis/together';
const typeList = ref([])
const projectOverviewList = ref([])
const currentIndex = ref()
currentIndex.value=-1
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

 const getProjectOverviewList = async() => {
    const rs = await getProjectOverviewLists()
    projectOverviewList.value = rs.data
    console.log("创业空间列表", projectOverviewList)
 }

 const bttn = (item,index) =>{
    currentIndex.value = index
    console.log("点击", index, item)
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