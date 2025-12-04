<template>
    <div class="job-box" v-if="Object.keys(projects1).length != 0">
        
        <div class="title">
            <div class="top">
                <div class="left">
            
                    <h3>{{projects1.title}}</h3>
                    <h3 class="salary" v-if="projects1.budgetDO != undefined">{{projects1.budgetDO.budgetRange}}</h3>
                    
                </div>
                <div class="right">
                    <!--<div class="more goldenBorder">
                        <img src="@/assets/images/更多 icon@2x.png">
                    </div>
                     <div v-if="flag==false" @click="add(projects1)" class="collect goldenBorder">
                        <img src="@/assets/images/未收藏 icon@2x.png">
                        <span>
                            收藏
                        </span>
                    </div>
                    <div v-if="flag==true" @click="cancle(projects1)" class="collect goldenBorder">
                        <img src="@/assets/images/已收藏 icon@2x.png">
                        <span>
                            取消收藏
                        </span>
                    </div> -->
                    <div @click="chat" class="communication">立即沟通</div>
                </div>
            </div>
            <div class="bottom">
                <div class="by">
                    <!-- <img src="@/assets/images/头像2@2x.png" alt="" class="pic"> -->
                    <img :src="projects1.userDO.avatar" alt="" class="pic">
                    <span>{{projects1.userDO.nickname}}</span>
                    <div class="status-tags">
                        <span class="tag online">在线</span>
                        <!-- <span class="tag">已实名</span> -->
                        <span class="tag" v-if="projects1.userDO.identityStatus==0">未实名</span>
                        <span class="tag" v-if="projects1.userDO.identityStatus==1">已实名</span>
                    </div>
                </div>

                <div class="reply">
                    <img src="" alt="">
                    <span>回复率99%</span>
                </div>
                <div class="address">
                    {{ projects1.place }}
                </div>
            </div>
        </div>
        <div class="detail" v-if="projects1.budgetDO != undefined">
            <div class="summary-box">
                <div class="item">
                    <img src="@/assets/images/合作方式 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>合作方式</span>
                        <span class="b">{{projects1.budgetDO.cooperate}}</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/预计收入 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>预计收入</span>
                        <span class="b">{{projects1.budgetDO.budgetRange}}</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/预计工期 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>预计工期</span>
                        <span class="b">{{projects1.budgetDO.workHours}}</span>
                    </div>
                </div>
                <div class="item" >
                    <img src="@/assets/images/金额 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>预计结算方式</span>
                        <span class="b">{{projects1.budgetDO.settlement}}</span>
                    </div>
                </div>
            </div>
            <div class="nav-title">
                <h3>项目内容</h3>
                <div class="get-code">
                    <img class="code" src="@/assets/images/扫码分享 icon_1@2x.png">
                    <span>扫码分享项目</span>
                </div>
            </div>
            <div class="tagbox">
                <span class="tag" v-for="(item, index) in processedProject1.capacityArr" :key="index">{{item}}</span>
                <!-- <span class="tag">全栈开发</span>
                <span class="tag">后端技术</span>
                <span class="tag">JAVA</span>
                <span class="tag">uniapp</span>
                <span class="tag">人工智能</span> -->
            </div>
            <div class="introduction">
                <h3>项目描述</h3>
                {{ projects1.description }}
                <!-- {{ requirement || '无描述' }} -->
            </div>
        </div>
        <div class="mapBox">
            <div class="nav-title">
                <h3>工作地址</h3>
            </div>
            <div class="address">
                <img class="icon" src="@/assets/images/定位icon@2x.png">
                <p>{{projects1.place}}</p>
            </div>
            <div class="mapCtx">
                <div class="ctx"></div>
            </div>
        </div>
        <!-- <div class="moreDetail">
            <a href="JavaScript:;" @click="gotoDetail" class="moreBtn uselink">查看更多</a>
        </div> -->
    </div>
</template>

<script setup>
import { ref, watch, onMounted, inject } from 'vue';
import { useRouter } from 'vue-router';
import { isCollectionProjects, addCollectionProjects, cancleCollectionProjects } from '@/apis/cooperation';
import { useUserStore } from '@/stores/user';
import { chatAPI } from '@/apis/chat';
import { ElMessage } from 'element-plus';
const flag = ref(false)
const props = defineProps({
    positionItem: { default: {}, type: Object },
    projects1: { default: () => ({}), type: Object }
})
const emit = defineEmits(['chat']);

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
let processedProject1 = ref({})
//加入收藏
const add = async(projects1) => {
    const ress = await addCollectionProjects(projects1)
    ElMessage({
                message: ress.message,
                type: 'success'
            })  
    getIsCollectionProjects(projects1)
    console.log("p11", projects1, projects1.id, projects1.userId)
}
//取消收藏
const cancle = async(projects1) => {
    const rss = await cancleCollectionProjects(projects1)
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
        const res = await isCollectionProjects(projects)
        if(res.data == undefined){
            flag.value = false
        }
        if(res.data != undefined){
            flag.value = true
        }
            console.log("是否收藏", res, res.data)
    }
}

// 跳转到项目详情页
const router = useRouter();
const gotoDetail = () => {
    const projectId = props.projects1?.id;
    if (projectId) {
        const _route = router.resolve({ path: `/together/project/${projectId}` });
        window.open(_route.href, '_blank');
    } else {
        console.error('💬 [用户端-共创] 项目ID不存在');
    }
};

watch(
    () => props.projects1,
    (newProject) => {
        console.log("原始数据:", newProject);
        if (newProject) {
            // 创建副本并处理
            let processedProject = { ...newProject };
            
            // 处理日期
            // if (processedProject.createTime) {
            //     processedProject.createTime = processedProject.createTime.substring(0, 10);
            // }
            
            // 处理标签数组（确保始终有这个属性）
            processedProject = {
                ...(processedProject || {}), // 防止teamRecruitmentDO为undefined
                capacityArr: processedProject.capacityTags 
                    ? processedProject.capacityTags.split(",").filter(Boolean)
                    : []
            };
            
            // 赋值给响应式变量
            processedProject1.value = processedProject;
            console.log("处理后的数据:", processedProject1.value, props.projects1);
            getIsCollectionProjects(props.projects1)
        }
    },
    { 
        deep: true,
        immediate: true // 初始加载时就执行一次
    }
);


const requirement = ref("职位描述：\n1、负责基于Java的后端系统设计与开发，确保代码规范性和可维护性；\n2、熟练运用Redis和Mysql进行数据存储与处理，优化数据库性能；\n3、参与零售行业相关功能模块的技术实现，解决复杂业务场景问题；\n4、独立完成远程工作任务，按时交付高质量代码。\n\n岗位要求：\n1、具备3～5年Java后端开发经验，熟悉Spring/Spring Boot框架；\n2、精通Mysql数据库设计及查询优化，了解缓存技术如Redis；\n3、有零售行业项目经验者优先，能够快速理解业务需求并转化为技术方案；\n4、责任心强，具备独立解决问题的能力，适应远程工作模式。")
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
                    cursor: pointer;
                    transition: background .2s;
                    
                    &:hover {
                        background: var(--background-select-golden);
                    }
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
                    }
                }
            }



            .address::before,
            .reply::before {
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
        }
    }

    .detail {
        padding: 30px 0;
        padding-top: 30px;

        .summary-box {
            padding: 0 32px;
            padding-bottom: 32px;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            column-gap: 24px;

            .item {
                display: flex;
                align-items: center;
                background-color: #fff;
                height: 72px;
                gap: 8px;
                padding: 0 0 0 16px;
                border: 1px solid #e0e0e0;
                border-radius: 12px;

                img.icon {
                    width: 40px;
                    height: 40px;
                }

                .sub {
                    display: flex;
                    flex-direction: column;
                    font-size: 16px;

                    .b {
                        font-weight: 800;
                    }
                }
            }
        }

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
            padding: 32px 32px;
            font-size: 20px;
            word-wrap: break-word;
            white-space: pre-wrap;
            line-height: 36px;
            border-bottom: 1px solid #e0e0e0;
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