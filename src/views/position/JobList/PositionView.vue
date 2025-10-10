<template>
    <div class="base-content">
        <div class="flexd-navBar">
            <div class="w">
                <div class="title">
                    <h3>推荐</h3>
                    <span class="change">切换行业</span>
                    <div class="hunting" @click="openDrawer('job-want')">
                        <img src="@/assets/images/添加期望@2x.png" alt="">
                        <span>添加求职期望</span>
                    </div>
                </div>
                <div class="searchBar">
                    <div class="search-content">
                        <div class="text">
                            <img class="logo" src="@/assets/images/搜索icon@2x.png" alt="">
                            <input type="text" placeholder="搜索职位、公司、技能..." v-model="query.keyword">
                        </div>
                        <div class="text">
                            <img class="logo" src="@/assets/images/定位 icon@2x.png" alt="">
                            西安
                        </div>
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
                                <option v-for="item in provinceList" :value="item.value">{{ item.label }}</option>
                            </select>
                        </div>
                        <div class="select-item">
                            <select class="search-select" v-model="query.urban">
                                <option v-for="item in cityList" :value="item.value">{{ item.label }}</option>
                            </select>
                        </div>
                        <div class="select-item">
                            <select class="search-select" v-model="query.type">
                                <option value="">职位类型</option>
                            </select>
                        </div>
                        <div class="select-item">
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
                        </div>
                        <div class="sx">
                            <span>筛选</span>
                            <img src="@/assets/images/筛选 icon@2x.png" alt="">
                        </div>
                    </div>
                    <span class="clear">清空</span>
                </div>
                <div class="infoList-box">
                    <div class="left">
                        <template v-if="userStore.userInfo">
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
                        <TouristCode v-if="!userStore.userInfo"></TouristCode>
                        <JobDetail @chat="chat" v-if="select_positonItem?.id" :positionItem="select_positonItem"></JobDetail>
                    </div>
                </div>
            </div>
        </div>
        <el-drawer size="60%" class="roundedDrawer removeTitle" v-model="huntingModel">
            <template #default>
                <span class="colse" @click="huntingModel = false">
                    <img src="../../../assets/images/close_5@2x.png" alt="">
                </span>
                <div class="drawer-content">
                    <ResumeCatalog v-if="drawerCtx == 'job-want'"></ResumeCatalog>
                </div>
            </template>
        </el-drawer>
        <MakeResMsgModel v-model="showMakeReaume" @success="openReaume = true"></MakeResMsgModel>
        <ReaumeDrawer v-model="openReaume"></ReaumeDrawer>
        <RealnameDrawer v-model="openRealname"></RealnameDrawer>
        <ChatDrawer v-model="chatRef"></ChatDrawer>
        <FooterView></FooterView>
    </div>

</template>

<script setup>
import { onMounted, ref, computed, watch } from 'vue';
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
import { getPositionListAPI } from '@/apis/position';
import JobTagItemTemplate from '@/components/JobTagItemTemplate.vue';
import RealnameDrawer from '@/views/Other/Realname/RealnameDrawer.vue';
import ChatDrawer from '@/views/Other/Chat/ChatDrawer.vue';
import useAddressMap from '@/utils/address';
import { chatAPI } from '@/apis/chat';

const chatRef = ref(false) 



const userStore = useUserStore()

const route = useRoute()

onMounted(() => {
    query.value.keyword = route.query.keyword || ''
})
// 获取未读消息数量
const getUnreadCount = async () => {
  if (!userStore.userInfo) {
    totalUnreadCount.value = 0;
    return;
  }
  
  try {
    const response = await chatAPI.getUnreadCount();
    totalUnreadCount.value = response.data || 0;
    console.log('Universal - 获取未读消息数量:', totalUnreadCount.value);
  } catch (error) {
    console.error('Universal - 获取未读消息数量失败:', error);
    totalUnreadCount.value = 0;
  }
};

const chats = (e) => {
        console.log("获取聊天信息", e)
}

// 打开聊天抽屉
const openChat = () => {
  console.log('点击消息按钮，打开聊天抽屉');
  chatRef.value = true;
};

const chat = (e) => {
    console.log("立即沟通", e, e.hrId, userStore.userInfo, userStore.userInfo.id)
    chatAPI.getOrCreateConversation(userStore.userInfo.id, e.hrId).then((res)=>{
        openChat()
        console.log("聊天", res)
    }).catch((err)=>{
        
    })
}
const openReaume = ref(false)
const openRealname = ref(false)
const showMakeReaume = ref(false)

// 是否需要弹出简历撰写提示
const checkOpenResumePromptFn = () => {
    if (userStore.userInfo) {
        showMakeReaume.value = true
    }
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
})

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

// 切换省时候的动作
watch(select_province, () => {
    query.value.city = select_province.value
    query.value.urban = ''
})

// 选中职位信息下标
const select_index = ref(-1)
// 职位信息列表
const positionList = ref([])
// 选中职位信息
const select_positonItem = computed(() => {
    console.log("选中职位", select_positonItem)
    if (select_index.value == -1) return {}
    return positionList.value.find((item) => item.id == select_index.value) || {}
})
// 获取职位信息列表
const getPositionListData = () => {
    getPositionListAPI(query.value).then((res) => {
        positionList.value = res.data.items
        select_index.value = positionList.value[0]?.id || -1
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
            width: 998px;
            display: flex;
            justify-content: space-between;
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
            }
        }
    }
}
</style>