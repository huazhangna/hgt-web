<template>
    <div class="job-box">
        <div class="title">
            <div class="top">
                <div class="left">
                    
                    <h3>{{projetDetail.name}}</h3>
                </div>
                <div class="right">
                    <div class="more goldenBorder">
                        <img src="@/assets/images/更多 icon@2x.png">
                    </div>
                    <!-- <div  v-if="flag==false" @click="adds(projetDetail)"  class="collect goldenBorder">
                        <img src="@/assets/images/未收藏 icon@2x.png">
                        <span>
                            收藏
                        </span>
                    </div>
                    <div v-if="flag==true" @click="cancles(projetDetail)" class="collect goldenBorder">
                        <img src="@/assets/images/已收藏 icon@2x.png">
                        <span>
                            取消收藏
                        </span>
                    </div> -->
                    <div class="fast-sub"><span>一键投递</span></div>
                    <div class="communication">立即沟通</div>
                </div>
            </div>
            <div class="bottom">
                <div class="by">
                    <img v-if="projetDetail?.userDO?.avatar" :src="projetDetail.userDO.avatar" alt="" class="pic">
                    <span v-if="projetDetail?.userDO?.nickname">{{projetDetail.userDO.nickname}} 用户ID：{{projetDetail.userId}}</span>
                    <div class="status-tags">
                        <span class="tag online">在线</span>
                        <!-- <span class="tag enterprise">企业认证</span> -->
                        <span class="tag" v-if="projetDetail?.userDO?.identityStatus===0">未实名</span>
                        <span class="tag" v-if="projetDetail?.userDO?.identityStatus===1">已实名</span>
                    </div>
                </div>
                <div class="address">
                    {{ projetDetail.place }}
                </div>
                <div class="reply">
                    <span>{{ projetDetail.createTime }}</span>
                </div>
            </div>
        </div>
        
        <div class="detail">
            <div class="projectCtx">
                <ProjectListView :projectList="imgList"></ProjectListView>
            </div>

            <div class="nav-title">
                <h3>项目详情</h3>
            </div>
            <div class="introduction">
                {{ projetDetail.detail || '无描述' }}
            </div>
            <div class="nav-title">
                <h3>创始人介绍</h3>
            </div>
            <div class="introduction">
                {{ projetDetail.teamRecruitmentDO.chuang }}
            </div>
            <div class="nav-title">
                <h3>现有团队</h3>
            </div>
            <div class="introduction">
                {{ projetDetail.teamRecruitmentDO.existingTeam }}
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
                {{ projetDetail.advantages || '无描述' }}
            </div>
            <div class="nav-title">
                <h3>融资需求</h3>
            </div>
            <div class="introduction">
                {{ projetDetail.financingNeeds  }}
            </div>
            <div class="nav-title">
                <h3>更多资料</h3>
            </div>
                <!-- 文件展示区域 -->
                <div class="item" v-if="documentList.length > 0">
                 
                    <div class="fileList">
                        <div class="file-item" v-for="(item, index) in documentList" :key="index">
                            <div class="file-info">
                                <img :src="getFilePicType(item.attachment)" class="file-pic">
                                <div class="file-name">
                                    {{ item.fileName }}
                                    <!-- <input type="text" v-model="item.fileName" @blur="updateFileName(item)"
                                        placeholder="请输入文件名"> -->
                                    <span class="time">上传于{{ formatTime(item.uploadTime) }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            <div class="sourceBox">
                <div class="user">
                    <img v-if="projetDetail?.userDO?.avatar" :src="projetDetail.userDO.avatar" alt="" class="pic">
                    <!-- <img class="pic" src="@/assets/images/头像7_1@2x.png"> -->
                    <div class="info">
                        <div class="top">
                            <h3 v-if="projetDetail?.userDO?.nickname">{{projetDetail.userDO.nickname}}</h3>
                            <span class="online">在线</span>
                            <!-- <span class="enterprise">企业认证</span> -->
                            <span class="tag" v-if="projetDetail?.userDO?.identityStatus===0">未实名</span>
                            <span class="tag" v-if="projetDetail?.userDO?.identityStatus===1">已实名</span>
                        </div>
                        <div class="bottom">
                            <span class="uselink" @click="gotoComp">用户ID：{{projetDetail.userId}}</span>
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
                        {{ projetDetail.place }}·{{ projetDetail.detail1 }}
                    </p>
                </div>
                <div class="mapCtx">
                    <div class="ctx"></div>
                </div>
            </div>
        </div>
        <div class="subBtn">

            <span>发布信息即表示遵守《和光通35职位信息发布规则》，<br>如果违反规则则可能导致您的账号异常</span>
            <div style="display:flex">
                <div class="btn del">删除</div>
                <div class="btn del" @click="gotoOpen(projetDetail)">{{ projetDetail.isOpen == 1 ? '发布' : '关闭发布' }}</div>
                <div class="btn submit useBtn" @click="secondEdit">再次编辑</div>                
            </div>

        </div>
        <EditDrawer :projetDetail="projetDetail" v-model="openEditDraw"></EditDrawer>
    </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import { useRouter } from 'vue-router';
import { openSpace } from '@/apis/space';
import ProjectListView from './ProjectListView.vue';
import EditDrawer from './EditDrawer.vue'
const emit = defineEmits(['projetDetail'])
import WordPic from '@/assets/images/word  icon@2x.png'
import PPTPic from '@/assets/images/ppt  icon@2x.png'

let processedProject1 = ref({
    teamRecruitmentDO: {} 
})
const openEditDraw = ref(false)
const flag = ref(false)
const props = defineProps({
    positionItem: { default: {}, type: Object },
    //projetDetail: { default: () => ({}), type: Object },
    projetDetail:{
        default:[],
        type:Array
    }
})

//开启与关闭
const gotoOpen = async(projetDetail) => {
    projetDetail.isOpen == 1 ? projetDetail.isOpen = 0 : projetDetail.isOpen = 1
    const res = await openSpace(projetDetail)
    ElMessage({
        message: res.message,
        type: 'success',
    })
}

watch(
    () => props.projetDetail,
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
        
        }
    },
    { 
        deep: true,
        immediate: true // 初始加载时就执行一次
    }
);

const getFilePicType = (fileType) => {
    let match = fileType.match(/\.[^.]+$/);
    console.log("fileType:", match[0])
    const typeMap = {
        '.doc': WordPic,
        '.docx': WordPic,
        '.ppt': PPTPic,
        '.pptx': PPTPic
    }
    return typeMap[match[0]] || '#'
}

// 格式化时间
const formatTime = (time) => {
    return new Date(time).toLocaleString('zh-CN')
}

// 计算属性
const imgList = computed(() => {
    console.log("llll", props.projetDetail)
    if( props.projetDetail != undefined &&  props.projetDetail.attachmentDOList != undefined){
        console.log("llll")
        return  props.projetDetail.attachmentDOList.filter(item => {
            if(item.attachment != undefined){
                const fileExt = item.attachment.split('.').pop()?.toLowerCase();
                return ['png', 'jpg', 'jpeg', 'gif'].includes(fileExt);                
            }

        });
    }
});

const documentList = computed(() => {
    if( props.projetDetail != undefined &&  props.projetDetail.attachmentDOList != undefined){
        return  props.projetDetail.attachmentDOList.filter(item => {
            if(item.attachment != undefined){
                    const fileExt = item.attachment.split('.').pop()?.toLowerCase();
                    console.log("fileExt", fileExt)
                    return ['doc', 'docx', 'ppt', 'pptx'].includes(fileExt);
            }
        });
    }
});


// 薪水格式化 
const salaryFormat = (num) => {
    if (isNaN(num)) return num
    return num > 9999 ? (num / 1000) + 'k' : num
}
//再次编辑
const secondEdit = () => {
    openEditDraw.value = true
    emit('projetDetail', props.projetDetail)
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

/*.subBtn {
    width:100%;
    margin-top: 28px;
    display: flex;
    justify-content: end;
    align-items: end;
    gap: 16px;
    position:fixed;
    bottom: 0;
    z-index:9;
    /*background-color: #fff;
    
    span {
        font-size: 14px;
        color: #666666;
    }

    .btn {
        padding: 12px 40px;
        border-radius: 4px;

        &.del {
            border: 1px solid #000000;
        }

        &.submit {
            background-image: var(--background-golden);
            color: #fff;
        }
    }
}*/

.subBtn {
    width: 50%;
    margin-top: 28px;
    display: flex;
    justify-content: space-between;
    align-items: center; 
    gap: 16px;
    position: fixed;
    bottom: 0;
    
    z-index: 999;
    background-color: #fff;
    padding: 16px 32px;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05); 
    box-sizing: border-box;
  
    span {
      font-size: 14px;
      color: #666666;
      white-space: nowrap; 
    }
  
    .btn {
      padding: 12px 40px;
      border-radius: 4px;
      cursor: pointer;
  
      &.del {
        border: 1px solid #000000;
        background-color: #fff; 
        margin-right: 10px;
      }
  
      &.submit {
        background-image: var(--background-golden);
        color: #fff;
        border: none;
      }
    }
  }

.job-box {
    width: 100%;
    overflow: hidden;
    min-height: 200px;
    border-radius: 30px;
    padding-bottom: 100px;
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


    .fileList {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding-top: 10px;

        .file-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 16px;
            height: 56px;
            border-radius: 8px;
            background-color: #f2f2f2;

            .file-info {
                display: flex;
                align-items: center;
                gap: 8px;

                img.file-pic {
                    width: 40px;
                    height: 40px;
                }

                .file-name {
                    display: flex;
                    flex-direction: column;

                    input[type="text"] {
                        font-size: 16px;
                        width: 100%;
                        padding: 2px 10px;
                        border-radius: 2px;
                        outline: none;
                        background-color: #ecda88b7;
                        border: 2px dashed #666666;
                    }

                    span {
                        font-size: 14px;
                        color: #4c4c4c;
                    }
                }

            }

            img.more {
                width: 20px;
                height: 20px;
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