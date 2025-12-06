<template>
 <div>
    <div v-if="userStore.userInfo">
        <div class="banner">
            <div class="titleBar">
                <div class="w">
                    <div class="text">
                        <h2>让经验发光&nbsp;让价值被看见</h2>
                        <span>专为35+职场人打造的专属求职社区。</span>
                    </div>
                    <div class="searchBar">
                        <div class="search-content">
                            <div class="text">
                                <img class="logo" src="@/assets/images/搜索icon@2x.png" alt="">
                                <input type="text" placeholder="搜索职位、公司" v-model="searchQuery">
                            </div>
                            <!-- <div class="text">
                                <img class="logo" src="@/assets/images/定位 icon@2x.png" alt="">
                                西安
                            </div> -->
                        </div>
                        <div @click="gotoSearch" class="search-btn">搜索</div>
                    </div>
                </div>
            </div>
            <img src="@/assets/images/下拉提示 icon@2x.png" class="moreIcon">
        </div>
        <div class="w dis">
            <div class="navText">
                <div class="introduce">
                    <h3>你的35+不是终点 而是专业价值的起点</h3>
                    <span v-show="flag">
                        即刻使用
                        <img src="@/assets/images/进入 icon@2x.png">
                    </span>
                </div>
            </div>
            <div class="introduce-list-mask">
                <div class="introduce-list" ref="infoListContainer">
                    <div class="item" v-for="(item, index) in funAdvantList" :key="index">
                        <div class="title">
                            <img src="@/assets/images/引导icon@2x.png" draggable="false" @dragstart.prevent
                                @mousedown.prevent>
                            {{ item.title }}
                        </div>
                        <span>
                            {{ item.description }}
                        </span>
                        <img src="@/assets/images/职位应聘icon@2x.png" class="pic">
                    </div>
                </div>
            </div>
            <div class="navText">
                <div class="introduce">
                    <h3>优秀企业的抗风险人力资源引擎</h3>
                    <span v-show="flag">
                        即刻使用
                        <img src="@/assets/images/进入 icon@2x.png">
                    </span>
                </div>
            </div>
            <div class="advantage">
                <div class="item" v-for="(item, index) in enterpriseAdvantages" :key="index">
                    <img src="@/assets/images/降本又增效@2x.png" alt="">
                    <h3>{{ item.title }}</h3>
                    <span>
                        {{ item.description }}
                    </span>
                </div>
            </div>
        </div>
        <div class="ask-why">
            <div class="introduce">
                <h3>为什么选择职畅35+？</h3>
                <span v-show="flag">
                    即刻使用
                    <img src="@/assets/images/进入 icon@2x.png">
                </span>
            </div>
            <div class="content">
                <div class="item" v-for="(item, index) in jobseekerAdvantages" :key="index">
                    <img src="@/assets/images/极致灵活@2x.png" class="icon">
                    <h3>{{ item.title }}</h3>
                    <span>
                        {{ item.description }}
                    </span>
                </div>
            </div>
        </div>
        <div class="w dis">
            <div class="navText">
                <div class="introduce">
                    <h3>因为职畅35+ 他们变得更好</h3>
                    <span>
                        <div class="advance">
                            <div :class="{ up: true, over: selectItem == 0 }" @click="preOne">
                                <img src="@/assets/images/前 icon@2x.png" alt="">
                            </div>
                            <div :class="{ down: true, over: selectItem == userWitnessList.length - 1 }"
                                @click="nextOne">
                                <img src="@/assets/images/后@2x.png">
                            </div>
                        </div>
                    </span>
                </div>
            </div>
            <div class="introduce-user-list-mask">
                <div class="introduce-user-list" ref="userWitnessListContainer">
                    <div :class="{ item: true, select: selectItem == index }" v-for="(item, index) in userWitnessList"
                        :key="index" :data-index="index">
                        <div class="title">
                            <div class="userInfo">
                                <h3>{{ item.name }}</h3>
                                <span>{{ item.position }}</span>
                            </div>
                            <img :src="userpic">
                        </div>
                        <span class="info">
                            {{ item.testimonial }}
                        </span>
                    </div>
                    <div class="item" style="opacity: 0;"></div>
                </div>
            </div>
        </div>
        <div class="mark">
            <div class="tallBox">
                <div class="w">
                    <img class="pic" src="@/assets/images/背景 icon@2x.png" alt="">
                    <div class="top">
                        <img src="@/assets//images/logo@2x.png">
                        <h3>让经验发光&nbsp;&nbsp;让价值被看见</h3>
                        <span>专为35+职场人服务的一个有温度、有效率、有社区的生命助力平台</span>
                    </div>
                    <div class="down">
                        <router-link to="/position" target="_blank">找工作</router-link>
                        <router-link  to="/compsystem/home" target="_blank">我要招聘</router-link>
                    </div>
                </div>
            </div>
        </div>
        <div @mouseleave="state=false">
            <div class="fixed">
                <img src="@/assets/images/置顶2 icon@2x.png" />
                <img @mouseover="state=true"  src="@/assets/images/更多 hover  icon@2x.png" />
            </div>
            <div class="fixed1" @mouseover="state=true"  v-show="state">
                <ul>
                    <li @mouseover="over1" @mouseleave="leave1" @click="handleHelp">
                        <img v-if="status1==false" src="@/assets/images/使用帮助 icon.png" />
                        <img v-if="status1==true" src="@/assets/images/使用帮助 hover icon.png" />
                        <span>使用帮助</span>
                    </li>
                    <li @mouseover="over2" @mouseleave="leave2" @click="openHelpChat">
                        <img v-if="status2==false" src="@/assets/images/联系客服 icon.png" />
                        <img v-if="status2==true" src="@/assets/images/联系客服hover  icon.png" />
                        <span>联系客服</span>
                    </li>
                </ul>
            </div>            
        </div>

        <FooterView></FooterView>
    </div>
    <div v-else>
        <PromptModel v-model="promptModel">
            <template #title>
                <h3 class="tip">会话过期, 请重新登录 </h3>
            </template>
            <template #default>
                <div>
                   
                   <div class="btnBox">
                    <div class="btn  close" @click="promptModel = false">
                        <span>取消</span>
                    </div>
                    <div class="btn suss" @click="submit">
                        <span>确认</span>
                    </div>
                </div>
                </div>
                
            </template>
        </PromptModel>
        <LoginModel @getInfo="getInfo" :status="status" v-model="modelRef"></LoginModel>
    </div>
</div>
</template>

<script setup>
import { nextTick, ref, onMounted, onUnmounted, inject } from 'vue'
import userpic from '@/assets/images/人物1@2x.png'
import FooterView from '@/components/FooterView.vue'
import { useRouter } from 'vue-router'
import { getFunAdvantageAPI, getProductByEnterpriseAPI, getProductByUserAPI } from '@/apis/home'
import PromptModel from '@/components/PromptModel_white.vue'
const funAdvantList = ref([])
const enterpriseAdvantages = ref([])
const jobseekerAdvantages = ref([])
const userWitnessList = ref([])
import { useUserStore } from '@/stores/user';
const userStore = useUserStore()
const flag = ref(true)
const state = ref(false)
const promptModel = ref(false)
const modelRef = ref(false) // 登录
const status = ref(0)
const status1 = ref(false)
const status2 = ref(false)
const emit = defineEmits(['status'])
console.log("userStore", userStore.userInfo)
if(userStore.userInfo==null){
    flag.value=true
    promptModel.value = true
}else{
    flag.value=false
    promptModel.value = false
}

const submit = () => {
    status.value = 0
    modelRef.value = true
    promptModel.value = false
    emit("status", status)
}

const over1 = () => {
    status1.value = true
}

const leave1 = () => {
    status1.value = false
}

const over2 = () => {
    status2.value = true
}

const leave2 = () => {
    status2.value = false
}

// 获取功能区域数据
const getFunAdvantageData = () => {
    getFunAdvantageAPI().then(res => {
        funAdvantList.value = res.data.modules
        console.log('funAdvantList', funAdvantList)
    })
}
// 获取产品企业优势数据
const getProductByEnterpriseData = () => {
    getProductByEnterpriseAPI().then(res => {
        console.log(res);
        enterpriseAdvantages.value = res.data.enabledCompanyAdvantages
        jobseekerAdvantages.value = res.data.enabledJobseekerAdvantages
    })
}

// 获取产品用户示例数据
const getProductByUserData = () => {
    getProductByUserAPI().then(res => {
        userWitnessList.value = res.data.successCases
    })
}

onMounted(() => {
    if(userStore.userInfo){
        getFunAdvantageData()
        getProductByEnterpriseData()
        getProductByUserData()        
    }

})

// 搜索页跳转
const router = useRouter()
const searchQuery = ref('')
const gotoSearch = () => {
    router.push({
        path: '/position',
        query: {
            keyword: searchQuery.value.trim()
        }
    })
}

const preOne = () => {
    if (selectItem.value > 0) {
        selectItem.value--
        scrollToSelected()
    }
}

const nextOne = () => {
    if (selectItem.value < userWitnessList.value.length - 1) {
        selectItem.value++
        scrollToSelected()
    }
}

// 使用帮助
const handleHelp = () => {
    router.push('/home/help')
}

// 精准偏移量滚动方案
const scrollToSelected = () => {
    nextTick(() => {
        if (!userWitnessListContainer.value) return
        const container = userWitnessListContainer.value
        const selectedElement = container.querySelector(`.item[data-index="${selectItem.value}"]`)
        if (selectedElement) {
            const containerWidth = container.offsetWidth
            const itemLeft = selectedElement.offsetLeft
            let scrollTo = itemLeft - 20
            const maxScroll = container.scrollWidth - containerWidth
            scrollTo = Math.max(0, Math.min(scrollTo, maxScroll))
            container.scrollTo({
                left: scrollTo,
                behavior: 'smooth'
            })
        }
    })
}

const { CustormerCtx, openCustormer } = inject('custormer')

// 打开自助客服面板
const openHelpChat = () => {
    openCustormer()
}

const infoListContainer = ref(null)
const userWitnessListContainer = ref(null)
const selectItem = ref(0)
let isDragging = false
let startX = 0
let scrollLeft = 0

const startDrag = (e) => {
    isDragging = true
    startX = e.pageX - infoListContainer.value.offsetLeft
    scrollLeft = infoListContainer.value.scrollLeft
    infoListContainer.value.style.cursor = 'grabbing'
    infoListContainer.value.style.userSelect = 'none'
}

const duringDrag = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - infoListContainer.value.offsetLeft
    const walk = (x - startX) * 2 // 乘以2增加拖动灵敏度
    infoListContainer.value.scrollLeft = scrollLeft - walk
}

const endDrag = () => {
    isDragging = false
    infoListContainer.value.style.cursor = 'grab'
}

onMounted(() => {
    if (!infoListContainer?.value) return
    const container = infoListContainer.value
    container.addEventListener('mousedown', startDrag)
    container.addEventListener('mousemove', duringDrag)
    container.addEventListener('mouseup', endDrag)
    container.addEventListener('mouseleave', endDrag)
})

onUnmounted(() => {
    if (!infoListContainer?.value) return
    const container = infoListContainer.value
    container.removeEventListener('mousedown', startDrag)
    container.removeEventListener('mousemove', duringDrag)
    container.removeEventListener('mouseup', endDrag)
    container.removeEventListener('mouseleave', endDrag)
})
</script>

<style lang="scss" scoped>
@keyframes flicker {
    0% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-8px);
    }

    100% {
        transform: translateY(0);
    }
}

.tip {
    width:320px;
    font-size: 24px;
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
        width: 112px;
        height: 46px;
        
        &.close {
            background-color: #fff;
             border:1px solid #666;
            span {
                color: #666;
                background-clip: text;
                -webkit-background-clip: text;
                background-image: #666;
               
            }
        }

        &.suss {
            background-color: #f56c6c;
            color: #fff;
        }
    }
}

.banner {
    position: relative;
    width: 100%;
    height: calc(920px - 64px);
    background-image: url('@/assets/images/banner@2x.png');
    background-size: cover;
    background-color: #f6f6f6;
    background-position: bottom right;
    background-repeat: no-repeat;

    .moreIcon {
        position: absolute;
        bottom: 5%;
        left: 50%;
        width: 24px;
        animation: flicker .8s ease 0s infinite normal;
    }

    .titleBar {
        height: 100%;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .text {
            margin-bottom: 40px;

            h2 {
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                font-size: 80px;
                font-weight: bold;
                margin-bottom: 10px;
            }



            span {
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                font-size: 30px;
                opacity: .7;
            }
        }

        .searchBar {
            display: flex;
            justify-content: space-between;
            width: 821px;
            height: 64px;
            border-radius: 17px;
            overflow: hidden;
            background-color: antiquewhite;

            .search-content {
                flex: 1;
                height: 100%;
                padding: 0 20px;
                display: flex;
                justify-content: space-between;
                background-color: #fff;

                .text {
                    height: 100%;
                    display: flex;
                    color: #666666;
                    justify-content: center;
                    align-items: center;
                    text-overflow: ellipsis;

                    input {
                        outline: 0;
                        border: 0;
                        font-size: 20px;
                        padding: 0 10px;
                    }

                    .logo {
                        width: 24px;
                        height: 24px;
                        margin-right: 5px;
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

.dis {
    .navText {
        height: 279px;
        padding-right: 10%;

        .introduce {
            height: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;

            h3 {
                font-size: 40px;
            }

            span {
                color: #666666;

                img {
                    vertical-align: sub;
                    width: 18px;
                }

                .advance {
                    display: flex;
                    gap: 20px;

                  
                    .up,
                    .down {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        width: 36px;
                        height: 36px;
                        border-radius: 50%;
                        background: #e0e0e0;
              
                        img {
                            width: 25px;
                        }

                        &.over {
                            opacity: .4;
                        }
                    }


                }

            }
        }
    }


    .introduce-list {
        width: 110%;
        user-select: none;
        display: flex;
        overflow: auto;
        gap: 24px;
        scroll-snap-type: x mandatory;
        scroll-behavior: smooth;
        -webkit-overflow-scrolling: touch;
        padding: 20px 0;
        -webkit-user-drag: none;

        * {
            -webkit-user-drag: none;
        }

        &::-webkit-scrollbar {
            height: 6px;
            background: transparent;
        }

        &::-webkit-scrollbar-thumb {
            transition: .3s all;
        }

        &:hover::-webkit-scrollbar-thumb {
            background: rgba(0, 0, 0, 0.2);
            border-radius: 3px;
        }

        // 增加阴影
        .item:hover {
            box-shadow: 4px 2px 15.9px 0px rgba(0, 0, 0, 0.229);
        }

        .item {
            transition: all .5s;
            scroll-snap-align: start;
            flex-shrink: 0;
            position: relative;
            padding: 64px 28px;
            width: 300px;
            height: 472px;
            border-radius: 40px;
            background-image: linear-gradient(180deg, #ffffff, #f5f5f5 100%);

            .title {
                margin-bottom: 20px;
                font-size: 32px;
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                font-weight: 400;
                letter-spacing: 0.1px;
                display: flex;
                justify-content: start;
                align-items: center;

                img {
                    -webkit-user-drag: none;
                    pointer-events: none;
                    width: 48px;
                }
            }

            span {
                font-size: 19px;
                display: block;
                width: 220px;
            }

            img.pic {
                position: absolute;
                bottom: 20px;
                right: 20px;
                width: 200px;
                height: 200px;
            }
        }
    }

    .introduce-list-mask {
        width: 110%;
        position: relative;
        overflow: hidden;

        &::after {
            position: absolute;
            right: 0;
            top: 0;
            content: '';
            display: block;
            height: 100%;
            width: 120px;
            background-image: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.8) 50%, white 100%);
            pointer-events: none;
            z-index: 2;
        }
    }

    .advantage {
        display: flex;
        width: 1200px;
        margin: 0 auto;
        max-width: 90%;
        gap: 29px;
        flex-wrap: wrap;

        .item {
            padding: 20px 25px;
            border-radius: 30px;
            min-height: 108px;
            flex: 1;
            min-width: calc(33% - 29px);
            background-image: var(--background-gray);
            // 增加阴影
            &:hover {
                box-shadow: 4px 2px 15.9px 0px rgba(0, 0, 0, 0.229);
            }
            // @include respond-to-down(small) {
            //     min-width: 80%;
            // }

            img {
                display: block;
                margin: 0 auto;
                width: 100%;
                height: 140px;
            }

            h3 {
                margin: 15px 0;
                font-size: 28px;
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
            }

            span {
                font-size: 19px;
            }
        }
    }

    .introduce-user-list {
        width: 110%;
        user-select: none;
        display: flex;
        overflow: auto;
        gap: 24px;
        padding-bottom: 20px;
        padding-left: 20px;
        padding-right: 20px;

        &::-webkit-scrollbar {
            height: 6px;
            background: transparent;
        }

        .item {
            flex-shrink: 0;
            position: relative;
            padding: 68px 20px;
            width: 290px;
            height: 472px;
            border-radius: 40px;
            background-image: linear-gradient(180deg, #f5f5f5, #ffffff 100%);

            .title {
                width: 100%;
                display: flex;
                flex-direction: column-reverse;
                margin-bottom: 20px;
                color: #000;
                font-weight: 800;
                letter-spacing: 0.1px;
                display: flex;
                justify-content: center;
                align-items: center;

                .userInfo {
                    width: 100%;
                    height: 150px;
                    padding-left: 40px;
                    background-color: #fff;
                    border-radius: 20px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    box-shadow: 4px 2px 15.9px 0px rgba(0, 0, 0, 0.05);
                    align-items: start;
                    gap: 10px;

                    h3 {
                        font-size: 28px;
                    }

                    span {
                        font-weight: 400;
                        margin-bottom: 3px;
                    }
                }

                img {
                    width: 200px;
                }
            }

            span.info {
                display: none;
            }

            &.select {
                width: 580px;

                .title {
                    width: 100%;
                    display: flex;
                    flex-direction: row;
                    color: #000;
                    font-weight: 800;
                    letter-spacing: 0.1px;
                    display: flex;
                    justify-content: center;
                    align-items: end;
                    margin-bottom: 0;
                }

                .userInfo {
                    flex-direction: row;
                    justify-content: start;
                    align-items: end;
                    padding-bottom: 30px;
                    background: transparent;
                    box-shadow: none;
                }

                span.info {
                    display: block;
                    padding: 20px;
                    height: 110px;
                    font-size: 18px;
                    background-color: #fff;
                    border-radius: 20px;
                    box-shadow: 4px 2px 15.9px 0px rgba(0, 0, 0, 0.05);
                }
            }
        }
    }

    .introduce-user-list-mask {
        width: 110%;
        position: relative;
        overflow: hidden;

        &::after {
            position: absolute;
            right: 0;
            top: 0;
            content: '';
            display: block;
            height: 100%;
            width: 120px;
            background-image: linear-gradient(to right,
                    transparent 0%,
                    rgba(255, 255, 255, 0.8) 50%,
                    white 100%);
            pointer-events: none; // 允许穿透点击
            z-index: 2;
        }
    }
}

.ask-why {
    width: 90%;
    height: 799px;
    max-width: 1600px;
    margin: 60px auto;
    overflow: hidden;
    padding: 0 7%;
    border-radius: 30px;
    background-image: var(--background-golden);

    .introduce {

        color: #fff;
        height: 200px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        h3 {
            font-size: 38px;
        }

        span {
            img {
                vertical-align: sub;
                width: 18px;
            }
        }
    }

    .content {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
        margin-bottom: 80px;

        // @include respond-to-down(large) {
        //     grid-template-columns: repeat(2, 1fr);
        // }

        // @include respond-to-down(small) {
        //     grid-template-columns: 1fr;
        // }

        .item {
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: start;
            padding: 0 8%;
            padding-top: 10%;
            border-radius: 22px;
            height: 220px;
            background-color: rgba(255, 255, 255, 0.90);

            &:hover {
                box-shadow: 4px 2px 15.9px 0px rgba(0, 0, 0, 0.229);
            }
            h3 {
                font-size: 32px;
                margin: 10px 0;
            }

            span {
                font-size: 18px;
            }

            img.icon {
                position: absolute;
                top: 10%;
                right: 10%;
                opacity: .3;
                width: 66px;
            }
        }
    }
}

.tallBox {
    position: relative;
    width: 100%;
    height: 783px;

    background-image: var(--background-golden);
    padding: 120px 0;

    .w {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .top {
            img {
                width: 402px;
                height: 153px;
            }

            h3 {
                font-size: 72px;
                color: #fff;
                font-weight: 400;
                margin-bottom: 8px;
            }

            span {
                font-size: 20px;
            }
        }

        .down {
            display: flex;
            gap: 25px;

            a {
                font-size: 24px;
                border-radius: 51px;
                color: #fff;
                display: flex;
                justify-content: center;
                align-items: center;
                width: 217px;
                height: 78px;
                background-color: rgba(0, 0, 0, 0.80);
                &:hover{
                    opacity: 0.9;
                }
                &:last-child {
                    background-color: rgba(255, 255, 255, 0.50);
                }
            }
        }

        img.pic {
            position: absolute;
            width: 515px;
            height: 408px;
            bottom: 0;
            right: 10%;
        }
    }
}

.fixed{
    width: 56px;
    height:160px;
    position: fixed;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap:10px;
    right:0;
    bottom: 20%;

    img {
        width: 48px;
        height: 48px;
    }
}
.fixed1{
    width: 138px;
    height:120px;
    position: fixed;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap:10px;
    right:56px;
    bottom: 15%;

    img {
        width: 48px;
        height: 48px;
    }
    ul li{
        display: flex;
        justify-content: center;
        align-items: center;
        width: 138px;
        height: 48px;
        gap:5px;
        &:hover{
            background: linear-gradient(90deg,rgba(181, 133, 66, 0.6), rgba(223, 189, 129, 0.6) 10%);
            color:#B58542;
            border-radius: 7px;
            box-shadow: 0px 3px 12.6px 0px rgba(255,237,184,0.04); 
        }
        img{
            width:20px;
            height: 20px;
        }

        span{
            font-size: 16px;
        }
    }
}
</style>