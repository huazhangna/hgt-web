<template>
    <div class="help">
       <div class="banner w">
            <div class="bconcent w">
                <div>
                    <h1>使用帮助</h1>
                    <h3>有疑问 · 直接看</h3>                    
                </div>
                <img src="@/assets/images/图1.png" />
            </div>  
       </div> 
       <div class="nav w">
        <span>首页</span>
        <span style="margin-left: 24px;">使用帮助</span>
       </div>
       <div class="body w">
        <ul>
            <li class="li" v-show="!status1"  @click="open1">
               <span>1.发布简历 (个人用户)</span> 
               <img  src="@/assets/images/打开 icon.png" />
            </li>
            <li class="lli" v-show="status1">
                <div class="lli1">
                    <span>1.发布简历 (个人用户)</span> 
                    <img @click="close1"  src="@/assets/images/关闭 1icon.png" />                    
                </div>
                <div>
                    <p>路径A: 职位 → 点击职位列表 → 创建简历</p>
                    <p>路径B: 头像 → 我的简历 → 填写在线简历</p>
                </div>
             </li>
            <li class="li" v-show="!status2" @click="open2" >
                <span>2.发布职位 (企业用户)</span> 
                <img src="@/assets/images/打开 icon.png" />
             </li>
             <li class="lli" v-show="status2">
                <div class="lli1">
                    <span>2.发布职位 (企业用户)</span> 
                    <img @click="close2"  src="@/assets/images/关闭 1icon.png" />                    
                </div>
                <div>
                    <p>路径 A: 进入企业首页→ 职位管理 → 企业认证 → 发布职位</p>
                    <p>路径 B: 进入企业首页→ 快捷入口 → 企业认证 → 发布职位</p>
                </div>
             </li>
             <li  class="li" v-show="!status3" @click="open3">
                <span>3.发布共创 (项目合作)</span> 
                <img  src="@/assets/images/打开 icon.png" />
             </li>
             <li class="lli" v-show="status3">
                <div class="lli1">
                    <span>3.发布共创 (项目合作)</span> 
                    <img @click="close3"  src="@/assets/images/关闭 1icon.png" />                    
                </div>
                <div>
                    <p>个人用户: 导航栏共创→ 发布需求 → 项目合作</p>
                    <p>企业用户: 首页→ 侧边栏共创合作 → 发布需求 → 项目合作</p>
                </div>
             </li>
             <li class="li" v-show="!status4" @click="open4">
                <span>4.发布共创 (创业空间)</span> 
                <img  src="@/assets/images/打开 icon.png" />
             </li>
             <li class="lli" v-show="status4">
                <div class="lli1">
                    <span>4.发布共创 (创业空间)</span> 
                    <img @click="close4"  src="@/assets/images/关闭 1icon.png" />                    
                </div>
                <div>
                    <p>个人用户: 导航栏共创→ 发布需求 → 创建空间</p>
                    <p>企业用户: 首页→ 侧边栏共创合作 → 发布需求 → 创业空间</p>
                </div>
             </li>
             <li class="li"  @click="open5" v-show="!status5">
                <span>5.发布动态</span> 
                <img src="@/assets/images/打开 icon.png" />
             </li>
             <li class="lli" v-show="status5">
                <div class="lli1">
                    <span>5.发布动态</span> 
                    <img @click="close5"  src="@/assets/images/关闭 1icon.png" />                    
                </div>
                <div>
                    <p>个人用户: 导航栏广场→ 填写并发布动态</p>
                    <p> 企业用户: 左侧导航栏经验广场→ 发布动态</p>
                </div>
             </li>
        </ul>
       </div>
       <div class="intro w">
        <p>说明</p>
        <p>一、简历与职位：个人（求职者）可以在这里创建和管理自己的简历，企业（招聘方）可以发布职位并寻找合适的人才。</p>
        <p>二、共创平台：</p>
        <p>1、项目合作：企业用户比如公司有项目缺人，但不招全职，就可以在这里“发布需求”，找专家或团队来“接单”（项目合作）。个人用户比如您是某个领域的专家，想在业余时间“接私活”或做项目顾问，就可以在这里找到合作机会。</p>
        <p>2、创业空间：找合伙人：如果您有好的创业点子，但缺少技术、市场或运营的合伙人，可以在这里“创建空间”来招募您的创始团队。找投资：如果您的项目已经启动，需要资金支持，这里也提供了连接投资人的渠道。</p>
        <p>三、广场功能：</p>
        <p>1、个人用户把它当作一个“职场版朋友圈”您可以在这里分享您的工作经验、行业思考，让更多人认识您，从而建立您的专业形象，吸引潜在的合作伙伴或工作机会。</p>
        <p>2、企业用户企业可以在这里发布行业动态、企业文化或经验分享，提升品牌影响力，吸引优秀人才的关注。关注用户后可以进行沟通交流。</p>
       </div>
    </div>
  
</template>

<script setup>
import { ref } from 'vue'
const status1 = ref(false)
const status2 = ref(false)
const status3 = ref(false)
const status4 = ref(false)
const status5 = ref(false)

const open1 = () => {
    status1.value = true
}
const close1 = () => {
    status1.value = false
}
const open2 = () => {
    status2.value = true
}
const close2 = () => {
    status2.value = false
}

const open3 = () => {
    status3.value = true
}
const close3 = () => {
    status3.value = false
}

const open4 = () => {
    status4.value = true
}
const close4 = () => {
    status4.value = false
}

const open5 = () => {
    status5.value = true
}
const close5 = () => {
    status5.value = false
}
</script>

<style lang="scss" scoped>
.banner {
    width: 100%;
    height: 384px;
    background: #f1f1f4;
   
}
.bconcent{
   
    height: 384px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    img{
        max-width: 610px;
        max-height: 384px;
    }
    h1{
        font-size: 56px;
    }
    h3{
        font-size: 20px;
        margin-top: 16px;
    }
}
.nav{
    height: 40px;
    display: flex;
    align-items: center;
    font-size: 14px;
}
.body{
    .li{
        width: calc(100% - 24px) ;
        height: 103px;
        border: 1px solid #dbdbdb;
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 24px;
        margin-top: 24px;
        font-size: 24px;
        color: #000;
        font-weight: bold;

        img{
            width:24px;
            height: 24px;
        }
    }
    .lli1{
        display: flex;
        align-items: center;
        justify-content: space-between;   
        margin-bottom: 40px;     
    }
    .lli{
        width: calc(100% - 24px) ;
        height: 238px;
        background: linear-gradient(90deg,rgba(181, 133, 66, 0.3), rgba(223, 189, 129, 0.3) 1%);
        border: 1px solid #dbdbdb;
        border-radius: 20px;

        padding: 32px 24px;
        margin-top: 24px;
        
        font-size: 24px;
        color: #000;
        font-weight: bold;
        p{
            font-size: 18px;
            line-height: 50px;
        }
        img{
            width:34px;
            height: 34px;
        }
    }
}
.intro{
    font-size: 18px;
    line-height: 50px;
    margin-top: 42px;
}
</style>