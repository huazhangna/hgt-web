<template>
    <div class="job-box" v-if="Object.keys(projects1).length != 0">
        
        <div class="title">
            <div class="top">
                <div class="left">
                    <h3>{{projects1.title}}</h3>
                    <h3 class="salary">{{projects1.budgetDO.budgetRange}}</h3>
                    
                </div>
                <div class="right">
                    <div class="more goldenBorder">
                        <img src="@/assets/images/更多 icon@2x.png">
                    </div>
                    <div class="collect goldenBorder">
                        <img src="@/assets/images/未收藏 icon@2x.png">
                        <span>
                            收藏
                        </span>
                    </div>
                    <div class="communication">立即沟通</div>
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
        <div class="detail">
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
                <div class="item">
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
                <span class="tag">{{projects1.capacityTags}}</span>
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
        <div class="moreDetail">
            <a href="JavaScript:;" @click="gotoDetail" class="moreBtn uselink">查看更多</a>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
const props = defineProps({
    positionItem: { default: {}, type: Object },
    projects1: { default: () => ({}), type: Object }
})
watch(
    () => props.projects1,
    (newProject) => {
        console.log("newProject", newProject)
        //if (newProject.id) {
            
            console.log("详情组件数据更新:", newProject);
            // 可以在这里处理数据更新后的逻辑（如请求详情接口）
     //   }
    },
    { deep: true } // 深度监听对象变化
);
console.log("印", props.projects1)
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