<template>
    <div class="job-box">
        <div class="title">
            <div class="top">
                <div class="left">
                    <h3>西安朗格科技有限公司</h3>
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
                <div class="address">
                    西安
                </div>
                <div class="reply">
                    <span>回复率99%</span>
                </div>
                <div class="active">
                    <span>今日活跃</span>
                </div>
            </div>
        </div>
        <div class="detail">
            <div class="nav-title">
                <h3>公司详情</h3>
                <div class="get-code">
                    <img class="code" src="@/assets/images/扫码分享 icon_1@2x.png">
                    <span>扫码分享公司</span>
                </div>
            </div>
            <div class="tagbox">
                <span class="tag">APP开发</span>
                <span class="tag">企业建站</span>
                <span class="tag">数字孪生系统</span>
                <span class="tag">智能软硬件</span>
                <span class="tag">人工智能</span>
                <span class="tag">软件测试</span>
                <span class="tag">软件定制</span>
            </div>
            <div class="introduction">
                {{ requirement || '无描述' }}
            </div>
            <div class="project-box">
                <EnterpriseProject></EnterpriseProject>
                <EnterpriseProject></EnterpriseProject>
                <EnterpriseProject></EnterpriseProject>
            </div>
            <div class="nav-title">
                <h3>公司服务</h3>
                <div class="more">
                    <span>扫码分享公司</span>
                    <img src="@/assets/images/更多 icon_1@2x.png">
                </div>
            </div>
            <div class="service-box">
                <EnterpriseService></EnterpriseService>
                <EnterpriseService></EnterpriseService>
                <EnterpriseService></EnterpriseService>
                <EnterpriseService></EnterpriseService>
                <EnterpriseService></EnterpriseService>
                <EnterpriseService></EnterpriseService>
                <EnterpriseService></EnterpriseService>
                <EnterpriseService></EnterpriseService>
            </div>
            <div class="sourceBox">
                <div class="user">
                    <img class="pic" src="@/assets/images/头像7_1@2x.png">
                    <div class="info">
                        <div class="top">
                            <h3>王先生</h3>
                            <span class="time">今日活跃</span>
                            <span class="enterprise">企业认证</span>
                        </div>
                        <div class="bottom">
                            <span class="uselink" @click="gotoComp">亿鑫汇硕科技</span> · CEO
                        </div>
                    </div>
                </div>
                <div class="get-code">
                    <img class="code" src="@/assets/images/微信扫码 icon_1@2x.png">
                    <span>扫码与企业随时沟通</span>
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
import EnterpriseProject from './EnterpriseProject.vue';
import EnterpriseService from './EnterpriseService.vue';
const props = defineProps({
    positionItem: { default: {}, type: Object }
})
const requirement = ref("西安朗格科技有限公司是一家在技术领域深耕的开发公司。\n公司将主要精力集中于为创业公司以及新兴企业打造各类技术解决方案。\n我们能够提供全方位的技术服务，涵盖了网站开发、移动应用开发、Web开发等多个关键领域，并且在UI/UX设计方面也具有显著优势，为客户带来优质的用户体验。")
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