<template>
    <div class="flexd-nav">
        <div class="titleBox">
            <div class="w">
                <div class="top">
                    <div class="jobName">
                        <h3>教育客服经理</h3>
                        <h3 class="salary">8-13K</h3>
                    </div>
                    <div class="tags">
                        <span class="tag">定期体检</span>
                        <span class="tag">五险一金</span>
                        <span class="tag">周末双休</span>
                        <span class="tag">··· </span>
                    </div>
                </div>
                <div class="bottom">
                    <div class="address">
                        西安·雁塔区·科技二路
                    </div>
                    <div class="jobTime">
                        8-10年
                    </div>
                    <div class="academic">
                        本科
                    </div>
                    <div class="createTime">
                        今日发布
                    </div>
                </div>
                <div class="operation">
                    <div class="more">
                        <img src="@/assets/images/更多 icon_2@2x.png">
                    </div>
                    <div class="collect">
                        <img src="@/assets/images/未收藏 icon@2x.png">
                        <span>
                            收藏
                        </span>
                    </div>
                    <div class="communication">立即沟通</div>
                </div>
            </div>
        </div>
    </div>
    <!-- 面包屑导航 -->
    <div class="breadcrumbBox">
        <div class="w">
            <el-breadcrumb separator="/" :separator-icon="CaretRight">
                <el-breadcrumb-item v-for="(item, index) in breadcrumbList" :key="item.path"
                    :to="index < breadcrumbList.length - 1 ? item.path : undefined">
                    <img v-show="index == 0" class="homeIcon" src="@/assets/images/面包屑 首页icon@2x.png" />
                    {{ item.meta?.title || item.name }}
                </el-breadcrumb-item>
            </el-breadcrumb>
        </div>
    </div>
    <div class="contentBox">
        <div class="w">
            <div class="content">
                <div class="left">
                    <!-- 公司介绍 -->
                    <JobInfo></JobInfo>
                    <!-- 职位推荐 -->
                    <JobRecommend></JobRecommend>
                    <!-- 职位描述 -->
                    <PositionDes></PositionDes>
                </div>
                <div class="right">
                    <!-- 公司信息 -->
                    <CompanyDes></CompanyDes>
                    <!-- 相似职位 -->
                    <SimilarPositions></SimilarPositions>
                    <!-- 广告栏 -->
                    <AdverView></AdverView>
                </div>
            </div>
        </div>
    </div>
    <FooterView></FooterView>
</template>

<script setup>
import { useRoute } from 'vue-router';
import FooterView from '@/components/FooterView.vue';
import { CaretRight } from '@element-plus/icons-vue'
import { ref, watch } from 'vue';
import JobInfo from './components/JobInfo.vue';
import JobRecommend from './components/JobRecommend.vue';
import PositionDes from './components/PositionDes.vue';
import CompanyDes from './components/CompanyDes.vue';
import SimilarPositions from './components/SimilarPositions.vue';
import AdverView from './components/adverView.vue';

const route = useRoute()
console.log(route.params.id);

// 面包屑自动生成导航
const breadcrumbList = ref([])
const generateBreadcrumb = () => {
    let matched = route.matched.filter(item => item.meta && item.meta.title)
    // 二次校验替换
    matched = matched.map((item) => {
        if (item.meta.title == '职位列表') {
            item.meta.title = '西安招聘·客服经理招聘'
        }
        if (item.meta.title == '职位详情') {
            item.meta.title = '教育客服经理'
        }
        return item
    })
    const home = { path: '/', meta: { title: '首页' } }
    breadcrumbList.value = [home, ...matched]
}
watch(() => route.path, generateBreadcrumb, { immediate: true })
</script>

<style lang="scss" scoped>
.flexd-nav {
    padding-top: 66px;
    height: 294px;
    background-color: #373738;
    color: #fff;

    .titleBox {
        .top {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;

            .jobName {
                display: flex;
                gap: 40px;

                h3 {
                    font-size: 36px;

                    &.salary {
                        color: #F33535;
                    }
                }
            }

            .tags {
                display: flex;
                justify-content: right;
                align-items: start;
                gap: 16px;

                .tag {
                    display: inline-block;
                    padding: 4px 10px;
                    background: rgba(240, 240, 240, 0.10);
                    border-radius: 4px;
                }
            }
        }

        .bottom {
            display: flex;
            gap: 22px;
            font-size: 16px;
            margin-bottom: 48px;

            .address::before,
            .jobTime::before,
            .academic::before,
            .createTime::before {
                content: '';
                display: inline-block;
                vertical-align: middle;
                width: 16px;
                height: 16px;
                background-size: 100% 100%;
            }

            .address::before {
                background-image: url('@/assets/images/地址 icon@2x.png');
            }

            .jobTime::before {
                background-image: url('@/assets/images/工作年限 icon@2x.png');
            }

            .academic::before {
                background-image: url('@/assets/images/学历 icon@2x.png');
            }

            .createTime::before {
                background-image: url('@/assets/images/Frame@2x.png');
            }
        }

        .operation {
            display: flex;
            justify-content: left;
            align-items: center;
            column-gap: 16px;

            .more {
                display: flex;
                justify-content: center;
                align-items: center;
                background-color: #303132;
                width: 52px;
                height: 52px;


                img {
                    width: 24px;
                    height: 24px;
                }
            }

            .collect {
                display: flex;
                justify-content: center;
                background-color: #303132;
                align-items: center;
                gap: 2px;
                width: 132px;
                height: 52px;

                img {
                    width: 18px;
                }

                span {
                    background: var(--background-golden);
                    font-size: 20px;
                    font-weight: 800;
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }
            }

            .communication {
                display: flex;
                justify-content: center;
                align-items: center;
                color: #fff;
                font-size: 20px;
                border-radius: 8px;
                width: 176px;
                height: 52px;
                background: var(--background-golden);
            }
        }
    }
}

.breadcrumbBox {
    .homeIcon {
        width: 18px;
        vertical-align: top;
        margin-right: -2px;
    }
}

.contentBox {
    background-color: #f1f3f8;
    padding: 31px 0 40px 0;

    .content {
        display: flex;
        justify-content: space-between;
        align-items: start;
        column-gap: 24px;

        .left {
            flex: 2;
        }

        .right {
            flex: 1;
        }
    }
}
</style>