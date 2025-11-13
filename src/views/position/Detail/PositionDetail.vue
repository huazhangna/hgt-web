<template>
    <div class="flexd-nav">
        <div class="titleBox">
            <div class="w">
                <div class="top">
                    <div class="jobName">
                        <h3>{{detail.name}}</h3>
                        <h3 class="salary">{{detail.salaryDown}}-{{detail.salaryUp}}K</h3>
                    </div>
                    <div class="tags">
                        <span class="tag" v-for="(item, index) in detail.benefitsArr" :key="index">{{item}}</span>

                        <span class="tag" @click="gotoComp">··· </span>
                    </div>
                </div>
                <div class="bottom" v-if="detail.cityArr">
                    <div class="address">
                        {{detail.cityArr[1]}}·{{detail.cityArr[2]}}·{{detail.cityArr[3]}}
                    </div>
                    <div class="jobTime">
                        <span v-if="detail.workExperience =='LT_1_YEAR'" class="tag">1年以下</span>
                        <span v-if="detail.workExperience =='ONE_TO_THREE'" class="tag">1~3年</span>
                        <span v-if="detail.workExperience =='THREE_TO_FIVE'" class="tag">3~5年</span>
                        <span v-if="detail.workExperience =='FIVE_TO_EIGHT'" class="tag">5~8年</span>
                        <span v-if="detail.workExperience =='EIGHT_TO_TEN'" class="tag">8~10年</span>
                        <span v-if="detail.workExperience =='GT_TEN'" class="tag">10年以上</span>
                    </div>
                    <div class="academic">
                       <span v-if="detail.education=='HIGH_SCHOOL'">高中以下</span>  
                       <span v-if="detail.education=='JUNIOR_COLLEGE'">大专</span>  
                       <span v-if="detail.education=='BACHELOR'">本科</span>  
                       <span v-if="detail.education=='MASTER'">硕士</span>  
                       <span v-if="detail.education=='DOCTOR'">博士</span> 
                    </div>
                    <div class="createTime">
                       {{ isToday(detail.releaseDate) ? '今日发布' : detail.releaseDate }} 
                    </div>
                </div>
                <div class="operation">
                    <div class="more">
                        <img src="@/assets/images/更多 icon@2x.png">
                    </div>
                    <!-- <div class="collect">
                        <img src="@/assets/images/未收藏 icon@2x.png">
                        <span>
                            收藏
                        </span>
                    </div> -->
                    <div class="communication">立即沟通</div>
                </div>
            </div>
        </div>
    </div>
    <!-- 面包屑导航 -->
    <div class="breadcrumbBox">
        <div class="w">
            <Breadcrumb :routerList="breadcrumbList" />
        </div>
    </div>
    <div class="contentBox">
        <div class="w">
            <div class="content">
                <div class="left">
                    <!-- 职位描述 -->
                  
                    <PositionDes v-model="detail"></PositionDes>
                    <!-- 公司介绍 -->
                    <JobInfo v-model="compInfo"></JobInfo>
                    <!-- 职位推荐 -->
                    <JobRecommend></JobRecommend>
                </div>
                <div class="right">
                    <!-- 公司信息 -->
                    <CompanyDes v-model="compInfo" v-model:detail="detail"></CompanyDes>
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
import { ref, onMounted, toRaw, watch } from 'vue';
import { getPositionItemAPI } from '@/apis/position'
import { getCompanyInfo } from '@/apis/company'
import JobInfo from './components/JobInfo.vue';
import JobRecommend from './components/JobRecommend.vue';
import PositionDes from './components/PositionDes.vue';
import CompanyDes from './components/CompanyDes.vue';
import SimilarPositions from './components/SimilarPositions.vue';
import AdverView from '@/components/adverView.vue';
import Breadcrumb from '@/components/Breadcrumb.vue';
import { useRouter } from 'vue-router';

//公司信息
const compInfo = ref({})
// 初始化目标日期（空值，后续动态赋值）
const targetDate = ref('');

// 随机生成一个日期（示例逻辑）
const setRandomDate = () => {
  const today = new Date();
  // 随机生成未来 30 天内的一个日期
  const randomDays = Math.floor(Math.random() * 30);
  const randomDate = new Date(today);
  randomDate.setDate(today.getDate() + randomDays);

  // 格式化为 'YYYY-MM-DD'
  const year = randomDate.getFullYear();
  const month = String(randomDate.getMonth() + 1).padStart(2, '0');
  const day = String(randomDate.getDate()).padStart(2, '0');
  targetDate.value = `${year}-${month}-${day}`;
};

// 判断函数（不变）
const isToday = (date) => {
  const target = new Date(date);
  const today = new Date();
  return (
    target.getFullYear() === today.getFullYear() &&
    target.getMonth() === today.getMonth() &&
    target.getDate() === today.getDate()
  );
};
const detail = ref({})
const idd = ref(0)
const route = useRoute()
console.log(route.params.id);
 idd.value = route.params.id
 onMounted(()=>{
    getPositionInfo(idd.value)
 })
 const getPositionInfo = async(id) => {
    const res = await getPositionItemAPI(id)
    detail.value = res.data
    detail.value.releaseDate = (detail.value.releaseDate).substring(0,10)
    detail.value['benefitsArr'] = detail.value.benefits.split(',')
    detail.value['cityArr'] = detail.value.city.split(',')
    detail.value['positionTagsArr'] = detail.value.positionTags.split(',')
    getCompanyInfos(detail.value.companyId)
    console.log("职位详情",toRaw(res), res.data, detail)
 }

const router = useRouter()
const gotoComp = () => {
    const route = router.resolve({ path: `/comany/${detail.value.companyId}` });
    window.open(route.href, '_blank')
}

 //根据id 获取公司信息
 const getCompanyInfos = async(companyId) =>{
    compInfo.value = await getCompanyInfo(companyId)
    compInfo.value['companyAlbumArr'] = compInfo.value.companyAlbum.split(',')
    console.log('公司信息', compInfo)
 }
// 面包屑自动生成导航
const breadcrumbList = ref([])
// const generateBreadcrumb = () => {
//     let matched = route.matched.filter(item => item.meta && item.meta.title)
//     // 二次校验替换
//     matched = matched.map((item) => {
//         if (item.meta.title == '职位列表') {
//             console.log("detailll", detail, detail.value, detail.value.title)
//             item.meta.title = `西安招聘·${detail.title}招聘`
//             item.path += '?keyword=西安招聘·客服经理招聘'
//         }
//         if (item.meta.title == '职位详情') {
//             item.meta.title = '教育客服经理'
//         }
//         return item
//     })
//     const home = { path: '/', meta: { title: '首页' } }
//     breadcrumbList.value = [home, ...matched]
// }
//watch(() => route.path, generateBreadcrumb, { immediate: true })
watch(
  () => detail.value.title, // 监听 title 变化
  (newTitle) => {
    if (newTitle) {
      console.log('detail.value 已加载：', detail.value.city)
      let matched = route.matched.filter(item => item.meta && item.meta.title)
    // 二次校验替换
    matched = matched.map((item) => {
        if (item.meta.title == '职位列表') {
            console.log("detailll", detail, detail.value, detail.value.title)
            item.meta.title = detail.value.cityArr[1] + '招聘·'+detail.value.title+'招聘'
            item.path += '?keyword=' +detail.value.cityArr[1]+'招聘·'+detail.value.title+'招聘'
        }
        if (item.meta.title == '职位详情') {
            item.meta.title = detail.value.name
        }
        return item
    })
    const home = { path: '/', meta: { title: '首页' } }
    breadcrumbList.value = [home, ...matched]    
      // 在这里执行依赖 detail.value 的逻辑
    }
  },
  { immediate: true }
)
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