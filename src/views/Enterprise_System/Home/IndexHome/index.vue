<template>
    <div class="base-box">
        <div class="left">
            <div class="base-user-box">
                <div class="user-info">
                    <img v-if="userInfo.avatar && userInfo.avatar != ''" :src="userInfo.avatar" class="pic">
                    <img v-else src="@/assets/images/头像7@2x.png" class="pic"> 
                    
                    <div class="user-right-box">
                        <div class="user-info-top">
                            <h3>{{userInfo.nickname || '暂无姓名'}}</h3>
                            <div class="more-info">
                                <!-- <span class="sub">{{userInfo.recruiterHrTitle || '暂无hr标题'}}</span> -->
                                <!-- <img src="@/assets/images/认证icon@2x.png" class="rz"> -->
                            </div>
                        </div>
                        <!-- <div class="user-info-buttom">
                            <div class="item phone">{{userInfo.phone || '暂无'}}</div>
                            <div class="item wx">{{userInfo.wechat || '暂无'}}</div>
                            <div class="item email">{{ userInfo.email || '暂无'}}</div>
                        </div> -->
                    </div>
                </div>
                <div class="top-statistics-box">
                    <div class="item" @click="getPositionList">
                        <img src="@/assets/images/待处理消息 icon@2x.png" class="menu-icon">
                        <div class="menu-box">
                            <div class="menu-text">在招职位</div>
                            <!-- <div class="num">{{stats?.unreadMessages ?? 0}}</div> -->
                        </div>
                        <!-- <img src="@/assets/images/更多_icon@2x.png" class="more"> -->
                    </div>
                    <div class="item" @click="fullTime">
                        <img src="@/assets/images/收到新简历 icon@2x.png" class="menu-icon">
                        <div class="menu-box">
                            <div class="menu-text">发全职</div>
                            <!-- <div class="num">{{stats?.totalApplications ?? 0}}</div> -->
                        </div>
                        <!-- <img src="@/assets/images/更多_icon@2x.png" class="more"> -->
                    </div>
                    <div class="item" @click="partTime">
                        <img src="@/assets/images/在招职位 icon@2x.png" class="menu-icon" >
                        <div class="menu-box">
                            <div class="menu-text">发兼职</div>
                            <!-- <div class="num">{{stats?.totalPositions ?? 0}}</div> -->
                        </div>
                        <!-- <img src="@/assets/images/更多_icon@2x.png" class="more"> -->
                    </div>
                     <div class="item" @click="gotoHomes">
                        <img src="@/assets/images/待面试 icon@2x.png" class="menu-icon">
                        <div class="menu-box">
                            <div class="menu-text">编辑主页</div>
                            <!-- <div class="num">暂未开通</div> -->
                        </div>
                        <!-- <img src="@/assets/images/更多_icon@2x.png" class="more"> -->
                    </div> 
                </div>
                <div class="tap-box">
                    <div class="master">
                        <img src="@/assets/images/招聘icon@2x.png" class="pen">
                        招聘大师
                    </div>
                    <div class="edit">
                        <img src="@/assets/images/上传icon@2x.png" class="edit-icon">
                    </div>
                </div>
            </div>
            <!-- <div class="dynamic-bar">
                <div class="dynamic-content">
                    <h3>最新动态</h3>
                    <span>王二妮 申请了[大客户经理]岗位，请及时查看和沟通</span>
                    <span class="time">11:30</span>
                </div>
                <span class="get-more">查看详情</span>
            </div> -->
            <div class="exp">
                <div class="exp-title">
                    <h3>人才列表</h3>
                    <div class="more">
                       <router-link to="/compsystem/expert">查看更多</router-link> 
                        <img src="@/assets/images/更多_icon@2x.png" class="more">
                    </div>
                </div>
               <Expert v-model="flag"></Expert> 
            </div>
            
            <!-- <DynamicView></DynamicView> -->
        </div>
        <div class="right">
            <div class="fast-entrance-box">
                <div class="nav-bar">
                    <h3>快捷入口</h3>
                    <img src="@/assets/images/更多_icon@2x.png" class="more">
                </div>
                <div class="fast-menu-box">
                    <!-- <div class="item" @click="$router.push({ path: '/compsystem/home/info/1' })"> -->
                        <div class="item" @click="gotoHomes">
                        <img src="@/assets/images/公司主页 icon@2x.png" class="menu-icon">
                        <span>公司主页</span>
                    </div>
                    <div class="item" @click="gotoEnterpriseAuth" v-if="!companyInfo?.recruiterCompanyVerified || companyInfo?.recruiterCompanyVerified === 0">
                        <img src="@/assets/images/企业认证 icon@2x.png" class="menu-icon">
                        <span>企业认证</span>
                    </div>
                    <div class="item" @click="gotoEnterpriseAuth" v-else>
                        <img src="@/assets/images/企业认证 icon@2x.png" class="menu-icon">
                        <span>已认证</span>
                    </div>
                    <div class="item" @click="createPosition">
                        <img src="@/assets/images/发布职位 icon@2x.png" class="menu-icon">
                        <span>发布职位</span>
                    </div>

                </div>
                <div class="fast-menu-box">  
                    <!-- <div class="item" @click="createProjectModel = true">
                        <img src="@/assets/images/发布项目 icon@2x.png" class="menu-icon">
                        <span>发布共创</span>
                    </div>
                    <div class="item">
                        <img src="@/assets/images/管理账号 icon@2x.png" class="menu-icon">
                        <span>管理账号</span>
                    </div> -->
                    <!-- <div class="item">
                        <div class="item" @click="$router.push({ path: '/compsystem/home/address' })">
                        <div class="menu-icon">
                            <img src="@/assets/images/地址管理icon@2x.png" alt="" class="icon">
                        </div>
                        <span>地址管理</span>
                    </div> -->
                    <!-- <div class="item" @click="$router.push({ path: '/compsystem/home/setting' })">
                        <div class="menu-icon">
                            <img src="@/assets/images/账号设置 icon@2x.png" alt="" class="icon">
                        </div>
                        <span>账号设置</span>
                    </div> -->
                    <!-- <div class="item">
                        <div class="menu-icon">
                            <img src="@/assets/images/招聘数据 icon@2x.png" alt="" class="icon">
                        </div>
                        <span>招聘数据</span>
                    </div> -->
                    <div class="item" @click="getPositionList">
                        <img src="@/assets/images/管理职位 icon@2x.png" class="menu-icon">
                        <span>职位管理</span>
                    </div>
                    <div class="item" @click="openDrawer = true">
                        <div class="menu-icon">
                            <img src="@/assets/images/问题反馈 icon@2x.png" alt="" class="icon">
                        </div>
                        <span>问题反馈</span>
                    </div>
                    <div class="item">
                        <div class="menu-icon" @click="prompt=true">
                            <img src="@/assets/images/我的客服 icon@2x.png" alt="" class="icon">
                        </div>
                        <span>联系顾问</span>
                    </div>
                </div>
            </div>
            <!-- <div class="calendar-box">
                <div class="nav-bar">
                    <h3>面试日历</h3>
                    <img src="@/assets/images/更多_icon@2x.png" class="more">
                </div>
                <CalendarCtx :highlighted-dates="highlightedDates"></CalendarCtx>
            </div> -->
            <div class="consultant-service">
                <div class="consultant-service-header">
                    <h3>专属顾问服务</h3>
                    <p>一对一招聘支持</p>                    
                </div>

                <img src="@/assets/images/顾问图.png" />
                <div class="consultant-service-footer">
                    <p>想招人?想催进度?直接找顾问对接，省心又高效</p>
                    <el-button class="bttn" @click="prompt=true">联系专属顾问</el-button>
                </div>
            </div>
        </div>
        <TogetherProjectDrawer v-model="createProjectModel"></TogetherProjectDrawer>
        
        <CompanyProofDrawer v-model="proofDeawer"></CompanyProofDrawer>
        <Feedback v-model="openDrawer"></Feedback>
        <PromptModel v-model="prompt">
           
                <template  #title>
                    <div class="pomp">
                        <img src="@/assets/images/联系专属顾问 icon.png" />
                        <div>
                          <h3>联系专属顾问</h3>  
                          <p>想招人?想催进度?直接找您的专属顾问对接。</p>  
                        </div>
                      
                    </div>               
                </template> 
                <template #default>
                  <div class="propBody">
                    <img src="@/assets/images/企业微信二维码.png" />
                    <p>微信扫码添加顾问</p>
                    <div class="part2">添加后请发送“<span style="color: #DFBD81;">公司名</span>+<span style="color: #DFBD81;">岗位</span>”</div>
                    <div class="part3">服务时间:周一至周五9:00-18:00</div>
                  </div>
                </template>               
           

        </PromptModel>
        <PromptModel v-model="prompt1">
           
            <template  #title>
                <div class="pomp">
                    <!-- <img src="@/assets/images/联系专属顾问 icon.png" /> -->
                    <div>
                      <h3>提示</h3>  
                      <p>检测到您当前处于【求职者】登录状态，无法直接访问<br />【企业端】管理页面。</p>  
                    </div>
                  
                </div>               
            </template> 
            <template #default>
                <div class="btnBox">
                    <div class="btn suss" @click="logout">
                        <span>退出当前登录，切换身份</span>
                    </div>
                </div>
            <!--  <div class="propBody">
                 <img src="@/assets/images/企业微信二维码.png" />
                <p>微信扫码添加顾问</p>
                <div class="part2">添加后请发送“<span style="color: #DFBD81;">公司名</span>+<span style="color: #DFBD81;">岗位</span>”</div>
                <div class="part3">服务时间:周一至周五9:00-18:00</div>
              </div> -->
            </template>               
       

    </PromptModel>
    </div>
</template>

<script setup>
import { ref, watch, onMounted, inject } from 'vue';
import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router';
import TogetherProjectDrawer from '@/views/Other/TogetherProject/TogetherProjectDrawer.vue';
import CustormerDrawer from '@/views/Other/Feedback/Custormer/CustormerDrawer.vue';
import CompanyProofDrawer from '@/views/Other/CompanyProof/CompanyProofDrawer.vue';
import Feedback from '../Feedback/index.vue'
import CalendarCtx from './components/CalendarCtx.vue';
import DynamicView from './components/DynamicView.vue';
import Expert from '@/views/Enterprise_System/Expert/index.vue'
import { getHomeInfoAPI } from '@/apis/enterpriseHome';
import PromptModel from '@/components/PromptModel_customer.vue'

const prompt = ref(false)
const prompt1 = ref(false)
const  gotoHome  = inject('gotoHome', () => {})
const  logoutFn  = inject('logoutFn', () => {})
const proofDeawer = ref(false)
const createProjectModel = ref(false)
const openDrawer = ref(false)
const flag = ref(true)
const userInfo = ref({});
const companyInfo = ref({});
const stats = ref({});
const route = useRoute()
const router = useRouter()
const highlightedDates = ref([
    '2025-09-15',
    '2025-09-20',
    '2025-09-25'
])
onMounted(()=>{
    getHomeInfo()
    getCompanyId('recruiter')  // 企业端应该使用 recruiter
    openModel()
})

//退出
const logout = async() => {
    await logoutFn()
}

const openModel = () =>{
    if(sessionStorage.getItem('RECRUITER')){
        prompt1.value = true
        setTimeout(async()=>{
            if(prompt1.value == false){
                await logout()
            }
            
        }, 6000)
        return
    }
}



//获取公司id
const getCompanyId = async(userType) => {
  const res = await gotoHome(userType)
  //  const res = await getBasicInfoAPI(userType)
   companyInfo.value = res.data
    console.log("公司id", res)
}

//公司主页
const gotoHomes = () => {
    if(sessionStorage.getItem('RECRUITER')){
        prompt1.value = true
        return
    }
    // 使用 recruiterCompanyVerified 检查公司认证状态
    // 0 表示未认证，需要跳转到认证页面
    if(companyInfo.value.recruiterCompanyVerified == 0 || companyInfo.value.recruiterCompanyVerified == null){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/home/info/1')
    }
}

//发布职位
const createPosition = () => {
    // 使用 recruiterCompanyVerified 检查公司认证状态
    // 0 表示未认证，需要跳转到认证页面
    if(companyInfo.value.recruiterCompanyVerified == 0 || companyInfo.value.recruiterCompanyVerified == null){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/position/create')
    }
}

//发布全职职位
const fullTime = () => {
    // 使用 recruiterCompanyVerified 检查公司认证状态
    // 0 表示未认证，需要跳转到认证页面
    if(companyInfo.value.recruiterCompanyVerified == 0 || companyInfo.value.recruiterCompanyVerified == null){
        proofDeawer.value = true
    }else{
        router.push({
            path : '/compsystem/position/create',
            query:{
                type:'full'
            }
        })
    }
}

//发布兼职职位
const partTime = () => {
    // 使用 recruiterCompanyVerified 检查公司认证状态
    // 0 表示未认证，需要跳转到认证页面
    if(companyInfo.value.recruiterCompanyVerified == 0 || companyInfo.value.recruiterCompanyVerified == null){
        proofDeawer.value = true
    }else{
        router.push({
            path : '/compsystem/position/create',
            query:{
                type:'part'
            }
        })
    }
}

//职位管理
const getPositionList = () => {
    if(sessionStorage.getItem('RECRUITER')){
        prompt1.value = true
        return
    }
    // 使用 recruiterCompanyVerified 检查公司认证状态
    // 0 表示未认证，需要跳转到认证页面
    if(companyInfo.value.recruiterCompanyVerified == 0 || companyInfo.value.recruiterCompanyVerified == null){
        proofDeawer.value = true
    }else{
        router.push('/compsystem/position')
    }
}

//企业认证入口
const gotoEnterpriseAuth = () => {
    // 如果未认证，打开认证抽屉
    if(companyInfo.value.recruiterCompanyVerified == 0 || companyInfo.value.recruiterCompanyVerified == null){
        proofDeawer.value = true
    }else{
        // 如果已认证，跳转到企业信息页面
        router.push('/compsystem/home/info/1')
    }
}

const gotoRen = () => {
    proofDeawer.value = true
}
const getHomeInfo = async() => {
    try {
        const res = await getHomeInfoAPI()
        console.log("wcng", res)
        userInfo.value = res.data?.userInfo || {}
        
        stats.value = res.data?.stats || {
            unreadMessages: 0,
            totalApplications: 0,
            totalPositions: 0,
            activePositions: 0,
            todayApplications: 0,
            totalTalents: 0,
            newTalents: 0,
            totalCommunications: 0,
            companyScore: 0,
            verificationStatus: 'unverified'
        }
        console.log("企业端首页信息", res, userInfo)
    } catch (error) {
        console.error("获取首页信息失败", error)
        // 确保 stats 有默认值
        stats.value = {
            unreadMessages: 0,
            totalApplications: 0,
            totalPositions: 0,
            activePositions: 0,
            todayApplications: 0,
            totalTalents: 0,
            newTalents: 0,
            totalCommunications: 0,
            companyScore: 0,
            verificationStatus: 'unverified'
        }
    }
}

</script>

<style lang="scss" scoped>
    .pomp{
        display: flex;
        align-items: center;

        img{
            width:48px;
            height:48px;
            margin-right: 8px;
        }
        h3{
            font-size:24px;
        }
        p{
            font-size:16px;
          
        }

    }
    .propBody{
        width:100%;
        display:flex;
        flex-direction: column;
        align-items: center;

        img{
            width:179px;
            height: 179px;
        }
        p{
            margin-top:12px;
            font-size: 16px;
            color: #DFBD81;
        }
        .part2{
            font-size: 18px;
            font-weight: bold;
            margin-top: 56px;
        }
        .part3{
            font-size: 14px;
            color:#666666;
            margin-top: 81px;
        }
    }
    .btnBox {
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
            width: auto;
            height: 46px;
            padding: 0 20px;
    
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
.nav-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;

    h3 {
        font-size: 22px;
    }

    img.more {
        width: 18px;
        height: 18px;
    }
}

.base-box {
    display: flex;
    justify-content: space-between;
    gap: 24px;
    padding: 32px 40px;
    height: 100%;

    .left {
        display: flex;
        flex-direction: column;
        gap: 24px;
        flex: 2;

        .base-user-box {
            position: relative;
            z-index: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 32px 32px;
            padding-top: 48px;
            border-radius: 20px;
            align-items: center;
            flex-shrink: 0;
            /*height: 402px;*/
            background-color: #f2f2f2;

            .tap-box {
                display: flex;
                align-items: center;
                gap: 8px;
                position: absolute;
                top: 32px;
                right: 0;

                .master {
                    flex-shrink: 0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 16px;
                    gap: 3px;
                    color: #fff;
                    width: 110px;
                    height: 38px;
                    background: rgba(0, 0, 0, 0.00);
                    border-radius: 28px;
                    box-shadow: 3px 4px 4px 0px #000000, -3px -4px 4px 0px #404040;

                    img.pen {
                        width: 14px;
                        height: 19px;
                    }
                }

                .edit {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 52px;
                    height: 40px;
                    background: #080909;
                    border-radius: 40px 0px 0px 40px;

                    img.edit-icon {
                        width: 17px;
                        height: 17px;
                    }
                }
            }

            &::after {
                position: absolute;
                z-index: -1;
                top: 0;
                left: 0;
                height: 0;
                content: '';
                display: block;
                width: 100%;
                height: 280px;
                background: linear-gradient(180deg, #212528, #434a50 95%);
                border-radius: 20px 20px 0 0;
            }

            .user-info {
                width: 100%;
                display: flex;
                gap: 10px;

                img.pic {
                    width: 102px;
                    height: 102px;
                    border-radius: 50%;
                }

                .user-right-box {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;

                    .user-info-top {
                        display: flex;
                        color: #fff;
                        height: 34px;
                        align-items: end;
                        gap: 8px;

                        h3 {
                            font-size: 24px;
                        }

                        .more-info {
                            display: flex;
                            align-items: center;
                            gap: 2px;
                            margin-bottom: 2px;

                            span.sub {
                                font-size: 18px;
                            }

                            img.rz {
                                height: 18px;
                                width: 18px;
                            }
                        }
                    }

                    .user-info-buttom {
                        color: #fff;
                        display: flex;
                        gap: 40px;

                        .item {
                            display: flex;
                            align-items: center;
                            
                            gap: 4px;

                            &::before {
                                background-size: 100% 100%;
                            }

                            &.phone::before {
                                content: '';
                                display: flex;
                                width: 20px;
                                height: 20px;
                                background-image: url('@/assets/images/手机号@2x.png');
                            }

                            &.wx::before {
                                content: '';
                                display: flex;
                                width: 20px;
                                height: 20px;
                                background-image: url('@/assets/images/微信号@2x.png');
                            }

                            &.email::before {
                                content: '';
                                display: flex;
                                width: 20px;
                                height: 20px;
                                background-image: url('@/assets/images/邮箱@2x.png');
                            }
                        }
                    }
                }

            }

            .top-statistics-box {
                display: grid;
                grid-template-columns: repeat(4, 238px);
                gap: 31px;

                .item {
                   position: relative;
                   /*  display: flex;
                    flex-direction: column;
                    justify-content: space-between;*/
                    height: 172px;
                    padding: 32px;
                    padding-right: 24px;
                    background-color: #fff;
                    border-radius: 12px;
                    text-align: center;

                    &:active, &:hover{
                        box-shadow: 4px 2px 12px 3px rgba(0, 0, 0, 0.229);
                       
                    }

                    img.menu-icon {
                        width: 50px;
                        height: 50px;
                        margin-bottom: 24px;
                    }

                    .menu-box {
                        display: flex;
                        justify-content: center;
                        align-items: end;

                        .num {
                            font-weight: 800;
                            font-size: 24px;
                        }
                    }

                    img.pic {
                        width: 76px;
                        height: 76px;
                        border-radius: 20px;
                    }

                    h3 {
                        display: flex;
                        align-items: center;
                        gap: 4px;
                        font-size: 22px;
                        margin-top: 16px;
                        margin-bottom: 7px;

                        img.rz {
                            flex-shrink: 0;
                            width: 22px;
                        }
                    }

                    span.sub {
                        font-weight: 18px;
                        color: #666666;
                    }

                    .more {
                        position: absolute;
                        top: 24px;
                        right: 24px;
                        width: 20px;
                    }
                }
            }

        }

        .dynamic-bar {
            display: flex;
            flex-shrink: 0;
            justify-content: space-between;
            box-shadow: 5px 6px 15.3px 0px #eaecf5;
            align-items: center;
            background: #ffffff;
            border-radius: 12px;
            padding: 0 32px;
            height: 73px;

            span {
                font-size: 18px;

                &.time {
                    color: #666666;
                }
            }

            .dynamic-content {
                display: flex;
                align-items: center;
                gap: 16px;

                h3 {
                    font-family: '微软雅黑';
                    font-size: 20px;
                    font-style: italic;
                }
            }
        }
    }

    .right {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 24px;

        .fast-entrance-box {
            flex-shrink: 0;
            padding: 32px;
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 5px 6px 15.3px 0px #eaecf5;

            .fast-menu-box {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                column-gap: 40px;
                row-gap: 24px;
                margin-top: 44px;

                .item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 6px 0;
                    gap: 14px;
                    &:active, &:hover{
                        cursor: pointer;
                        box-shadow: 4px 2px 6px 2px rgba(126, 126, 126, 0.171);
                        box-sizing: border-box;
                       
                    }
                    
                    img.menu-icon {
                        height: 50px;
                        width: 50px;



                    }

                    div.menu-icon {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        width: 50px;
                        height: 50px;
                        border-radius: 50%;
                        background-color: #f9f9f9;

                        img.icon {
                            width: 50px;
                            height: 50px;

                            
             
                        }
                    }

                    span {
                        font-size: 14px;
                    }
                }
            }
        }
        .consultant-service{
            flex-shrink: 0;
            height:550px; 
            background: #ffffff;
            border-radius: 12px;          
            box-shadow: 5px 6px 15.3px 0px #eaecf5; 
            .consultant-service-header{
                padding: 60px 40px 0; 
                h3{
                    font-size:24px;
                }

                p{
                    font-size:14px;
                    margin: 16px 0;
                }
            }


            img{
               width:472px;
               height: 312px; 
      
            }
            .consultant-service-footer{
                position:relative;
                top:-68px;
                z-index:99;
                width: 100%;
                height: 152px;
                padding-top: 24px;
                text-align: center;
                background: linear-gradient(90deg,#b58542, #dfbd81 100%);
                border-radius: 20px 20px 0px 0px;

                p{
                    font-size: 16px;
                    color:#fff;
                }

                .bttn{
                    width:264px;
                    height: 48px;
                    margin-top: 24px;
                    color:#DFBD81;
                    font-size:16px;
                    outline:none;
                    border:none;

                    &:active, &:hover{
                        box-shadow: 4px 2px 6px 3px rgba(0, 0, 0, 0.229);
                       background-color: #fff;
                    }

                }
            }

        }

    }
}
.exp{
    background-color: #f2f2f2; 
    height:600px;
    padding: 32px;
    border-radius: 20px;
    .exp-title{
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;

        h3{
            font-size:20px
        }
        .more{
            display: flex;
           
            align-items: center;
            a{
                font-size: 16px;
                color:#666666
            }
            img.more {
                width: 18px;
                height: 18px;
            }
        }
    }
}
</style>