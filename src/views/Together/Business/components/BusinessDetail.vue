<template>
    <div class="job-box">
        <div class="title">
            <div class="top">
                <div class="left">
                    <h3>{{projects1.name}}</h3>
                </div>
                <div class="right">
                 <!--    <div class="more goldenBorder">
                        <img src="@/assets/images/更多 icon@2x.png">
                    </div>
                    <div  v-if="flag==false" @click="adds(projects1)"  class="collect goldenBorder">
                        <img src="@/assets/images/未收藏 icon@2x.png">
                        <span>
                            收藏
                        </span>
                    </div>
                    <div v-if="flag==true" @click="cancles(projects1)" class="collect goldenBorder">
                        <img src="@/assets/images/已收藏 icon@2x.png">
                        <span>
                            取消收藏
                        </span>
                    </div> 
                    <div class="fast-sub"><span>一键投递</span></div>-->
                    <div @click="chat" class="communication">立即沟通</div>
                </div>
            </div>
            <div class="bottom">
                <div class="by">
                    <img v-if="projects1?.userDO?.avatar" :src="projects1.userDO.avatar" alt="" class="pic">
                    <span v-if="projects1?.userDO?.nickname">{{projects1.userDO.nickname}} 用户ID：{{projects1.userId}}</span>
                    <div class="status-tags">
                        <span class="tag online">在线</span>
                        <!-- <span class="tag enterprise">企业认证</span> -->
                        <span class="tag" v-if="projects1?.userDO?.identityStatus===0">未实名</span>
                        <span class="tag" v-if="projects1?.userDO?.identityStatus===1">已实名</span>
                    </div>
                </div>
                <div class="address" v-if="projects1.place">
                    {{ projects1.place.length > 10 ? projects1.place.substring(0,15) : projects1.place}}
                    {{ projects1.place.length > 10 ? '…' : ''}}
                </div>
                <div class="reply">
                    <span>{{ projects1.createTime }}</span>
                </div>
            </div>
        </div>
        <div class="detail">
            <div class="projectCtx">
                <ProjectListView :projectList="processedProject1.attachmentDOList"></ProjectListView>
            </div>

            <div class="nav-title">
                <h3>项目详情</h3>
            </div>
            <div class="introduction">
                {{ projects1.detail || '无描述' }}
            </div>
            <div class="findTalent-box">
                <div class="nav-title">
                    <h3>寻找人才</h3>
                </div>
                <div class="tags">
                    <div class="tag" v-for="(item, index) in processedProject1.teamRecruitmentDO.lookingTeamsArr" :key="index">{{item}}</div>
                    <!-- <div class="tag">市场合伙人</div>
                    <div class="tag">运营负责人</div> -->
                </div>
                <!-- <div class="introduction">
                    {{ findTalent || '无描述' }}
                </div> -->
            </div>

            <div class="nav-title">
                <h3>项目优势</h3>
            </div>
            <div class="introduction">
                {{ projects1.advantages || '无描述' }}
            </div>
            <div class="sourceBox">
                <div class="user">
                    <img v-if="projects1?.userDO?.avatar" :src="projects1.userDO.avatar" alt="" class="pic">
                    <!-- <img class="pic" src="@/assets/images/头像7_1@2x.png"> -->
                    <div class="info">
                        <div class="top">
                            <h3 v-if="projects1?.userDO?.nickname">{{projects1.userDO.nickname}}</h3>
                            <span class="online">在线</span>
                            <!-- <span class="enterprise">企业认证</span> -->
                            <span class="tag" v-if="projects1?.userDO?.identityStatus===0">未实名</span>
                            <span class="tag" v-if="projects1?.userDO?.identityStatus===1">已实名</span>
                        </div>
                        <div class="bottom">
                            <span class="uselink" @click="gotoComp">用户ID：{{projects1.userId}}</span>
                        </div>
                    </div>
                </div>
                <div class="get-code">
                    <img class="code" src="@/assets/images/微信扫码 icon_1@2x.png">
                    <span>扫码与合伙人随时沟通</span>
                </div>
            </div>
            <div class="mapBox">
                <div class="nav-title">
                    <h3>工作地址</h3>
                </div>
                <div class="address">
                    <img class="icon" src="@/assets/images/定位icon@2x.png">
                    <!-- <p>西安·雁塔区·科技二路科旺大厦3A1201</p> -->
                    <p>
                        {{ projects1.place }}·{{ projects1.detail1 }}
                    </p>
                </div>
                <div class="mapCtx">
                    <div class="ctx"></div>
                </div>
            </div>
        </div>
        <!-- <div class="moreDetail">
            <a href="JavaScript:;" @click="gotoDetail" class="moreBtn uselink">查看更多</a>
        </div> -->
    </div>
</template>

<script setup>
import { ref, watch, computed, inject } from 'vue';
import { useRouter } from 'vue-router';
import { isCollectionSpace, addCollectionSpace, cancleCollectionSpace } from '@/apis/space';
import { useUserStore } from '@/stores/user';
import { chatAPI } from '@/apis/chat';
import ProjectListView from './ProjectListView.vue';
import demo1 from '@/assets/images/创业图1@2x.png'
import demo2 from '@/assets/images/创业图2@2x.png'
import demo3 from '@/assets/images/创业图3@2x.png'

let processedProject1 = ref({
    teamRecruitmentDO: {} 
})
const flag = ref(false)
const props = defineProps({
    positionItem: { default: {}, type: Object },
    projects1: { default: () => ({}), type: Object }
})

// 注入全局聊天对象
const globalChat = inject('chat')
// 获取用户信息
const userStore = useUserStore()

const chat = async () => {
    console.log('========================================');
    console.log('💬 [用户端-共创] 点击立即沟通');
    console.log('💬 [用户端-共创] 项目详情:', props.projects1);
    console.log('💬 [用户端-共创] 项目发布者ID:', props.projects1?.userDO?.id || props.projects1?.userId);
    
    if (!props.projects1) {
        ElMessage.error('项目信息不存在');
        return;
    }
    
    // 获取目标用户ID（项目发布者）
    const targetUserId = props.projects1?.userDO?.id || props.projects1?.userId;
    if (!targetUserId) {
        console.error('💬 [用户端-共创] 无法获取项目发布者ID');
        ElMessage.error('无法获取项目发布者信息');
        return;
    }
    
    // 获取当前用户ID
    const currentUserId = userStore.userInfo?.id;
    if (!currentUserId) {
        console.error('💬 [用户端-共创] 当前用户未登录');
        ElMessage.error('请先登录');
        return;
    }
    
    console.log('💬 [用户端-共创] 当前用户ID:', currentUserId);
    console.log('💬 [用户端-共创] 目标用户ID:', targetUserId);
    
    try {
        if (globalChat?.chatWithHr) {
            console.log('💬 [用户端-共创] 调用全局chatWithHr方法');
            await globalChat.chatWithHr(targetUserId);
            console.log('💬 [用户端-共创] 聊天窗口已打开');
        } else {
            // 如果没有全局方法，直接调用API
            console.log('💬 [用户端-共创] 全局chat对象不可用，直接调用API');
            const res = await chatAPI.createConversation(currentUserId, targetUserId);
            console.log('💬 [用户端-共创] 创建会话成功:', res);
            ElMessage.success('聊天会话已创建');
            
            // 发射事件，让父组件处理
            emit("chat", props.projects1);
        }
        console.log('========================================');
    } catch (error) {
        console.error('💬 [用户端-共创] 创建会话失败:', error);
        ElMessage.error('创建会话失败，请稍后重试');
        console.log('========================================');
    }
}

//加入收藏
const adds = async(projects1) => {
    const ress = await addCollectionSpace(projects1)
    ElMessage({
                message: ress.message,
                type: 'success'
            })  
    getIsCollectionProjects(projects1)
    console.log("p11", projects1, projects1.id, projects1.userId)
}
//取消收藏
const cancles = async(projects1) => {
    const rss = await cancleCollectionSpace(projects1)
    ElMessage({
                message: rss.message,
                type: 'success'
            })  
    getIsCollectionProjects(projects1)
    console.log("p11", projects1, projects1.id, projects1.userId)
}

//判断是否收藏
const getIsCollectionProjects = async(projects) =>{
    console.log("pppppppp", projects.id)
    if(projects.id != undefined){
        const res = await isCollectionSpace(projects)
        if(res.data == undefined){
            flag.value = false
        }
        if(res.data != undefined){
            flag.value = true
        }
            console.log("是否收藏", res, res.data)
    } 
}
watch(
    () => props.projects1,
    (newProject) => {
        console.log("原始数据:", newProject);
        if (newProject) {
            // 创建副本并处理
            let processedProject = { ...newProject };
            
            // 处理日期
            if (processedProject.createTime) {
                processedProject.createTime = processedProject.createTime.substring(0, 10);
            }
            
            // 处理标签数组（确保始终有这个属性）
            processedProject.teamRecruitmentDO = {
                ...(processedProject.teamRecruitmentDO || {}), // 防止teamRecruitmentDO为undefined
                lookingTeamsArr: processedProject.teamRecruitmentDO?.lookingTeamsTags 
                    ? processedProject.teamRecruitmentDO.lookingTeamsTags.split(",").filter(Boolean)
                    : []
            };
            
            // 赋值给响应式变量
            processedProject1.value = processedProject;
            console.log("处理后的数据:", processedProject1.value);
          //  const projectList = processedProject.attachmentDOList
            getIsCollectionProjects(props.projects1)
        }
    },
    { 
        deep: true,
        immediate: true // 初始加载时就执行一次
    }
);


// const projectList = ref([
//     { title: '特色面馆', image: demo1 },
//     { title: '中式私房面', image: demo2 },
//     { title: '连锁运营品牌', image: demo3 },
//     { title: '特色面馆', image: demo1 }
// ])
const requirement = ref("项目背景：“八爷拌面”以寻味全国特色拌面为品牌故事，切入传统面食市场。面食虽为国民刚需美食，但市场同质化严重，缺乏风格化品牌，八爷凭借地域融合特色和中央厨房供应链，形成差异化竞争力。\n\n目标用户：面向两类人群：一是追求多元风味、注重用餐体验的大众消费者；二是寻求成熟品牌赋能、降低创业风险的投资者（合伙人）\n\n解决痛点：1.打破同质化：提供独具地域特色的拌面产品，避免平庸竞争；2.标准化出品：通过中央厨房统一生产配送核心物料，保证口味稳定，减少对厨师的依赖；3.赋能单店：通过集约化供应链和持续研发，提升单店抗风险能力和竞争力。\n\n解决痛点：1.打破同质化：提供独具地域特色的拌面产品，避免平庸竞争；2.标准化出品：通过中央厨房统一生产配送核心物料，保证口味稳定，减少对厨师的依赖；3.赋能单店：通过集约化供应链和持续研发，提升单店抗风险能力和竞争力。")


const advantage = ref('1.“差异化产品：以“寻味各地”为特色，打破传统面馆同质化，形成独特品牌记忆点；\n2.供应链壁垒：中央厨房统一生产配送，保障口味标准化与稳定性，降低门店操作难度；\n3.轻资产扩张模式：通过加盟快速拓店，总部聚焦供应链与品牌赋能，实现低风险规模化；\n4.持续研发能力：紧跟市场趋势迭代产品，持续为门店提供竞争力。')


const findTalent = ref('1.加盟拓展专家：负责市场开拓与合伙人管理；2.供应链品控专员：保障中央厨房生产与物料标准化。；3.产品研发师：专注地域特色面品创新与转化；4.品牌运营官：擅长品牌IP故事营销与数字化推广。；5.运营培训师：落实门店SOP与加盟商培训体系。')

// 薪水格式化 
const salaryFormat = (num) => {
    if (isNaN(num)) return num
    return num > 9999 ? (num / 1000) + 'k' : num
}
</script>

<style lang="scss" scoped>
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

                .fast-sub {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #fff;
                    border-radius: 8px;
                    width: 122px;
                    height: 43px;
                    background: var(--background-lightGolden4);

                    span {
                        font-weight: 800;
                        font-size: 18px;
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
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
                }
            }
        }

        .bottom {
            display: flex;
            align-items: center;
            gap: 25px;
            font-size: 16px;

            .by {
                display: flex;
                align-items: center;
                gap: 4px;

                img.pic {
                    width: 24px;
                    height: 24px;
                    border-radius: 4px;
                }

                .status-tags {
                    display: flex;
                    gap: 5px;

                    .tag {
                        display: flex;
                        align-items: center;
                        font-size: 14px;
                        padding: 2px 10px;
                        gap: 4px;
                        background-color: #f7f7f7;
                        border-radius: 8px;

                        &.online {
                            background-color: #ebfbee;
                            color: #2ed64d;

                            &::before {
                                display: block;
                                content: '';
                                width: 6px;
                                height: 6px;
                                border-radius: 50%;
                                background-color: #2ed64d;
                            }
                        }

                        &.enterprise {
                            color: #5d8ef0;
                            background-color: #dfe8fc;

                            &::before {
                                display: block;
                                content: '';
                                width: 12px;
                                height: 14px;
                                background-image: url('@/assets/images/企业认证 icon@2x.png');
                                background-repeat: no-repeat;
                                background-size: 100% 100%;
                            }
                        }
                    }
                }
            }



            .address::before,
            .reply::before,
            .active::before {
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

            .reply::before {
                background-image: url('@/assets/images/时间 icon.png');
            }

            .active::before {
                background-image: url('@/assets/images/时间 icon.png');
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
                img.code {
                    width: 14px;
                    margin-right: 5px;
                }

                span {
                    color: #666666;
                    font-size: 16px;
                }
            }

            .more {
                display: flex;
                align-items: center;
                gap: 3px;

                img {
                    width: 16px;
                }

                color: #666666;
                font-size: 16px;
            }

        }

        .projectCtx {
            padding-left: 32px;
            width: 940px;
            margin-bottom: 12px;
        }

        .tagbox {
            padding: 0 32px;
            margin: 16px 0;
            display: flex;
            column-gap: 17px;
            flex-wrap: wrap;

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
            padding: 16px 32px;
            padding-bottom: 24px;
            font-size: 20px;
            word-wrap: break-word;
            white-space: pre-wrap;
            line-height: 36px;
        }

        .findTalent-box {
            margin: 16px;
            margin-bottom: 32px;
            padding: 24px;
            background-color: #faf6f0;
            border-radius: 20px;

            .nav-title {
                padding: 0;
                font-size: 24px;
            }

            .tags {
                display: flex;
                justify-content: start;
                align-items: center;
                padding: 16px 0;
                gap: 16px;

                .tag {
                    font-size: 16px;
                    padding: 4px 10px;
                    border-radius: 4px;
                    background-image: var(--background-lightGolden4);
                    border: 0.5px solid #efbe79;
                }
            }

            .introduction {
                padding: 0;
            }
        }

        .project-box {
            padding: 0 32px;
            margin-bottom: 32px;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
        }

        .service-box {
            padding: 0 32px;
            margin: 32px 0;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
        }


        .sourceBox {
            border-top: 1px solid #e0e0e0;
            padding: 0 32px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 96px;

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
                            display: flex;
                            align-items: center;
                            gap: 2px;
                            font-size: 14px;
                            padding: 2px 10px;
                            background-color: #f2f2f2;

                            &.enterprise {
                                color: #5d8ef0;
                                background-color: #dfe8fc;

                                &::before {
                                    display: block;
                                    content: '';
                                    width: 12px;
                                    height: 14px;
                                    background-image: url('@/assets/images/企业认证 icon@2x.png');
                                    background-repeat: no-repeat;
                                    background-size: 100% 100%;
                                }
                            }

                            &.online {
                                background-color: #ebfbee;
                                color: #2ed64d;

                                &::before {
                                    display: block;
                                    content: '';
                                    width: 6px;
                                    height: 6px;
                                    border-radius: 50%;
                                    background-color: #2ed64d;
                                }
                            }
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
    }


    .mapBox {
        border-top: 1px solid #e0e0e0;

        .nav-title {
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 32px;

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