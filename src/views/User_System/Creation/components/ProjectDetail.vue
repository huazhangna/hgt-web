<template>
    <div class="job-box" v-if="Object.keys(projetDetail).length != 0">
        
        <div class="title">
            <div class="top">
                <div class="left">
                    <h3>{{projetDetail.title}}</h3>
                    <h3 class="salary">{{projetDetail.budgetDO.budgetRange}}</h3>
                    
                </div>
                <div class="right">
                    <div class="more goldenBorder">
                        <img src="@/assets/images/更多 icon@2x.png">
                    </div>
                    <!-- <div v-if="flag==false" @click="add(projetDetail)" class="collect goldenBorder">
                        <img src="@/assets/images/未收藏 icon@2x.png">
                        <span>
                            收藏
                        </span>
                    </div>
                    <div v-if="flag==true" @click="cancle(projetDetail)" class="collect goldenBorder">
                        <img src="@/assets/images/已收藏 icon@2x.png">
                        <span>
                            取消收藏
                        </span>
                    </div> -->
                    <div class="communication">立即沟通</div>
                </div>
            </div>
            <div class="bottom">
                <div class="by">
                    <!-- <img src="@/assets/images/头像2@2x.png" alt="" class="pic"> -->
                    <img :src="projetDetail.userDO.avatar" alt="" class="pic">
                    <span>{{projetDetail.userDO.nickname}}</span>
                    <div class="status-tags">
                        <span class="tag online">在线</span>
                        <!-- <span class="tag">已实名</span> -->
                        <span class="tag" v-if="projetDetail.userDO.identityStatus==0">未实名</span>
                        <span class="tag" v-if="projetDetail.userDO.identityStatus==1">已实名</span>
                    </div>
                </div>

                <div class="reply">
                    <img src="" alt="">
                    <span>回复率99%</span>
                </div>
                <div class="address">
                    {{ projetDetail.place }}
                </div>
            </div>
        </div>
        <div class="detail">
            <div class="summary-box">
                <div class="item">
                    <img src="@/assets/images/合作方式 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>合作方式</span>
                        <span class="b">{{projetDetail.budgetDO.cooperate}}</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/预计收入 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>预计收入</span>
                        <span class="b">{{projetDetail.budgetDO.budgetRange}}</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/预计工期 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>预计工期</span>
                        <span class="b">{{projetDetail.budgetDO.workHours}}</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/金额 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>预计结算方式</span>
                        <span class="b">{{projetDetail.budgetDO.settlement}}</span>
                    </div>
                </div>
            </div>
            <div class="nav-title">
                <h3>项目内容</h3>
                <!-- <div class="get-code">
                    <img class="code" src="@/assets/images/扫码分享 icon_1@2x.png">
                    <span>扫码分享项目</span>
                </div> -->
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
                {{ projetDetail.description }}
                <!-- {{ requirement || '无描述' }} -->
            </div>
        </div>
        <div class="mapBox">
            <div class="nav-title">
                <h3>工作地址</h3>
            </div>
            <div class="address">
                <img class="icon" src="@/assets/images/定位icon@2x.png">
                <p>{{projetDetail.place}}</p>
            </div>
            <div class="mapCtx">
                <div class="ctx"></div>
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
import { ref, watch } from 'vue';
import EditDrawer from './EditDrawer.vue'
import { open } from '@/apis/cooperation'
const openEditDraw = ref(false)
const emit = defineEmits(['projetDetail'])
const props = defineProps({
    projetDetail:{
        default:[],
        type:Array
    }
})

//再次编辑
const secondEdit = () => {
    openEditDraw.value = true
     console.log("再次", openEditDraw, props.projetDetail )
    emit('projetDetail', props.projetDetail)
   
}
//开启与关闭
const gotoOpen = async(projetDetail) => {
    projetDetail.isOpen == 1 ? projetDetail.isOpen = 0 : projetDetail.isOpen = 1
    const res = await open(projetDetail)
    ElMessage({
        message: res.message,
        type: 'success',
    })
}
let processedProject1 = ref({})
watch(
    () => props.projetDetail,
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
            
        }
    },
    { 
        deep: true,
        immediate: true // 初始加载时就执行一次
    }
);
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