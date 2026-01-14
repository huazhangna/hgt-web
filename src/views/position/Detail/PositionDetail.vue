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
                       <span v-if="detail.education=='HIGH_SCHOOL'">高中以下</span>  
                       <span v-else-if="detail.education=='JUNIOR_COLLEGE'">大专</span>  
                       <span v-else-if="detail.education=='BACHELOR'">本科</span>  
                       <span v-else-if="detail.education=='MASTER'">硕士</span>  
                       <span v-else-if="detail.education=='DOCTOR'">博士</span> 
                     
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
import { ref, onMounted, toRaw, watch, inject } from 'vue';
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

const route = useRoute()
const userStore = useUserStore();
const openReaume = ref(false)
const prompModel = ref(false)
//公司信息
const compInfo = ref({})
// 初始化目标日期（空值，后续动态赋值）
const targetDate = ref('');

const success = (e) => {
    userStore.userInfo.hasResume = 1;
}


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

 idd.value = route.params.id
 onMounted(()=>{
    getPositionInfo(idd.value)
 })
 const getPositionInfo = async(id) => {
    const res = await getPositionItemAPI(id)
    console.log('详', res)
    detail.value = res.data
    detail.value.releaseDate = (detail.value.releaseDate).substring(0,10)
    detail.value['benefitsArr'] = detail.value.benefits.split(',')
    detail.value['cityArr'] = detail.value.city.split(',')
    detail.value['positionTagsArr'] = detail.value.positionTags.split(',')
    getCompanyInfos(detail.value.companyId)
  
 }

const router = useRouter()
const gotoComp = () => {
    const route = router.resolve({ path: `/comany/${detail.value.companyId}` });
    window.open(route.href, '_blank')
}

 //根据id 获取公司信息
 const getCompanyInfos = async(companyId) =>{
    compInfo.value = await getCompanyInfo(companyId)
    if(compInfo.value.companyAlbum){
      compInfo.value['companyAlbumArr'] = compInfo.value.companyAlbum.split(',')
    }

    if(compInfo.value.companyBenefits){
      compInfo.value['companyBenefitsArr'] = compInfo.value.companyBenefits.split(',')
    }

 }



// 注入聊天功能
const globalChat = inject('chat');


if (!globalChat) {
  console.error('❌ [聊天注入] globalChat 注入失败！');
} else {
  console.log('✅ [聊天注入] globalChat 注入成功');
}

const { chatWithHr } = globalChat || {};

if (!chatWithHr) {
  console.error('❌ [聊天注入] chatWithHr 函数不存在！');
} else {
  console.log('✅ [聊天注入] chatWithHr 函数存在');
}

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
        // ElMessage.success('申请成功，正在为您打开聊天窗口...');
        if(applyRes?.code==200){
          ElMessage.success('申请已送达，可联系顾问跟踪最新进展！');
        }
        
        
        // 第三步：发起聊天
        console.log('💬 [JobDetail-立即沟通] 步骤3：发起与HR的聊天');
        
        // if (chatWithHr) {
        //     await chatWithHr(hrUserId);
        //     console.log('💬 [JobDetail-立即沟通] 聊天窗口已打开');
        // } else {
        //     // 兼容旧方式，触发 emit
        //     emit("chat", detail);
        // }
        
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

// 职位详情数据
const positionDetail = ref(null);
const loading = ref(false);

const getPositionDetail = async () => {
  if (!route.params.id) {
    ElMessage.error('职位ID不存在');
    return;
  }
  
  try {
    loading.value = true;
    const res = await getPositionItemAPI(route.params.id);
    positionDetail.value = res.data;

  } catch (error) {

    ElMessage.error('获取职位详情失败');
  } finally {
    loading.value = false;
  }
};

// 立即沟通功能（申请职位 + 发起聊天）
const handleChatClick = async () => {
  alert('点击了立即沟通按钮'); // 测试按钮是否被点击

  
  // 检查是否登录
  if (!userStore.userInfo || !userStore.userInfo.id) {
    ElMessage.warning('请先登录');

    return;
  }
  
  if (!positionDetail.value) {
    ElMessage.warning('请先加载职位详情');
    return;
  }
  
  
  // 从职位详情中获取HR的userId
  const hrUserId = positionDetail.value.userId || positionDetail.value.hrId || positionDetail.value.hrUserId;
  const positionId = positionDetail.value.id;
  
  
  if (!hrUserId) {
    ElMessage.error('无法获取HR信息，请联系客服');
    console.error('💬 [立即沟通] 职位详情中没有HR用户ID');
    return;
  }
  
  try {
    // 第一步：获取默认简历ID
    console.log('💬 [立即沟通] 步骤1：获取默认简历');
    let resumeId = 0;
    
    try {
      const resumeRes = await getDefaultResumeAPI();
      console.log('💬 [立即沟通] 获取默认简历成功:', resumeRes);
      resumeId = resumeRes.data?.id || resumeRes.data?.resumeId || 0;
      console.log('💬 [立即沟通] 简历ID:', resumeId);
    } catch (resumeError) {
      console.warn('💬 [立即沟通] 获取默认简历失败，使用0作为简历ID:', resumeError);
      // 如果获取失败，继续使用0
    }
    
    // 第二步：申请职位
    console.log('💬 [立即沟通] 步骤2：开始申请职位');
    
    const applyData = {
      positionId: positionId,
      resumeId: resumeId,
      coverLetter: '你好' // 默认求职信
    };
    
    console.log('💬 [立即沟通] 申请数据:', applyData);
    
    const applyRes = await applyPositionAPI(applyData);
    console.log('💬 [立即沟通] 申请职位成功:', applyRes);
    ElMessage.success('申请成功，正在为您打开聊天窗口...');
    

    
    // await chatWithHr(hrUserId);
  
    
  } catch (error) {
    console.error('💬 [立即沟通] 操作失败:', error);
    console.error('💬 [立即沟通] 错误详情:', error.response?.data);
    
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
        // 即使申请失败（已申请过），仍然可以发起聊天
        /* try {
          // await chatWithHr(hrUserId);
        } catch (chatError) {
          ElMessage.error('打开聊天失败，请稍后重试');
        } */
      } else {
        ElMessage.error(errorMessage);
      }
    } else if (error.response?.status === 401) {
      ElMessage.error('请先登录');
    } else {
      ElMessage.error(errorMessage);
    }
  }

};

// 组件挂载时获取职位详情
onMounted(() => {
  getPositionDetail();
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