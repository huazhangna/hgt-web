<template>
    <div class="base-box">
        <div class="nav-menu-bar">
            <template v-if="componentName == '公司主页'">
                <div class="title">
                    首页目录
                </div>
                <div class="nav-current-list">
                    <!-- <div :class="{ item: true, select: currentTitle == '企业DNA' }" @click="scrollTo(0)">企业DNA</div> -->
                    <div :class="{ item: true, select: currentTitle == item.label }" v-for="(item, index) in titleList" :key="index"
                        @click="scrollTo(item.top + 1)">{{ item.label }}</div>
                </div>
            </template>
            <template v-if="componentName == '最新动态'">
                <div class="title">
                    时间线
                </div>
                <div class="time-box">
                    <el-timeline>
                        <el-timeline-item timestamp="2025年">
                            12月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2025年">
                            11月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2025年">
                            10月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2023年">
                            6月
                        </el-timeline-item>
                    </el-timeline>
                </div>
            </template>
            <template v-if="componentName == '公司点评'">
                <div class="title">
                    时间线
                </div>
                <div class="time-box">
                    <el-timeline>
                        <el-timeline-item timestamp="2025年">
                            12月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2025年">
                            11月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2025年">
                            10月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2023年">
                            6月
                        </el-timeline-item>
                    </el-timeline>
                </div>
            </template>
        </div>
        <div class="fill"></div>
        <div class="content-box" ref="contentRef">
            <div class="navBar-box">
                <div class="companyInfo-box">
                    <div class="left">
                        <div class="company-pic">
                            <img v-if="companyInfo.companyLogo" :src="companyInfo.companyLogo">
                            <img v-else src="@/assets/images/企业1@2x.png">
                        </div>
                        <div class="company-info">
                            <div class="title">
                                <h3>{{companyInfo.companyName}}</h3>
                                <!-- <span class="tag">
                                    更换公司
                                </span> -->
                            </div>
                            <span class="address">{{companyInfo.address}}</span>
                        </div>
                    </div>
                    <div class="right"></div>
                </div>
                <div class="routeLinkBox">
                    <RouterLink class="router-item" :to="`/compsystem/home/info/${$route.params.id}`">
                        <span class="rotuter-text">公司主页</span>
                    </RouterLink>
                    <!-- <RouterLink class="router-item" :to="`/compsystem/home/info/${$route.params.id}/dynamic`">
                        <span class="rotuter-text">最新动态</span>
                    </RouterLink>
                    <RouterLink class="router-item" :to="`/compsystem/home/info/${$route.params.id}/evaluate`">
                        <span class="rotuter-text">公司点评</span>
                    </RouterLink> -->
                </div>
            </div>
            <div class="router-box">
                <RouterView v-slot="{ Component }">
                    <component v-model="companyInfo" :is="Component" ref="currentComponentRef" />
                </RouterView>
            </div>
        </div>
        <EditDrawer v-model="editDrawer"></EditDrawer>
    </div>
</template>

<script setup>
import { ref, watch, onMounted, provide, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { useScroll } from '@vueuse/core';
import EditDrawer from './Edit/EditDrawer.vue';
import { getCompanyInfoAPI } from '@/apis/company'
const companyInfo = ref({})
const route = useRoute()
const editDrawer = ref(true) // 编辑抽屉状态
const currentComponentRef = ref(null) // 当前路由组件
const componentName = ref('') // 当前路由组件暴露组件名信息

onMounted(() => {
    getCompanyInfos()
})

const getCompanyInfos = async() => {
    const res = await getCompanyInfoAPI()
    companyInfo.value = res.data
    console.log("公司", companyInfo)
    companyInfo.value['talentDevelopmentArr'] = JSON.parse(companyInfo.value.talentDevelopment)
    companyInfo.value['talentDevelopmentArr1'] = [
        ...(companyInfo.value.talentDevelopmentArr.promotion || []), ...(companyInfo.value.talentDevelopmentArr.incentive || []),
        ...(companyInfo.value.talentDevelopmentArr.development || []), ...(companyInfo.value.talentDevelopmentArr.more || []),
    ]
    companyInfo.value['companyBenefitsArr'] = companyInfo.value.companyBenefits.split(',')
    companyInfo.value['companyAlbumArr'] = companyInfo.value.companyAlbum.split(',')
            // 对talentDevelopmentArr及其子属性进行空值判断
            if (companyInfo.value.talentDevelopmentArr) {
                companyInfo.value['upSystem'] = res.data.talentDevelopmentArr.promotion
                companyInfo.value['incentive'] = res.data.talentDevelopmentArr.incentive 
                companyInfo.value['cultivate'] = res.data.talentDevelopmentArr.development
                companyInfo.value['moreInfo'] = res.data.talentDevelopmentArr.more       
          
        }
    console.log("公司信息", companyInfo, JSON.parse(companyInfo.value.talentDevelopment))
}

watch(() => route.path, () => {
    setTimeout(() => {
        if (currentComponentRef.value) {
            componentName.value = currentComponentRef.value.name
        }
    }, 0)
}, { immediate: true })

// 滚动导航列表
const titleList = ref([])
// 当前展示导航标题
const currentTitle = ref('企业DNA')

// 向下级组件提供方案
const setCurrentTitle = (title) => {
    currentTitle.value = title || '企业DNA'
}
const setTitleList = (arr) => {
    titleList.value = arr
}

const contentRef = ref(null)
const { y } = useScroll(contentRef)
const currentContentY = ref(0)

// 设置路由组件中被卷去的高度
const scrollTo = (y) => {
    if (!contentRef.value) return
    contentRef.value.scrollTo({
        top: y,
        behavior: 'smooth'
    })
}

provide('home-scroll', {
    currentY: currentContentY,
    scrollTo,
    setCurrentTitle,
    setTitleList,
    getCompanyInfos
})

// 监听滚动位置变化
watch(y, () => {
    currentContentY.value = y.value
})
onMounted(() => {
    currentContentY.value = y.value
})
</script>

<style lang="scss" scoped>
.base-box {
    width: 100%;
    padding: 0px 40px;
    align-items: start;
    display: flex;
    gap: 24px;

    .fill {
        width: 189px;
        height: 20px;
    }

    .nav-menu-bar {
        position: fixed;
        top: 92px;
        display: flex;
        flex-direction: column;
        width: 189px;
        background: #ffffff;
        border-radius: 20px;
        padding-bottom: 7px;

        .time-box {
            padding-top: 30px;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .title {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 60px;
            background-color: #f7f7f7;
        }

        .nav-current-list {
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 8px 16px;

            .item {
                display: flex;
                align-items: center;
                height: 41px;
                font-size: 18px;
                padding-left: 42px;

                &.select {
                    background-color: #f7f7f7;
                }
            }
        }
    }

    .content-box {
        flex: 1;
        box-sizing: border-box;
        padding-top: 24px;
        height: 100%;
        overflow: auto;

        &::-webkit-scrollbar {
            display: none;
        }

        .navBar-box {
            flex: 1;
            padding: 0 36px;
            background-color: #fff;
            border-radius: 20px 20px 0px 0px;

            .companyInfo-box {
                display: flex;
                justify-content: space-between;
                align-items: center;
                height: 298px;


                .left {
                    flex: 1;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    height: 100%;

                    .company-pic {
                        width: 97px;
                        height: 97px;

                        img {
                            width: 100%;
                            height: 100%;
                        }
                    }

                    .company-info {
                        .title {
                            display: flex;
                            align-items: center;
                            margin-bottom: 12px;

                            h3 {
                                font-size: 28px;
                            }
                        }

                        .address {

                            font-size: 16px;
                            color: #666666;
                        }
                    }

                    span.tag {
                        display: inline-block;
                        margin-left: 8px;
                        font-size: 14px;
                        padding: 2px 10px;
                        color: #777777;
                        background: rgba(231, 231, 231, 0.2);
                        border: 0.5px solid #ffffff;
                        border-radius: 8px;

                        img.rzIcon {
                            width: 16px;
                            height: 16px;
                            vertical-align: middle;
                        }

                        &.rz {
                            color: #5d8ef0;
                            background: rgba(93, 142, 240, 0.20);
                        }
                    }
                }

                .right {
                    flex: 1;
                    height: 100%;
                }
            }
        }

        .routeLinkBox {
            display: flex;
            gap: 40px;

            .router-item {
                position: relative;
                display: inline-block;
                color: #000;
                padding: 14px 0;
                font-size: 18px;
                font-weight: 800;

                &::after {
                    position: absolute;
                    display: block;
                    bottom: 0;
                    left: 0;
                    content: '';
                    height: 2px;
                    width: 100%;
                    background-image: none;
                }

                &.router-link-exact-active {
                    .rotuter-text {
                        background-clip: text;
                        -webkit-background-clip: text;
                        color: transparent;
                        background-image: var(--background-golden);
                    }

                    &:after {
                        display: block;
                        content: '';
                        bottom: 0;
                        left: 0;
                        content: '';
                        height: 2px;
                        width: 100%;
                        background-image: var(--background-golden);
                    }
                }
            }

        }

        .router-box {
            width: 100%;
            min-height: 100px;
            padding: 24px 0;
            background-color: inherit;
        }
    }

}
</style>