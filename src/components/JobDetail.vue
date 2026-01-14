<template>
    <div class="job-box">
        <div class="title">
            <div class="top">
                <div class="left">
            
                    <h3 v-if="positionItem.name">{{ positionItem.title ? positionItem.title : positionItem.name }}</h3>
                    <h3 class="salary" v-if="positionItem.salaryDown && positionItem.salaryUp">{{ salaryFormat(positionItem.salaryDown) }}-{{
                        salaryFormat(positionItem.salaryUp)}}k</h3>
                        <!-- <h3 v-else class="salary">薪资范围暂无</h3> -->
                </div>
                <div class="right">
                    <!-- <div class="more goldenBorder">
                        <img src="@/assets/images/更多 icon@2x.png">
                    </div> -->
                   <!--  <div class="collect goldenBorder">
                        <img src="@/assets/images/未收藏 icon@2x.png">
                        <span>
                            收藏
                        </span>
                    </div>-->
                    <div @click="chat" class="communication">立即申请</div>
                    <ReaumeDrawer @success="success" v-model="openReaume"></ReaumeDrawer>
                </div> 
            </div>
            <div class="bottom">
                <!-- <div class="address">
                    {{ positionItem.city }}·{{ positionItem.location }}
                </div> -->
                <div class="jobTime" v-if="positionItem.workExperience">
                    <span v-if="positionItem.workExperience =='LT_1_YEAR'" class="tag">1年以下</span>
                    <span v-else-if="positionItem.workExperience =='ONE_TO_THREE'" class="tag">1~3年</span>
                    <span v-else-if="positionItem.workExperience =='THREE_TO_FIVE'" class="tag">3~5年</span>
                    <span v-else-if="positionItem.workExperience =='FIVE_TO_EIGHT'" class="tag">5~8年</span>
                    <span v-else-if="positionItem.workExperience =='EIGHT_TO_TEN'" class="tag">8~10年</span>
                    <span v-else-if="positionItem.workExperience =='GT_TEN'" class="tag">10年以上</span>
                    <span v-else-if="positionItem.workExperience =='ANY'" class="tag">经验不限</span>
                </div>
                <div class="academic" v-if="positionItem.education">
                    <span v-if="positionItem.education=='DOCTOR'">博士</span>
                    <span v-else-if="positionItem.education=='MASTER'">硕士</span>
                    <span v-else-if="positionItem.education=='BACHELOR'">本科</span>
                    <span v-else-if="positionItem.education=='JUNIOR_COLLEGE'">大专</span>
                    <span v-else-if="positionItem.education=='HIGH_SCHOOL'">高中</span>
                    <span v-else-if="positionItem.education=='ANY'">学历不限</span>
                  
                </div>
                <div class="createTime">
                    {{ getDateDistanceInfoSimple(positionItem.releaseDate) || '发布日期暂无' }}
                </div>
            </div>
        </div>
        <div class="detail">
            <div class="nav-title">
                <div>
                   <h3>职位描述</h3> 
                    <div class="tagbox">
                        <span v-if="positionItem.benefits!=''">
                            <span v-for="(item, index) in positionItem.benefitTags" :key="index" class="tag" style="margin-right:10px">{{item}}</span>

                        </span>
                    
                        <span v-if="positionItem.positionTags!=''">
                            <span v-for="(item, index) in positionItem.positionTagList" :key="index"  class="tag" style="margin-right:10px">{{ item }}</span>
   
                        </span>
                        <span v-if="positionItem.type" class="tag">
                            {{ positionItem.type }}
                        </span>
                    </div>                  
                </div>
                
                <div class="get-code">
                    <img class="code" src="@/assets/images/企业微信二维码.png">
                    <p>免费咨询顾问<br>获取更多信息</p>
                </div>
            </div>

            
            <div class="introduction" v-html="formattedText(positionItem.description) || '无职位描述'" style="border-bottom: none;"></div>

            <div class="nav-title">
                任职要求
            </div>

            
            <div class="introduction" v-html="formattedText(positionItem.requirement) || '无任职要求'"></div>
            
            <div class="sourceBox">
                <div class="user">
                    <img class="pic" src="@/assets/images/头像7_1@2x.png">
                    <div class="info">
                        <div class="top">
                            <h3>{{ positionItem.hrName }}</h3>
                            <span class="time">三分钟前在线</span>
                            <span>已实名</span>
                            <span>企业认证</span>
                        </div>
                        <div class="bottom">
                            <span class="uselink">{{ positionItem.companyName }}</span> · CEO
                        </div>
                    </div>
                </div>
                <!-- <div class="get-code">
                    <img class="code" src="@/assets/images/微信扫码 icon_1@2x.png">
                    <span>扫码与老板随时沟通</span>
                </div> -->
            </div>
        </div>
        <div class="mapBox" v-if="positionItem.cityArr">
            <div class="nav-title">
                <h3>工作地址</h3>
            </div>
            <div class="address" style="margin-top: 16px;">
                <img class="icon" src="@/assets/images/定位icon@2x.png">
             
                <p>
                    <span v-if="positionItem.cityArr[1] !='市辖区'">
                        {{positionItem.cityArr[1]}}·{{positionItem.cityArr[2]}}·{{positionItem.cityArr[3]}}<span v-if="positionItem.location"> ·{{ positionItem.location }} </span>
                    </span>
                    <span v-if="positionItem.cityArr[1] =='市辖区'">
                        {{positionItem.cityArr[0]}}·{{positionItem.cityArr[2]}}·{{positionItem.cityArr[3]}}<span v-if="positionItem.location">·{{ positionItem.location }}</span>
                    </span>
                </p>
            </div>
            <!-- <div class="mapCtx">
                <div class="ctx"></div>
            </div> -->
        </div>
        <!-- <JobInfo v-model='positions'></JobInfo> -->
        <div class="moreDetail">
            <a href="JavaScript:;" @click="gotoDetail" class="moreBtn uselink">查看岗位详情</a>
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
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { ref, onMounted,  inject } from 'vue';
import JobInfo from '@/views/position/Detail/components/JobInfo.vue'
import { ElMessage } from 'element-plus';
import ReaumeDrawer from '@/views/Other/Resume/ReaumeDrawer.vue';
import PromptModel from '@/components/PromptModel_white.vue'
import { applyPositionAPI } from '@/apis/application';
import { getDefaultResumeAPI } from '@/apis/user';
import { getCompanyBusinessInfo } from '@/apis/company'
import { useUserStore } from '@/stores/user';
const positions = ref([])
const business = ref({})
const prompModel = ref(false)
const userStore = useUserStore();
const props = defineProps({
    positionItem: { default: {}, type: Object }
})
positions.value = props.positionItem
console.log('职详', positions)
const openReaume = ref(false)
// onMounted(()=>{
//     getCompanyBusinessInfos()
// })
//获取工商信息
// const getCompanyBusinessInfos = async() => {
//    console.log('props', props)
//    business.value = await getCompanyBusinessInfo(props.positionItem.companyId)
//   console.log('工商', business)
// }
const formattedText = (text) => {
  if (!text) return ''
  return text.replace(/\n{2,}/g, '<br />')
}
const success = (e) => {
    userStore.userInfo.hasResume = 1;
}

// 注入聊天功能
const globalChat = inject('chat');
const { chatWithHr } = globalChat || {};

const emit = defineEmits(['chat']);

const chat = async () => {
    console.log('========================================');
    console.log('💬 [JobDetail-立即沟通] 点击立即沟通按钮');
    console.log('💬 [JobDetail-立即沟通] 职位信息:', props.positionItem);
    
    // 检查是否登录
    if (!userStore.userInfo || !userStore.userInfo.id) {
        ElMessage.warning('请先登录');
        console.warn('💬 [JobDetail-立即沟通] 用户未登录');
        return;
    }
    
    const positionId = props.positionItem.id;
    const hrUserId = props.positionItem.userId || props.positionItem.hrId || props.positionItem.hrUserId;
    
    console.log('💬 [JobDetail-立即沟通] 职位ID:', positionId);
    console.log('💬 [JobDetail-立即沟通] HR用户ID:', hrUserId);
    
    if (!hrUserId) {
        ElMessage.error('无法获取HR信息');
        console.error('💬 [JobDetail-立即沟通] 职位信息中没有HR用户ID');
        return;
    }
    
    try {
        // 第一步：获取默认简历ID
        let resumeId = 0;
        
        try {
            const resumeRes = await getDefaultResumeAPI();
            console.log('💬 [JobDetail-立即沟通] 获取默认简历成功:', resumeRes);
            if(!resumeRes.data){
                prompModel.value=true           
                return
            }
            resumeId = resumeRes.data?.id || resumeRes.data?.resumeId || 0;
        } catch (resumeError) {
            // 如果获取失败，则终止申请流程
        }

        if(resumeId == 0){
            ElMessage.error('请先创建简历后再申请职位');
            return;
        }
        // 第二步：申请职位
        const applyData = {
            positionId: positionId,
            resumeId: resumeId,
            coverLetter: '你好'
        };
        const applyRes = await applyPositionAPI(applyData);
        console.log('applyRes', applyRes)
        if(applyRes?.code==200){
            ElMessage.success('申请已送达，可联系顾问跟踪最新进展！');
        }
        
    } catch (error) {
        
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
                // if(userStore.userInfo && userStore.userInfo.hasResume==0){
                //     openReaume.value = true
                // }
             //   ElMessage.error(errorMsg);
            }
        } else if (error.response?.status === 401) {
            ElMessage.error('请先登录');
        } else {
            ElMessage.error(errorMessage);
        }
    }

}
//点击确定去创建简历
const submit = () => {
    prompModel.value = false
    openReaume.value = true
}
// 新窗口打开详情页
const router = useRouter()
const gotoDetail = () => {
    const route = router.resolve({ path: `/position/detail/${props.positionItem.id}` });
    window.open(route.href, '_blank');
}
// 新窗口打开公司信息
const gotoComp = () => {
    const route = router.resolve({ path: `/comany/${props.positionItem.companyId}` });
    window.open(route.href, '_blank')
}

// 薪水格式化
const salaryFormat = (num) => {
    if (isNaN(num)) return num
    return num > 9999 ? (num / 1000) + 'k' : num
}

// 获取日期距离
function isToday(targetDate, now) {
    return (
        targetDate.getDate() === now.getDate() &&
        targetDate.getMonth() === now.getMonth() &&
        targetDate.getFullYear() === now.getFullYear()
    )
}
function getDateDistanceInfoSimple(dateString) {
    if (!dateString) return '未知'
    const targetDate = new Date(dateString.replace(/-/g, '/'))
    const now = new Date()
    const timeDiff = now - targetDate

    if (timeDiff < 0) return '未来时间'
    if (isNaN(targetDate.getTime())) return '无效日期'

    const seconds = Math.floor(timeDiff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)
    const months = Math.floor(days / 30)
    const years = Math.floor(months / 12)

    if (seconds < 60) return '刚刚'
    if (minutes < 60) return `${minutes}分钟前`
    if (hours < 24) return `${hours}小时前`
    if (isToday(targetDate, now)) return '今日内'
    if (days === 1) return '1天前'
    if (days < 30) return `${days}天前`
    if (months === 1) return '1月前'
    if (months < 12) return `${months}月前`
    if (years === 1) return '1年前'
    return `${years}年前`
}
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
.goldenBorder {
    z-index: 1;
    position: relative;
}

.goldenBorder::before {
    content: '';
    position: absolute;
    z-index: -1;
    top: -1px;
    left: -1px;
    right: -1px;
    bottom: -1px;
    background: linear-gradient(90deg, #b58542, #dfbd81);
    border-radius: 8px;
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: exclude;
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    padding: 1px;
}

.job-box {
    width: 100%;
    overflow: hidden;
    min-height: 200px;
    border-radius: 30px;
    padding-bottom: 24px;
    background-color: #fff;

    .title {
        padding: 0 32px;
        padding-top: 30px;
        display: flex;
        flex-direction: column;
        height: 131px;
        border-bottom: 1px solid #e0e0e0;
        width: 100%;

        .top {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            margin-bottom: 16px;

            .left {
                display: flex;
                gap: 32px;
                font-weight: 800;

                h3 {
                    font-size: 28px;
                }

                h3.salary {
                    color: #F33535;
                }
            }

            .right {
                display: flex;
                justify-content: right;
                align-items: center;
                column-gap: 16px;

                .more {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 40px;
                    height: 40px;


                    img {
                        width: 24px;
                        height: 24px;
                    }
                }

                .collect {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 2px;
                    width: 104px;
                    height: 41px;

                    img {
                        width: 18px;
                    }

                    span {
                        background: var(--background-golden);
                        font-size: 18px;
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
                    font-size: 18px;
                    border-radius: 8px;
                    width: 120px;
                    height: 41px;
                    background: var(--background-golden);

                    &:hover{
                        opacity: 0.9;
                    }
                }
            }
        }

        .bottom {
            display: flex;
            gap: 22px;
            font-size: 16px;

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
    }

    .detail {
        padding: 30px 0;
        padding-top: 30px;

        .nav-title {
            padding: 0 32px;
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;

            h3 {
                font-size: 24px;
            }

            .get-code {
                display:flex;
                flex-direction: column;
                align-items: center;
                img.code {
                    width: 86px;
                    height:86px;
                }

                p {
                    color: #666666;
                    font-size: 16px;
                }
            }

        }

        .tagbox {
          /*  padding: 0 32px;*/
            margin: 16px 0;
      //      display: flex;
            column-gap: 17px;
        //    flex-wrap: wrap;

            span.tag {
                display: inline-block;
                padding: 4px 8px;
                color: #666666;
                background: #f0f0f0;
                border-radius: 4px;
                font-size: 16px;
            }
        }

        .introduction {
            padding: 12px 32px;
            font-size: 16px;
            line-height:28px;
            border-bottom: 1px solid #e0e0e0;
           
        }
    }

    .sourceBox {
        padding: 0 32px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 104px;
        border-bottom: 1px solid #e0e0e0;

        .user {
            height: 100%;
            display: flex;
            align-items: center;

            img.pic {
                width: 48px;
                height: 48px;
                margin-right: 8px;
            }

            .info {
                .top {
                    display: flex;
                    column-gap: 4px;

                    h3 {
                        font-size: 20px;
                    }

                    span {
                        border-radius: 8px;
                        display: inline-block;
                        font-size: 14px;
                        padding: 2px 10px;
                        background-color: #f2f2f2;
                    }
                }

                .bottom {
                    font-size: 14px;
                }
            }
        }

        .get-code {
            img.code {
                width: 14px;
                height: 14px;
                vertical-align: middle;
                margin-right: 5px;
            }

            span {
                font-size: 16px;
                color: #666;
            }
        }
    }

    .mapBox {
        padding-bottom: 26px;

        .nav-title {
            padding: 0 32px;
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;

            h3 {
                font-size: 24px;
            }

            .get-code {
                img.code {
                    width: 14px;
                    margin-right: 5px;
                }

                span {
                    color: #666666;
                    font-size: 16px;
                }
            }

        }

        .address {
            padding: 0 32px;
            display: flex;
            justify-content: start;
            align-items: center;

            p {
                font-size: 20px;
                font-weight: 800;
            }

            img.icon {
                width: 18px;
                margin-right: 5px;
            }
        }

        .mapCtx {
            margin: 16px 0;
            height: 176px;
            padding: 0 32px;

            div.ctx {
                border-radius: 20px;
                height: 100%;
                background-color: #e0e0e0;
            }
        }
    }

    .moreDetail {
        display: flex;
        justify-content: center;

        .moreBtn {
            display: flex;
            justify-content: center;
            align-items: center;
            color: #666666;
            width: 156px;
            height: 45px;
            border: 1px solid #666666;
            border-radius: 8px;
        }
    }
}
</style>