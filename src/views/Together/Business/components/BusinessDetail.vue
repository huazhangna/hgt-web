<template>
    <div class="job-box">
        <div class="title">
            <div class="top">
                <div class="left">
                    <h3>六爷拌面餐饮合伙人</h3>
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
                    <div class="fast-sub"><span>一键投递</span></div>
                    <div class="communication">立即沟通</div>
                </div>
            </div>
            <div class="bottom">
                <div class="by">
                    <img src="@/assets/images/头像2@2x.png" alt="" class="pic">
                    <span>赵总·六爷餐饮发展有限公司</span>
                    <div class="status-tags">
                        <span class="tag online">在线</span>
                        <span class="tag enterprise">企业认证</span>
                    </div>
                </div>
                <div class="address">
                    西安
                </div>
                <div class="reply">
                    <span>2025年8月5日</span>
                </div>
            </div>
        </div>
        <div class="detail">
            <div class="projectCtx">
                <ProjectListView :projectList="projectList"></ProjectListView>
            </div>
            <div class="summary-box">
                <div class="item">
                    <img src="@/assets/images/合作方式 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>品牌名称</span>
                        <span class="b">六爷拌面</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/预计收入 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>品牌发源地</span>
                        <span class="b">西安</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/预计工期 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>品牌类型</span>
                        <span class="b">面馆</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/金额 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>成立日期</span>
                        <span class="b">2020年10月</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/金额 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>项目投资金额</span>
                        <span class="b">5-10万</span>
                    </div>
                </div>
                <div class="item">
                    <img src="@/assets/images/合作方式 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>投资回报</span>
                        <span class="b">10-20万</span>
                    </div>
                </div>
                <div class="item" style="grid-column:3 / 5;">
                    <img src="@/assets/images/预计收入 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>适合人群</span>
                        <span class="b">自由创业、在岗投资、大学生创业</span>
                    </div>
                </div>
                <div class="item" style="grid-column:1 / 5;">
                    <img src="@/assets/images/金额 icon@2x.png" class="icon">
                    <div class="sub">
                        <span>项目优势</span>
                        <span class="b">拌面种类丰富 · 口感独特 · 面条爽滑劲道 · 配菜营养丰富 · 酱汁特色；获得总部扶持、定制低风险投资方案</span>
                    </div>
                </div>
            </div>
            <div class="nav-title">
                <h3>项目介绍</h3>
            </div>
            <div class="introduction">
                {{ requirement || '无描述' }}
            </div>
            <div class="nav-title">
                <h3>合作流程</h3>
            </div>
            <div class="process-box">
                <div class="item">
                    <div class="title-text">①发消息</div>
                    <div class="sub">“发消息”了解合伙详情</div>
                </div>
                <img src="@/assets/images/下一步 icon@2x.png" class="next">
                <div class="item">
                    <div class="title-text">②考察交流</div>
                    <div class="sub">总部实地考察、交流 </div>
                </div>
                <img src="@/assets/images/下一步 icon@2x.png" class="next">
                <div class="item">
                    <div class="title-text">③合伙人申请</div>
                    <div class="sub">确定加盟后，填写申请表</div>
                </div>
                <img src="@/assets/images/下一步 icon@2x.png" class="next">
                <div class="item">
                    <div class="title-text">④选址开业</div>
                    <div class="sub">选址、培训、择日开业</div>
                </div>
            </div>
            <div class="sourceBox">
                <div class="user">
                    <img class="pic" src="@/assets/images/头像7_1@2x.png">
                    <div class="info">
                        <div class="top">
                            <h3>赵总</h3>
                            <span class="online">在线</span>
                            <span class="enterprise">企业认证</span>
                        </div>
                        <div class="bottom">
                            <span class="uselink" @click="gotoComp">六爷餐饮发展有限公司</span>
                        </div>
                    </div>
                </div>
                <div class="get-code">
                    <img class="code" src="@/assets/images/微信扫码 icon_1@2x.png">
                    <span>扫码与合伙人随时沟通</span>
                </div>
            </div>

        </div>

        <div class="moreDetail">
            <a href="JavaScript:;" @click="gotoDetail" class="moreBtn uselink">查看更多</a>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import ProjectListView from './ProjectListView.vue';
import demo1 from '@/assets/images/创业图1@2x.png'
import demo2 from '@/assets/images/创业图2@2x.png'
import demo3 from '@/assets/images/创业图3@2x.png'

const props = defineProps({
    positionItem: { default: {}, type: Object }
})

const projectList = ref([
    { title: '特色面馆', image: demo1 },
    { title: '中式私房面', image: demo2 },
    { title: '连锁运营品牌', image: demo3 },
    { title: '特色面馆', image: demo1 }
])
const requirement = ref("朋友们！~ 八爷拌面隶属于西安雁塔六爷餐饮发展有限公司，爷是一个吃主，爱吃面尤其是拌面，他走过秀美江南，冰天雪地，云贵巴蜀，西北，新疆寻找着那一道道来自不同地域的美味拌面。项目现找合伙人，有意者发消息给我们吧~\n\n面食在我们已有千百年的历史，随着社会的变迁，面食已成为全国大众都能大快朵颐的美食。面食与米饭同样成为了人们日常生活中非常普遍的美食。但大多数面馆都大同小异，没有自己的风格。八爷拌面总部拥有业内中央生产厨房，不断对产品进行分解、研究、试验，同时负责所有加盟店核心物料的生产和配送，时时深入市场调研，把握市场发展趋势，为消费者提供更多美味餐品。以精美的菜色、优雅的环境和用心的服务，带给您难忘的饕餮之旅。\n\n我的的优势:\n1、品牌优势——中国名牌，独特的企业文化，不断升值品牌价值。\n2、产品优势——提供获得的各项认证和取得的企业荣誉的产品，供加盟商营运宣传。\n3、技术优势——享受总部研发的特色产品以及新品的销售权。\n4、培训优势——全方位的培训指导，为加盟商量身订做市场推广营销方案。\n5、服务优势——完善的客服队伍能够快速及时的解决加盟商咨询、售后等等相关问题。")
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

        .summary-box {
            padding: 0 32px;
            padding-bottom: 32px;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;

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

        .process-box {
            display: grid;
            align-items: center;
            gap: 9px;
            padding: 32px;
            grid-template-columns: 1fr 24px 1fr 24px 1fr 24px 1fr;

            .item {
                display: flex;
                flex-direction: column;
                justify-content: center;
                padding-left: 16px;
                height: 95px;
                gap: 5px;
                border-radius: 10px;
                background-image: var(--background-lightGolden3);

                .title-text {
                    font-size: 18px;
                    font-weight: 800;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }

                .sub {
                    font-size: 14px;
                    color: #666666;
                }
            }

            img.next {
                width: 24px;
                height: 24px;
            }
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