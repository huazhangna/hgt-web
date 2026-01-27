<template>
    <div class="flexd-nav">
     
        <div class="titleBox">
            <div class="w">
                <div class="top">
                    <div class="jobName">
                        <h3>{{detail.name}}</h3>
                        <h3 class="salary">{{detail.salaryDown}}-{{detail.salaryUp}}k</h3>
                    </div>
                    <div class="tags">
                        <span class="tag" v-for="(item, index) in detail.benefitsArr" :key="index">{{item}}</span>

                        <!-- <span class="tag" @click="gotoComp">··· </span> -->
                    </div>
                </div>
                <div class="bottom" >
              
                    <div class="address" v-if="detail.city != '' && detail.cityArr">
                      <span v-if="detail.cityArr[1] != '市辖区'">
                        {{detail.cityArr[1]}}·{{detail.cityArr[2]}}·{{detail.cityArr[3]}}
                      </span>
                      <span v-if="detail.cityArr[1] == '市辖区'">
                        {{detail.cityArr[0]}}·{{detail.cityArr[2]}}·{{detail.cityArr[3]}}
                      </span>
                                    
                  </div>


                    <div class="jobTime" v-if="detail.workExperience">
                        <span v-if="detail.workExperience =='LT_1_YEAR'" class="tag">1年以下</span>
                        <span v-else-if="detail.workExperience =='ONE_TO_THREE'" class="tag">1~3年</span>
                        <span v-else-if="detail.workExperience =='THREE_TO_FIVE'" class="tag">3~5年</span>
                        <span v-else-if="detail.workExperience =='FIVE_TO_EIGHT'" class="tag">5~8年</span>
                        <span v-else-if="detail.workExperience =='EIGHT_TO_TEN'" class="tag">8~10年</span>
                        <span v-else-if="detail.workExperience =='GT_TEN'" class="tag">10年以上</span>
                        <span v-else-if="detail.workExperience =='ANY'" class="tag">经验不限</span>
                      
                    </div>
                    <div class="academic" v-if="detail.education">
                       <span>{{ educationMap[detail.education] || detail.education }}</span>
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
                    <div @click="chat" class="communication">立即申请</div>
                    <ReaumeDrawer @success="success" v-model="openReaume"></ReaumeDrawer>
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
                    <JobInfo v-model:detail="detail" v-model="compInfo"></JobInfo>
                    <!-- 职位推荐 -->
                    <!-- <JobRecommend></JobRecommend> -->
                </div>
                <div class="right">
                    <!-- 公司信息 -->
                    <CompanyDes v-model="compInfo" v-model:detail="detail"></CompanyDes>
                    <!-- 工作时间及优势 -->
                    <TimeOrAdv v-model="compInfo"></TimeOrAdv>
                    <!-- 相似职位 -->
                    <!-- <SimilarPositions></SimilarPositions> -->
                    <!-- 广告栏 -->
                    <!-- <AdverView></AdverView> -->
                </div>
            </div>
        </div>
    </div>
    <PromptModel v-model="prompModel">
      <template #title>
          <h3 class="tip">请创建简历后再申请</h3>
      </template>
      <template #default>     
          <div class="btnBox">
              <div class="btn goldenBorder close" @click="prompModel = false">
                  <span>取消</span>
              </div>
              <div class="btn suss" @click="submit">
                  <span>确认</span>
              </div>
          </div>
      </template>
  </PromptModel>
    <FooterView></FooterView>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import FooterView from '@/components/FooterView.vue';
import TimeOrAdv from '@/components/TimeOrAdv.vue'
import { ref, onMounted, watch, inject } from 'vue';
import { getPositionItemAPI } from '@/apis/position'
import { getCompanyInfo } from '@/apis/company'
import ReaumeDrawer from '@/views/Other/Resume/ReaumeDrawer.vue';
import PromptModel from '@/components/PromptModel_white.vue'
import JobInfo from './components/JobInfo.vue';
import JobRecommend from './components/JobRecommend.vue';
import PositionDes from './components/PositionDes.vue';
import CompanyDes from './components/CompanyDes.vue';
import SimilarPositions from './components/SimilarPositions.vue';
import AdverView from '@/components/adverView.vue';
import Breadcrumb from '@/components/Breadcrumb.vue';
import { applyPositionAPI } from '@/apis/application';
import { getDefaultResumeAPI } from '@/apis/user';
import { useUserStore } from '@/stores/user';
import { ElMessage } from 'element-plus';

// 工作经验映射表
const workExperienceMap = {
  'LT_1_YEAR': '1年以下',
  'ONE_TO_THREE': '1~3年',
  'THREE_TO_FIVE': '3~5年',
  'FIVE_TO_EIGHT': '5~8年',
  'EIGHT_TO_TEN': '8~10年',
  'GT_TEN': '10年以上',
  'ANY': '经验不限'
};

// 学历映射表
const educationMap = {
  'HIGH_SCHOOL': '高中以下',
  'JUNIOR_COLLEGE': '大专',
  'BACHELOR': '本科',
  'MASTER': '硕士',
  'DOCTOR': '博士'
};

const route = useRoute()
const userStore = useUserStore();
const openReaume = ref(false)
const prompModel = ref(false)
//公司信息
const compInfo = ref({})

const success = (e) => {
    userStore.userInfo.hasResume = 1;
}

// 判断日期是否为今天
const isToday = (date) => {
  const target = new Date(date);
  const today = new Date();
  return (
    target.getFullYear() === today.getFullYear() &&
    target.getMonth() === today.getMonth() &&
    target.getDate() === today.getDate()
  );
};

const router = useRouter()
const gotoComp = () => {
    const route = router.resolve({ path: `/comany/${detail.value.companyId}` });
    window.open(route.href, '_blank')
}

// 根据id 获取公司信息
const getCompanyInfos = async(companyId) =>{
    compInfo.value = await getCompanyInfo(companyId)
    if(compInfo.value.companyAlbum){
      compInfo.value['companyAlbumArr'] = compInfo.value.companyAlbum.split(',')
    }

    if(compInfo.value.companyBenefits){
      compInfo.value['companyBenefitsArr'] = compInfo.value.companyBenefits.split(',')
    }
}

// 职位详情数据
const detail = ref({})
const loading = ref(false);

// 获取职位详情
const getPositionInfo = async(id) => {
  if (!id) {
    ElMessage.error('职位ID不存在');
    return;
  }
  
  try {
    loading.value = true;
    const res = await getPositionItemAPI(id)
    detail.value = res.data
    detail.value.releaseDate = (detail.value.releaseDate).substring(0,10)
    detail.value['benefitsArr'] = detail.value.benefits.split(',')
    detail.value['cityArr'] = detail.value.city.split(',')
    detail.value['positionTagsArr'] = detail.value.positionTags.split(',')
    getCompanyInfos(detail.value.companyId)
  } catch (error) {
    ElMessage.error('获取职位详情失败');
    console.error('获取职位详情失败:', error);
  } finally {
    loading.value = false;
  }
}

// 立即沟通功能
const chat = async () => {
    console.log('========================================');
    console.log('💬 [JobDetail-立即沟通] 点击立即沟通按钮');
    console.log('💬 [JobDetail-立即沟通] 职位信息:', detail);
    
    // 检查是否登录
    if (!userStore.userInfo || !userStore.userInfo.id) {
        ElMessage.warning('请先登录');
        console.warn('💬 [JobDetail-立即沟通] 用户未登录');
        return;
    }
    
    const positionId = detail.value.id;
    const hrUserId = detail.value.userId || detail.value.hrId || detail.value.hrUserId;
    
    console.log('💬 [JobDetail-立即沟通] 职位ID:', positionId);
    console.log('💬 [JobDetail-立即沟通] HR用户ID:', hrUserId);
    
    if (!hrUserId) {
        ElMessage.error('无法获取HR信息');
        console.error('💬 [JobDetail-立即沟通] 职位信息中没有HR用户ID');
        return;
    }
    
    try {
        // 第一步：获取默认简历ID
        console.log('💬 [JobDetail-立即沟通] 步骤1：获取默认简历');
        let resumeId = 0;
        
        try {
            const resumeRes = await getDefaultResumeAPI();
            console.log('💬 [JobDetail-立即沟通] 获取默认简历成功:', resumeRes);
            if(!resumeRes.data){
                prompModel.value=true           
                return
            }
            resumeId = resumeRes.data?.id || resumeRes.data?.resumeId || 0;
            console.log('💬 [JobDetail-立即沟通] 简历ID:', resumeId);
        } catch (resumeError) {
            console.warn('💬 [JobDetail-立即沟通] 获取默认简历失败，使用0作为简历ID:', resumeError);
            // 如果获取失败，继续使用0
        }
        
        // 第二步：申请职位
        console.log('💬 [JobDetail-立即沟通] 步骤2：开始申请职位');
        
        const applyData = {
            positionId: positionId,
            resumeId: resumeId,
            coverLetter: '你好'
        };
        
        console.log('💬 [JobDetail-立即沟通] 申请数据:', applyData);
        
        const applyRes = await applyPositionAPI(applyData);
        console.log('💬 [JobDetail-立即沟通] 申请职位成功:', applyRes);
        if(applyRes?.code==200){
          ElMessage.success('申请已送达，可联系顾问跟踪最新进展！');
        }
        
    } catch (error) {
        console.error('💬 [JobDetail-立即沟通] 操作失败:', error);
        console.error('💬 [JobDetail-立即沟通] 错误详情:', error.response?.data);
        
        // 提取错误信息，优先使用后端返回的具体错误信息
        let errorMessage = '申请失败，请稍后重试';
        
        // 优先从错误响应中提取错误信息
        if (error.response?.data?.message) {
            // 后端返回的具体错误信息（如："一周内已申请过该职位，请勿重复申请"）
            errorMessage = error.response.data.message;
        } else if (error.message && error.message !== 'Request failed with status code 400') {
            // 如果错误对象本身有 message，且不是通用的 HTTP 错误信息，使用它
            errorMessage = error.message;
        }
        
        // 根据错误类型给出提示
        if (error.response?.status === 400) {
            // 检查是否是重复申请的错误
            if (errorMessage.includes('已申请') || errorMessage.includes('重复') || errorMessage.includes('一周内')) {
                // 显示后端返回的具体错误信息
                ElMessage.warning(errorMessage);
            } else {
                if(userStore.userInfo && userStore.userInfo.hasResume==0){
                    openReaume.value = true
                }
                // 显示其他错误信息
                ElMessage.error(errorMessage);
            }
        } else if (error.response?.status === 401) {
            ElMessage.error('请先登录');
        } else {
            ElMessage.error(errorMessage);
        }
    }
    
    console.log('========================================');
}

//点击确定去创建简历
const submit = () => {
    prompModel.value = false
    openReaume.value = true
}

// 组件挂载时获取职位详情
onMounted(()=>{
    getPositionInfo(route.params.id)
});
 
// 面包屑自动生成导航
const breadcrumbList = ref([])
watch(
  () => detail.value.title, // 监听 title 变化
  (newTitle) => {
    if (newTitle) {
   
      let matched = route.matched.filter(item => item.meta && item.meta.title)
    // 二次校验替换
    matched = matched.map((item) => {
   
        if (item.meta.title == '职位列表') {
          if(detail.value.cityArr[1] != '市辖区'){
            item.meta.title = detail.value.cityArr[1] ? detail.value.cityArr[1] + '招聘·'+ detail.value.title+'招聘' : detail.value.title+'招聘'
         //   item.path += '?keyword=' +detail.value.cityArr[1]+'招聘·'+detail.value.title+'招聘'            
          }
          if(detail.value.cityArr[1] == '市辖区'){
            item.meta.title = detail.value.cityArr[0] ? detail.value.cityArr[0] + '招聘·'+ detail.value.title+'招聘' : detail.value.title+'招聘'
          //  item.path += '?keyword=' +detail.value.cityArr[0]+'招聘·'+detail.value.title+'招聘'            
          }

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
  .tip {
    font-size: 24px;
}
.btnBox {
    width:300px;
    margin-top: 32px;
    display: flex;
    justify-content: end;
    align-items: center;
    gap: 16px;

    .btn {
        font-weight: 800;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 8px;
        width: 112px;
        height: 46px;

        &.close {
            background-color: #fff;

            span {
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                background-image: var(--background-golden);
            }
        }

        &.suss {
            background-image: var(--background-golden);
            color: #fff;
        }
    }
}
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

                &:hover{
                  opacity: 0.9;
                }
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