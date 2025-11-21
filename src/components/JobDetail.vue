<template>
    <div class="job-box">
        <div class="title">
            <div class="top">
                <div class="left">
                    <h3>{{ positionItem.title || '暂无' }}</h3>
                    <h3 class="salary">{{ salaryFormat(positionItem.salaryUp) || '暂无'  }}-{{
                        salaryFormat(positionItem.salaryDown) || '暂无' }}</h3>
                </div>
                <div class="right">
                    <!-- <div class="more goldenBorder">
                        <img src="@/assets/images/更多 icon@2x.png">
                    </div> -->
                   <!--  <div class="collect goldenBorder">
                        <img src="@/assets/images/未收藏 icon@2x.png">
                        <span>
                            收藏
                        </span>
                    </div>-->
                    <div @click="chat" class="communication">立即沟通</div>
                </div> 
            </div>
            <div class="bottom">
                <!-- <div class="address">
                    {{ positionItem.city }}·{{ positionItem.location }}
                </div> -->
                <div class="jobTime">
                    <span v-if="positionItem.workExperience =='LT_1_YEAR'" class="tag">1年以下</span>
                    <span v-if="positionItem.workExperience =='ONE_TO_THREE'" class="tag">1~3年</span>
                    <span v-if="positionItem.workExperience =='THREE_TO_FIVE'" class="tag">3~5年</span>
                    <span v-if="positionItem.workExperience =='FIVE_TO_EIGHT'" class="tag">5~8年</span>
                    <span v-if="positionItem.workExperience =='EIGHT_TO_TEN'" class="tag">8~10年</span>
                    <span v-if="positionItem.workExperience =='GT_TEN'" class="tag">10年以上</span>
                </div>
                <div class="academic">
                    {{ positionItem.eduBack || '暂无' }}
                </div>
                <div class="createTime">
                    {{ getDateDistanceInfoSimple(positionItem.releaseDate) || '暂无' }}
                </div>
            </div>
        </div>
        <div class="detail">
            <div class="nav-title">
                <h3>职位描述</h3>
                <div class="get-code">
                    <img class="code" src="@/assets/images/扫码分享 icon_1@2x.png">
                    <span>扫码分享职位</span>
                </div>
            </div>
            <div class="tagbox">
                <span v-if="positionItem.workExperience"  class="tag">
                    <span v-if="positionItem.workExperience =='LT_1_YEAR'" class="tag">1年以下</span>
                    <span v-if="positionItem.workExperience =='ONE_TO_THREE'" class="tag">1~3年</span>
                    <span v-if="positionItem.workExperience =='THREE_TO_FIVE'" class="tag">3~5年</span>
                    <span v-if="positionItem.workExperience =='FIVE_TO_EIGHT'" class="tag">5~8年</span>
                    <span v-if="positionItem.workExperience =='EIGHT_TO_TEN'" class="tag">8~10年</span>
                    <span v-if="positionItem.workExperience =='GT_TEN'" class="tag">10年以上</span>
                </span>
                <span v-if="positionItem.eduBack" class="tag">
                    {{ positionItem.eduBack || '暂无' }}
                </span>
                <span v-if="positionItem.type" class="tag">
                    {{ positionItem.type == 'FULL_TIME' ? '全职' : '兼职' }}
                </span>
            </div>
            
            <div class="introduction" style="border-bottom: none;">
                {{ positionItem.description || '无描述' }}
            </div>

            <div class="nav-title">
                任职要求
            </div>

            
            <div class="introduction">
                {{ positionItem.requirement || '无要求' }}
            </div>
            
            <div class="sourceBox">
                <div class="user">
                    <img class="pic" src="@/assets/images/头像7_1@2x.png">
                    <div class="info">
                        <div class="top">
                            <h3>{{ positionItem.hrName }}</h3>
                            <span class="time">三分钟前在线</span>
                            <span>已实名</span>
                            <span>企业认证</span>
                        </div>
                        <div class="bottom">
                            <span class="uselink" @click="gotoComp">{{ positionItem.companyName }}</span> · CEO
                        </div>
                    </div>
                </div>
                <div class="get-code">
                    <img class="code" src="@/assets/images/微信扫码 icon_1@2x.png">
                    <span>扫码与老板随时沟通</span>
                </div>
            </div>
        </div>
        <div class="mapBox">
            <div class="nav-title">
                <h3>工作地址</h3>
            </div>
            <div class="address" style="margin-top: 16px;">
                <img class="icon" src="@/assets/images/定位icon@2x.png">
                <p>{{positionItem.cityArr[1]}}·{{positionItem.cityArr[2]}}·{{positionItem.cityArr[3]}}</p>
            </div>
            <!-- <div class="mapCtx">
                <div class="ctx"></div>
            </div> -->
        </div>
        <div class="moreDetail">
            <a href="JavaScript:;" @click="gotoDetail" class="moreBtn uselink">查看岗位详情</a>
        </div>

    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const props = defineProps({
    positionItem: { default: {}, type: Object }
})
const emit = defineEmits(['chat']);
const chat = () => {
    emit("chat", props.positionItem)
}
// 新窗口打开详情页
const router = useRouter()
const gotoDetail = () => {
    const route = router.resolve({ path: `/position/detail/${props.positionItem.id}` });
    window.open(route.href, '_blank');
}
// 新窗口打开公司信息
const gotoComp = () => {
    const route = router.resolve({ path: `/comany/${props.positionItem.companyId}` });
    window.open(route.href, '_blank')
}

// 薪水格式化
const salaryFormat = (num) => {
    if (isNaN(num)) return num
    return num > 9999 ? (num / 1000) + 'k' : num
}


// 获取日期距离
function isToday(targetDate, now) {
    return (
        targetDate.getDate() === now.getDate() &&
        targetDate.getMonth() === now.getMonth() &&
        targetDate.getFullYear() === now.getFullYear()
    )
}
function getDateDistanceInfoSimple(dateString) {
    if (!dateString) return '未知'
    const targetDate = new Date(dateString.replace(/-/g, '/'))
    const now = new Date()
    const timeDiff = now - targetDate

    if (timeDiff < 0) return '未来时间'
    if (isNaN(targetDate.getTime())) return '无效日期'

    const seconds = Math.floor(timeDiff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)
    const months = Math.floor(days / 30)
    const years = Math.floor(months / 12)

    if (seconds < 60) return '刚刚'
    if (minutes < 60) return `${minutes}分钟前`
    if (hours < 24) return `${hours}小时前`
    if (isToday(targetDate, now)) return '今日内'
    if (days === 1) return '1天前'
    if (days < 30) return `${days}天前`
    if (months === 1) return '1月前'
    if (months < 12) return `${months}月前`
    if (years === 1) return '1年前'
    return `${years}年前`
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
            gap: 22px;
            font-size: 16px;

            .address::before,
            .jobTime::before,
            .academic::before,
            .createTime::before {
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

            .jobTime::before {
                background-image: url('@/assets/images/工作年限 icon@2x.png');
            }

            .academic::before {
                background-image: url('@/assets/images/学历 icon@2x.png');
            }

            .createTime::before {
                background-image: url('@/assets/images/Frame@2x.png');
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
            border-bottom: 1px solid #e0e0e0;
        }
    }

    .sourceBox {
        padding: 0 32px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 104px;
        border-bottom: 1px solid #e0e0e0;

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
                        display: inline-block;
                        font-size: 14px;
                        padding: 2px 10px;
                        background-color: #f2f2f2;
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