<template>
    <div>
        <div class="banner">
            <div class="titleBar">
                <div class="w">
                    <div class="text">
                        <h2>让经验发光&nbsp;&nbsp;让价值被看见</h2>
                        <span>专为35+职场人打造的专属求职社区。</span>
                    </div>
                    <div class="searchBar">
                        <div class="search-content">
                            <div class="text">
                                <img class="logo" src="@/assets/images/搜索icon@2x.png" alt="">
                                <input type="text" placeholder="搜索职位、公司、技能">
                            </div>
                            <div class="text">
                                <img class="logo" src="@/assets/images/定位 icon@2x.png" alt="">
                                西安
                            </div>
                        </div>
                        <div class="search-btn">搜索</div>
                    </div>
                </div>
            </div>
            <img src="@/assets/images/下拉提示 icon@2x.png" class="moreIcon">
        </div>
        <div class="w dis">
            <div class="navText">
                <div class="introduce">
                    <h3>你的35+不是终点 而是专业价值的起点</h3>
                    <span>
                        即刻使用
                        <img src="@/assets/images/进入 icon@2x.png">
                    </span>
                </div>
            </div>
            <div class="introduce-list-mask">
                <div class="introduce-list" ref="infoListContainer">
                    <div class="item">
                        <div class="title">
                            <img src="@/assets/images/引导icon@2x.png" draggable="false" @dragstart.prevent
                                @mousedown.prevent>
                            职位应聘
                        </div>
                        <span>
                            AI基于经验和技能，精准为35+人群提供优质职业机会
                        </span>
                        <img src="@/assets/images/职位应聘icon@2x.png" class="pic">
                    </div>
                    <div class="item">
                        <div class="title">
                            <img src="@/assets/images/引导icon@2x.png">
                            经验广场
                        </div>
                        <span>
                            实名认证社区，分享行业洞察，交流职场智慧，价值共创共享
                        </span>
                        <img src="@/assets/images/经验广场 icon@2x.png" class="pic">
                    </div>
                    <div class="item">
                        <div class="title">
                            <img src="@/assets/images/引导icon@2x.png">
                            创业合作
                        </div>
                        <span>
                            连接创业者、投资人、技术专家，探索商业合作机会
                        </span>
                        <img src="@/assets/images/创业合作 icon@2x.png" class="pic">
                    </div>
                    <div class="item">
                        <div class="title">
                            <img src="@/assets/images/引导icon@2x.png">
                            牛人搭子
                        </div>
                        <span>
                            在广场中找到适合你的牛人搭子，一起做点有趣的事情
                        </span>
                        <img src="@/assets/images/牛人搭子@2x.png" class="pic">
                    </div>
                    <div class="item">
                        <div class="title">
                            <img src="@/assets/images/引导icon@2x.png">
                            全方位支持
                        </div>
                        <span>
                            在广场中找到适合你的牛人搭子，一起做点有趣的事情
                        </span>
                        <img src="@/assets/images/职位应聘icon@2x.png" class="pic">
                    </div>
                    <div class="item" style="opacity: 0;">
                    </div>
                </div>
            </div>
            <div class="navText">
                <div class="introduce">
                    <h3>优秀企业的抗风险人力资源引擎</h3>
                    <span>
                        即刻使用
                        <img src="@/assets/images/进入 icon@2x.png">
                    </span>
                </div>
            </div>
            <div class="advantage">
                <div class="item">
                    <img src="@/assets/images/降本又增效@2x.png" alt="">
                    <h3>降本又增效</h3>
                    <span>
                        降低重复招聘&培训成本,发现稳定性强、忠诚度高的35+人才
                    </span>
                </div>
                <div class="item">
                    <img src="@/assets/images/降本又增效@2x.png" alt="">
                    <h3>AI高效匹配</h3>
                    <span>
                        通过AI获取即时战力人才，缩短关键岗位填补周期，优化团队结构
                    </span>
                </div>
                <div class="item">
                    <img src="@/assets/images/降本又增效@2x.png" alt="">
                    <h3>提升企业形象</h3>
                    <span>
                        认证“年龄友好雇主”，低成本提升公益曝光度、撬动国家政策红利
                    </span>
                </div>
                <div class="item">
                    <h3>即战型人才库</h3>
                    <span>
                        可信认证(身份+技能)+ 职业动机评估，节省调查成本
                    </span>
                </div>
                <div class="item">
                    <h3>项目制合作</h3>
                    <span>
                        根据项目雇佣人才，无需长期雇佣，降低人力成本
                    </span>
                </div>
            </div>
        </div>
        <div class="ask-why">
            <div class="introduce">
                <h3>为什么选择和光通35？</h3>
                <span>
                    即刻使用
                    <img src="@/assets/images/进入 icon@2x.png">
                </span>
            </div>
            <div class="content">
                <div class="item">
                    <img src="@/assets/images/极致灵活@2x.png" class="icon">
                    <h3>品控严格</h3>
                    <span>
                        从隐私保护到企业认证，全流程实名认证，专业背景验证，确保平台质量
                    </span>
                </div>
                <div class="item">
                    <img src="@/assets/images/精准匹配@2x.png" class="icon">
                    <h3>精准匹配</h3>
                    <span>
                        智能AI基于经验、技能提取个人职场DNA精准推荐工作机会
                    </span>
                </div>
                <div class="item">
                    <img src="@/assets/images/极致灵活@2x.png" class="icon">
                    <h3>价值重塑</h3>
                    <span>
                        服务35+人群，将“经验”从简历上的模糊词变为可量化、交易、增值的“硬资产”
                    </span>
                </div>
                <div class="item">
                    <img src="@/assets/images/生态社区@2x.png" class="icon">
                    <h3>生态社区</h3>
                    <span>
                        让分散的个体在社区中找到归属、资源与一起前进的力量。
                    </span>
                </div>
                <div class="item">
                    <img src="@/assets/images/极致灵活@2x.png" class="icon">
                    <h3>极致灵活</h3>
                    <span>
                        尊重用户对“时间主权”的掌控，提供从全职到碎片化的全频谱工作选择
                    </span>
                </div>
                <div class="item">
                    <img src="@/assets/images/极致灵活@2x.png" class="icon">
                    <h3>高效便捷</h3>
                    <span>
                        丰富的工作岗位库，提供一站式应聘服务，快速响应，提升效率
                    </span>
                </div>
            </div>
        </div>
        <div class="w dis">
            <div class="navText">
                <div class="introduce">
                    <h3>因为和光通35 他们变得更好</h3>
                    <span>
                        <div class="advance">
                            <div :class="{ up: true, over: selectItem == 0 }" @click="preOne">
                                <img src="@/assets/images/前 icon@2x.png" alt="">
                            </div>
                            <div :class="{ down: true, over: selectItem == userList.length - 1 }" @click="nextOne">
                                <img src="@/assets/images/后@2x.png">
                            </div>
                        </div>
                    </span>
                </div>
            </div>
            <div class="introduce-user-list-mask">
                <div class="introduce-user-list" ref="userListContainer">
                    <div :class="{ item: true, select: selectItem == index }" v-for="(item, index) in userList"
                        :key="index" :data-index="index">
                        <div class="title">
                            <div class="userInfo">
                                <h3>{{ item.name }}</h3>
                                <span>{{ item.job }}</span>
                            </div>
                            <img :src="item.pic" alt="">
                        </div>
                        <span class="info">
                            {{ item.info }}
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
                        <a>找工作</a>
                        <a>我要招聘</a>
                    </div>
                </div>
            </div>
        </div>
        <div class="footer">
            <div class="w">
                <div class="top">
                    <div class="left">
                        <ul>
                            <h3>快捷入口</h3>
                            <li>找工作</li>
                            <li>找人才</li>
                            <li>企业服务</li>
                            <li>关于我们</li>
                        </ul>
                        <ul>
                            <h3>服务中心</h3>
                            <li>找工作</li>
                            <li>找人才</li>
                            <li>企业服务</li>
                            <li>关于我们</li>
                        </ul>
                        <ul>
                            <h3>帮助中心</h3>
                            <li>找工作</li>
                            <li>找人才</li>
                            <li>企业服务</li>
                            <li>关于我们</li>
                        </ul>
                    </div>
                    <div class="right">
                        <p>下载和光通app</p>
                        <img src="@/assets/images/二维码_1@2x.png" alt="">
                    </div>
                </div>
                <div class="buttom">
                    <div class="left">
                        <span>©2025 西安和光通信息科技有限公司</span>
                        <span>陕A2-20044015号</span>
                        <span>陕公网安备44030702002688号</span>
                    </div>
                    <div class="right">

                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { nextTick, ref, onMounted, onUnmounted } from 'vue'
import userpic from '@/assets/images/人物1@2x.png'
const selectItem = ref(0)
const proAdvIndex = ref(0)
const userListContainer = ref(null)
const userList = ref([
    {
        name: '赵飞祥',
        job: 'PHP后端工程师',
        pic: userpic,
        info: '“投128份简历才换1个面试，35岁后连简历都被AI过滤！和光通直聘专推‘经验优先’岗位，终于有企业认可我15年项目把控能力，薪资比上份工作还涨20%，达到年薪56万。”'
    },
    {
        name: '李熙月',
        job: '全职宝妈',
        pic: userpic,
        info: '“投128份简历才换1个面试，35岁后连简历都被AI过滤！和光通直聘专推‘经验优先’岗位，终于有企业认可我15年项目把控能力，薪资比上份工作还涨20%，达到年薪56万。”'
    },
    {
        name: '李晓飞',
        job: '海淘网HR',
        pic: userpic,
        info: '“投128份简历才换1个面试，35岁后连简历都被AI过滤！和光通直聘专推‘经验优先’岗位，终于有企业认可我15年项目把控能力，薪资比上份工作还涨20%，达到年薪56万。”'
    },
    {
        name: '王鑫飞',
        job: '创业青年/CEO',
        pic: userpic,
        info: '“投128份简历才换1个面试，35岁后连简历都被AI过滤！和光通直聘专推‘经验优先’岗位，终于有企业认可我15年项目把控能力，薪资比上份工作还涨20%，达到年薪56万。”'
    }
])

const preOne = () => {
    if (selectItem.value > 0) {
        selectItem.value--
        scrollToSelected()
    }
}

const nextOne = () => {
    if (selectItem.value < userList.value.length - 1) {
        selectItem.value++
        scrollToSelected()
    }
}

// 精准偏移量滚动方案
const scrollToSelected = () => {
    nextTick(() => {
        if (!userListContainer.value) return
        const container = userListContainer.value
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

const infoListContainer = ref(null)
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
    const container = infoListContainer.value
    container.addEventListener('mousedown', startDrag)
    container.addEventListener('mousemove', duringDrag)
    container.addEventListener('mouseup', endDrag)
    container.addEventListener('mouseleave', endDrag)
})

onUnmounted(() => {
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

                // @include respond-to-down(large) {
                //     font-size: 58px;
                // }

                // @include respond-to-down(small) {
                //     text-align: center;
                //     font-size: 37px;
                // }
            }



            span {
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                font-size: 30px;
                opacity: .7;

                // @include respond-to-down(small) {
                //     text-align: center;
                //     font-size: 25px;
                // }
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

            // @include respond-to-down(large) {
            //     width: 550px;
            // }

            // @include respond-to-down(small) {
            //     width: 90%;
            // }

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
                        font-size: 16px;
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

                // @include respond-to-down(large) {
                //     width: 150px;
                // }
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

.footer {
    .w {
        width: 1200px;
        overflow: hidden;

        // @include respond-to-down(large) {
        //     width: 1000px;
        // }

        // @include respond-to-down(small) {
        //     width: 500px;
        // }

        .top {
            padding: 40px 0;
            border-bottom: 1px solid #e0e0e0;
            display: flex;
            justify-content: space-between;
            height: 228px;

            // @include respond-to-down(small) {
            //     padding: 20px 0;
            // }

            .left {
                display: flex;
                gap: 100px;

                // @include respond-to-down(small) {
                //     gap: 10px;
                // }

                li {
                    color: #333333;
                    font-size: 16px;
                    margin: 10px 0;
                }
            }

            .right {
                text-align: center;


                img {
                    margin-top: 20px;
                    width: 134px;
                }
            }
        }

        .buttom {
            height: 60px;
            display: flex;
            justify-content: space-between;
            align-items: center;

            .left {
                display: flex;
                gap: 10px;
                font-size: 14px;
                color: #333333;
            }
        }
    }
}
</style>