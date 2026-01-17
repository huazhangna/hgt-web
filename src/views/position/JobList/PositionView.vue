<template>
    <div class="base-content">
        <div class="flexd-navBar">
            <div class="w">
                <div class="title">
                    <h3>推荐</h3>
                    <span class="change" @click="handleOpen">{{positionName == ''? '切换行业' : positionName}}</span>
                     <PositionListModel :searchPositionList="searchPositionList"  :positionList="positionLists" :positionModel="positionModel" v-model:open="openModel" @keyword="keyword"></PositionListModel>  
                    <!-- <div class="hunting" @click="openDrawer('job-want')">
                        <img src="@/assets/images/添加期望@2x.png" alt="">
                        <span>添加求职期望</span>
                    </div> -->
                </div>
                <div class="searchBar">
                    <div class="search-content">
                        <div class="text">
                            <img class="logo" src="@/assets/images/搜索icon@2x.png" alt="">
                            <input type="text" placeholder="搜索职位、公司..." v-model="query.keyword">
                        </div>
                        <!-- <div class="text">
                            <img class="logo" src="@/assets/images/定位 icon@2x.png" alt="">
                            西安
                        </div> -->
                    </div>
                    <div class="search-btn" @click="getPositionListData">搜索</div>
                </div>
                

            </div>
        </div>
        <div class="content">
            <div class="w">
                <div class="selectBar">
                    <div class="select-box">
                        <div class="select-item">
                            <select class="search-select" v-model="select_province">
                                <option v-for="(item, index) in provinceList" :key="index" :value="item.value">{{ item.label }}</option>
                            </select>
                        </div>
                        <div class="select-item">
                            <select class="search-select" v-model="query.urban" @change="changeCity">
                                <option v-for="(item, index) in cityList" :key="index" :value="item.value">{{ item.label }}</option>
                            </select>
                        </div>
                        <!-- <div class="select-item">
                            <select class="search-select" v-model="query.type">
                                <option value="">职位类型</option>
                            </select>
                        </div> -->
                        <!-- <div class="select-item">
                            <select class="search-select">
                                <option value="西安">6k-7k</option>
                            </select>
                        </div>
                        <div class="select-item">
                            <select class="search-select">
                                <option value="西安">发布日期</option>
                            </select>
                        </div>
                        <div class="select-item">
                            <select class="search-select">
                                <option value="西安">工作经验</option>
                            </select>
                        </div>
                        <div class="select-item">
                            <select class="search-select">
                                <option value="西安">容易入职</option>
                            </select>
                        </div> -->
                        <!-- <div class="sx">
                            <span>筛选</span>
                            <img src="@/assets/images/筛选 icon@2x.png" alt="">
                        </div> -->
                    </div>
                    <span class="clear" @click="clear">清空</span>
                </div>
                <div class="infoList-box">
                    <div class="left">
                        
                        <template v-if="isLoggedIn">
                            
                            <JobTagItem v-for="(item, index) in positionList" :key="index" :positionItem="item"
                                :select="select_index === item.id" @click="select_index = item.id"></JobTagItem>
                        </template>
                        <template v-else>
                            <JobTagItem v-for="(item, index) in positionList.slice(0, 3)" :key="index"
                                :positionItem="item" :select="select_index === item.id" @click="select_index = item.id">
                            </JobTagItem>
                            <TouristLogin></TouristLogin>
                            <div class="blurBox">
                                <JobTagItemTemplate v-for="(item, index) in 3" :key="index"></JobTagItemTemplate>
                            </div>
                        </template>
                    </div>
                    <div class="right">
                        <TouristCode v-if="!isLoggedIn"></TouristCode>
                        <JobDetail @chat="chat" v-if="select_positonItem?.id" :positionItem="select_positonItem">
                        </JobDetail>
                    </div>
                </div>
                <!-- <div class="infoList-box" v-else>暂无职位</div> -->
            </div>
        </div>
        <el-drawer size="60%" class="roundedDrawer removeTitle" v-model="huntingModel">
            <template #default>
                <span class="colse" @click="huntingModel = false">
                    <img src="@/assets/images/close_5@2x.png" alt="">
                </span>
                <div class="drawer-content">
                    <ResumeCatalog v-if="drawerCtx == 'job-want'"></ResumeCatalog>
                </div>
            </template>
        </el-drawer>
        <MakeResMsgModel v-model="showMakeReaume" v-model:status="status" @success="() => openReaume = true"></MakeResMsgModel>
        <ReaumeDrawer @success="success" v-model="openReaume"></ReaumeDrawer>
        <!-- <RealnameDrawer v-model="openRealname"></RealnameDrawer> -->
        <div v-if="userStore.userInfo">
            <div v-if="status==false">
            <div class="floatingWindow" v-show="!showMakeReaume" @click="showMakeReaume=true">
                创 建<br />简 历
            </div>
            </div>            
        </div>


        <FooterView></FooterView>
    </div>

</template>

<script setup>
import { onMounted, ref, computed, watch, provide, inject } from 'vue';
import PositionListModel from '@/components/PositionListModel.vue';
import JobDetail from '@/components/JobDetail.vue';
import JobTagItem from '@/components/JobTagItem.vue';
import TouristCode from './components/TouristCode.vue';
import { useUserStore } from '@/stores/user';
import TouristLogin from '@/components/TouristLogin.vue';
import FooterView from '@/components/FooterView.vue';
import { useRoute } from 'vue-router';
import ResumeCatalog from './components/ResumeCatalog.vue';
import ReaumeDrawer from '@/views/Other/Resume/ReaumeDrawer.vue';
import MakeResMsgModel from '@/components/MakeResMsgModel.vue';
import { getPositionListAPI, choosePosition } from '@/apis/position';
import { GetExpectedPosition, GetResumeAPI, getDefaultResumeAPI } from '@/apis/user';
import JobTagItemTemplate from '@/components/JobTagItemTemplate.vue';
import RealnameDrawer from '@/views/Other/Realname/RealnameDrawer.vue';
import { searchPosition } from '@/apis/position';

import useAddressMap from '@/utils/address';
const globalChat = inject('chat');
const { chatWithHr, currentConversationId } = globalChat;
const positionName = ref('')
const positionModel = ref(2)
const code = ref('')
// 职位信息列表
const positionList = ref([])
const positionLists = ref([])
const searchPositionList = ref([])
const openModel = ref(false)
const emit = defineEmits(['positionModel', 'searchPositionList'])
const userStore = useUserStore()
const status = ref(false)

// 使用计算属性确保响应式更新
const isLoggedIn = computed(() => {
  const userInfo = userStore.userInfo
  // 检查 userInfo 是否存在且有实际内容（至少有一个属性）
  return userInfo !== null && userInfo !== undefined && typeof userInfo === 'object' && Object.keys(userInfo).length > 0
})

const route = useRoute()

//打开弹窗
const handleOpen = async() =>{
    const res = await GetExpectedPosition()
 
    positionLists.value = res.data
    positionModel.value = 2 

    openModel.value = true
    emit('positionModel', 1)
    
}

const keyword = async(e) =>{
    if(e){
        const rees = await searchPosition(e);
    // console.log("搜索", rees, e)
        searchPositionList.value = rees.data
        emit("searchPositionList", searchPositionList)
     //   console.log('切换', e)        
    }

}

const success = (e) => {
    checkOpenResumePromptFn()

  
}

const getPositionTags = async(newVal)=>{
   
    positionName.value= newVal.name
    code.value= newVal.code

}
provide("getPositionTags", getPositionTags)
const getNewPositionList = async() => {
    const res = await choosePosition(code.value)
    positionList.value = res.data.items

}
watch(
  () => positionName.value, // 监听的目标：positionName 的值
  (newVal, oldVal) => { // 回调函数：newVal 新值，oldVal 旧值
 
    
    // 这里可以写值变化后的逻辑，比如重新请求职位列表、更新UI等
    if (newVal) {
        getNewPositionList()
    }
  }
);
const chat = async (e) => {

    // 校验职位选中状态
    //   if (!select_positonItem?.id) {
    //     alert('请先选择一个职位');
    //     return;
    //   }
    //   // 校验登录状态
    //   if (!userStore.userInfo) {
    //     alert('请先登录后再发起聊天');
    //     return;
    //   }
    //   // 调用全局方法创建会话并打开抽屉
    try {
        await chatWithHr(e.userId);
    } catch (error) {
      
        alert('聊天会话创建失败，请稍后重试');
    }
};

onMounted(() => {
    query.value.keyword = route.query.keyword || ''
    
})




const openReaume = ref(false)
const openRealname = ref(false)
const showMakeReaume = ref(false)

// 是否需要弹出简历撰写提示
const checkOpenResumePromptFn = async() => {
        const resumeRes = await getDefaultResumeAPI();
        if(!resumeRes.data){
            status.value=false
        }else{
            status.value=true
            showMakeReaume.value = false
        }        
   

    // if(userStore.userInfo){
    //     // 安全访问 hasResume，支持两种数据结构：扁平结构和嵌套结构
    //     const hasResume = userStore.userInfo.hasResume ?? userStore.userInfo.user?.hasResume
    //     if (hasResume == 0) {
    //         showMakeReaume.value = true
    //     }
    // }

}
// 是否需要弹出实名认证提示
const checkOpenRealnameDrawerFn = () => {
    if (userStore.userInfo) {
        openRealname.value = true
    }
}
onMounted(() => {
    checkOpenRealnameDrawerFn()
    checkOpenResumePromptFn()
    getResume()
})
//获取简历
const getResume = async() => {
   const res = await GetResumeAPI(userStore.userInfo.id)
  // console.log('获取简历111', res)
}

// 抽屉导航展示的组件标识
const drawerCtx = ref('')
const huntingModel = ref(false)
const openDrawer = (str) => {
    drawerCtx.value = str
    huntingModel.value = true
}

// 职位列表
const query = ref({
    keyword: '',
    city: '',
    urban: '',
    salaryUp: '',
    salaryDown: '',
    experience: '',
    education: '',
    type: '',
    industry: '',
    page: 1,
    count: 10
})


//  地址列表 省/市/选中的省
const { provinceList, cityList, select_province } = useAddressMap()

const clear = async() => {
    select_province.value = ''
    query.value.city = ''
    positionName.value = ''
    await getPositionListData(query.value)
}
// 切换省时候的动作
watch(select_province, () => {
    query.value.city = select_province.value
    query.value.urban = ''
})

//切换城市
const changeCity = async(e) => {
    query.value.city = e.target.value
    const res = await getPositionListAPI(query.value)
    
    positionList.value = res.data.items

        for(let i = 0; i < positionList.value.length; i++){
            if(positionList.value[i].city){
               positionList.value[i]['cityArr'] = positionList.value[i].city.split(',') 
            }
            
        }
       
        select_index.value = positionList.value[0]?.id || -1
    
}

// 选中职位信息下标
const select_index = ref(-1)

// 选中职位信息
const select_positonItem = computed(() => {
 
    if (select_index.value == -1) return {}
    return positionList.value.find((item) => item.id == select_index.value) || {}
})
// 获取职位信息列表
const getPositionListData = () => {
    getPositionListAPI(query.value).then((res) => {
        
        positionList.value = res.data.items
        for(let i = 0; i < positionList.value.length; i++){
            if(positionList.value[i].city){
               positionList.value[i]['cityArr'] = positionList.value[i].city.split(',') 
            }
            
        }
        select_index.value = positionList.value[0]?.id || -1
      //  console.log('positionList', positionList)
    })
}

onMounted(() => {
    getPositionListData()
})
</script>

<style lang="scss" scoped>
.roundedDrawer {
    position: relative;

    .drawer-content {
        margin-top: 68px;
    }

    .colse {
        position: absolute;
        width: 25px;
        height: 25px;
        right: 45px;
        top: 13px;
        font-size: 30px;

        img {
            width: 100%;
            height: 100%;
        }
    }
}

.floatingWindow{
    width: 50px;
    background: linear-gradient(90deg, #b58542, #dfbd81);
    color: #fff;
    font-weight:bold;
    text-align: center;
    font-size: 14px;
    padding: 5px 0;
    position:fixed;
    right:0;
    bottom: 20%;
}

.base-content {
    background-color: #f1f3f8;
    overflow: auto;
    height: 100%;
    width: 100%;
}

.base-content::-webkit-scrollbar {
    display: none;
}

.content {
    padding-bottom: 40px;

    .selectBar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 20px 0;
        height: 41px;

        .select-box {
            display: flex;
            justify-content: start;
            gap: 24px;
            align-items: center;

            .select-item {
                display: inline-block;
                border-radius: 8px;
                background-color: #f4f4f4;
                padding-right: 11px;
                height: 41px;
                font-size: 18px;

                .search-select {
                    display: inline-block;
                    padding-left: 16px;
                    padding-right: 5px;
                    font-size: 18px;
                    border-radius: 8px;
                    background-color: inherit;
                    outline: 0;
                    border: 0;
                    height: 100%;
                }
            }

            .sx {
                cursor: default;
                border-radius: 8px;
                display: flex;
                font-size: 18px;
                align-items: center;
                background-color: #f4f4f4;
                padding: 0 16px;
                height: 41px;

                img {
                    width: 22px;
                    margin-left: 4px;
                }

                span {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
            }
        }

        .clear {
            cursor: default;
        }

    }

    .infoList-box {
        display: flex;
        flex-direction: row;
        gap: 24px;

        .left {
            flex: 1;
            padding: 1px 1px;
            overflow: auto;
            max-height: 1240px;
            padding-bottom: 820px;

            &::-webkit-scrollbar {
                display: none;
            }

            .blurBox {
                background: rgba(255, 255, 255, 0.50);
                border-radius: 30px;
                filter: blur(11.4px);
            }
        }

        .right {
            flex: 2;
        }
    }
}


.flexd-navBar {
    width: 100%;
    height: 72px;
    background-color: var(--themeBlack-backagecolor);

    .w {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 100%;

        .title {
            display: flex;
            align-items: center;

            h3 {
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                margin-right: 15px;
            }

            span {
                color: #e0e0e0;
            }

            span.change {
                display: inline-block;
                font-size: 16px;
                padding: 1px 7.5px;
                border-radius: 8px;
                background-color: rgba(102, 102, 102, 0.35);

                &:hover{
                    opacity: 0.9;
                }
            }

            .hunting {
                img {
                    width: 24px;
                    height: 24px;
                    vertical-align: middle;
                    margin-right: 4px;
                }

                margin-left: 40px;
                font-size: 20px;
            }
        }

        .searchBar {
            display: flex;
            justify-content: space-between;
            width: 821px;
            height: 48px;
            border-radius: 8px;
            overflow: hidden;
            background-color: antiquewhite;

            .search-content {
                flex: 1;
                height: 100%;
                padding: 0 20px;
                display: flex;
                justify-content: space-between;
                background-color: #e0e0e0;

                .text {
                    height: 100%;
                    display: flex;
                    color: #000;
                    justify-content: center;
                    align-items: center;
                    text-overflow: ellipsis;

                    input {
                        outline: 0;
                        border: 0;
                        background-color: #e0e0e0;
                        font-size: 18px;
                        padding: 0 10px;
                    }

                    .logo {
                        width: 24px;
                        height: 24px;
                        margin-right: 2px;
                        vertical-align: middle;
                    }
                }
            }

            .search-btn {
                display: flex;
                justify-content: center;
                align-items: center;
                color: #fff;
                font-size: 20px;
                width: 200px;
                background: var(--background-golden);

                &:hover{
                    opacity: 0.9;
                }
            }
        }
    }
}
</style>