<template>
    <div class="box-card" ref="containerRef">
        <div class="title" data-label="公司介绍">
            <h3>公司介绍</h3>
            <div class="edit-box" @click="startEdit = true">
                <img src="@/assets/images/编辑 icon1@2x.png">
                <span>编辑</span>
            </div>
        </div>
        <div v-show="startEdit" class="editBox">
            <h3>编辑公司介绍</h3>
            <div class="column-box">
                <div class="column-item">
                    <!-- <div class="title">求职类型</div> -->
                    <div class="item">
                        <TextareaBox></TextareaBox>
                    </div>
                </div>
            </div>
            <div class="sub-box">
                <div class="btn" @click="cancel">取消</div>
                <div class="btn sub" @click="submit">保存</div>
            </div>
        </div>
        <div class="description" v-show="!startEdit">
            <span :class="{ info: true, expanded: showTextMore }">
                公司成立于2012年总公司在西安，北京公司成立于2019年，目前西安已有三家分公司<br />
                办公地址：西安市雁塔区科技二路科旺大厦3A1201<br />
                主要经营，服务，咨询，开发等业务，目前服务已达上万人，受到用户认可及好评<br />
                公司成立于2012年总公司在西安，北京公司成立于2019年，目前西安已有三家分公司<br />
                办公地址：西安市雁塔区科技二路科旺大厦3A1201<br />
                主要经营，服务，咨询，开发等业务，目前服务已达上万人，受到用户认可及好评<br />
            </span>
            <div class="openMore" @click="showTextMore = !showTextMore">
                <span>{{ showTextMore ? '关闭查看' : '查看全部' }}</span>
                <img :class="{ moreIcon: true, close: showTextMore }" src="@/assets/images/下拉更多 icon@2x.png">
            </div>
        </div>
        <div class="imgCtx-Box">
            <ExpandBox :imgList="imgList" :page-num="imgList.length >= 6 ? 2 : 1"></ExpandBox>
        </div>
        <!-- <div class="title" data-label="">
            <h3>企业文化</h3>
        </div>
        <div class="culture">
            顾客满意、诚信合作、多元兼容、坦诚清晰、求真务实、共同发展
        </div> -->
        <div class="title" data-label="人才发展">
            <h3>人才发展</h3>
            <div class="edit-box">
                <img src="@/assets/images/编辑 icon1@2x.png">
                <span>编辑</span>
            </div>
        </div>
        <div class="tags-box">
            <span class="tag">完善的晋升机制</span>
            <span class="tag">定期绩效调薪</span>
            <span class="tag">晋级涨薪</span>
            <span class="tag">项目奖金</span>
            <span class="tag">团队奖金</span>
            <span class="tag">个人奖金</span>
            <span class="tag">绩效提成</span>
            <span class="tag">岗前带薪培训</span>
            <span class="tag">老员工带新</span>
            <span class="tag">大牛带队</span>
            <span class="tag">人脉积累</span>
            <span class="tag">校招培养</span>
            <span class="tag">技能培训</span>
            <span class="tag">定期普调</span>
            <span class="tag">考核晋升</span>
            <span class="tag">内部培训</span>
        </div>
        <!-- <div class="title" data-label="产品介绍">
            <h3>产品介绍</h3>
            <div class="edit-box">
                <img src="@/assets/images/编辑 icon1@2x.png">
                <span>编辑</span>
            </div>
        </div>
        <div class="product-box">
            <div class="item">
                <img class="pic" src="@/assets/images/image 203@2x.png">
                <div class="info">
                    <h3>小艺医疗管理系统</h3>
                    <span>国内最佳医院设备科管理软件、医疗设备管理软件、医用物资耗材管理软件引领者,旨在打造行业规范化标准。</span>
                </div>
            </div>
            <div class="item">
                <img class="pic" src="@/assets/images/产品 jpg2@2x.png">
                <div class="info">
                    <h3>怡相会生活服务平台</h3>
                    <span>整合线上线下交易流程，为消费者与中小企业提供涵盖装修、家居设计等专业领域的服务对接渠道。</span>
                </div>
            </div>
        </div> -->
        <!-- <div class="title" data-label="公司官网">
            <h3>公司官网</h3>
            <div class="edit-box">
                <img src="@/assets/images/编辑 icon1@2x.png">
                <span>编辑</span>
            </div>
        </div> -->
        <!-- <div class="webUrl">
            <div class="info">
                <img src="@/assets/images/公司logo icon@2x.png" class="logo">
                <span>西安亿鑫汇硕科技官网（https://www.yxhs.cn）</span>
            </div>
            <div class="goto">
                <span class="goldenText">点击进入</span>
                <img src="@/assets/images/点击进入 icon@2x.png">
            </div>
        </div> -->
        <div class="title" data-label="工商信息">
            <h3>工商信息</h3>
            <div class="edit-box">
                <img src="@/assets/images/编辑 icon1@2x.png">
                <span>编辑</span>
            </div>
        </div>
        <div class="corporateInfo-box">
            <el-row :gutter="2">
                <el-col :span="4">
                    <div class="tip">企业名称</div>
                </el-col>
                <el-col :span="20">
                    <div class="tip bold">西安亿鑫汇硕科技有限公司</div>
                </el-col>
            </el-row>
            <el-row :gutter="2">
                <el-col :span="4">
                    <div class="tip">法定代表人</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip bold">王德勇</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip">成立时间</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip bold">2024-09-09</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip">登记状态</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip bold">开</div>
                </el-col>
            </el-row>
            <el-row :gutter="2">
                <el-col :span="4">
                    <div class="tip">注册资本</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip bold">80万人民币</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip">实缴资本</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip bold">80万人民币</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip">法定代表人</div>
                </el-col>
                <el-col :span="4">
                    <div class="tip bold">王德勇</div>
                </el-col>
            </el-row>
            <el-row :gutter="2">
                <el-col :span="6">
                    <div class="tip">统一社会信用代码</div>
                </el-col>
                <el-col :span="7">
                    <div class="tip bold">91610131783597834N</div>
                </el-col>
                <el-col :span="5">
                    <div class="tip">工商注册号</div>
                </el-col>
                <el-col :span="6">
                    <div class="tip bold">610131100002269</div>
                </el-col>
            </el-row>
            <div v-show="showComInfoMore">
                <el-row :gutter="2">
                    <el-col :span="3">
                        <div class="tip center">企业类型</div>
                    </el-col>
                    <el-col :span="7">
                        <div class="tip bold center">有限责任公司（法人独资）</div>
                    </el-col>
                    <el-col :span="3">
                        <div class="tip center">注册地址</div>
                    </el-col>
                    <el-col :span="11">
                        <div class="tip bold center">陕西西安市雁塔区科技二路科旺大厦3A1201</div>
                    </el-col>
                </el-row>
                <el-row :gutter="2">
                    <el-col :span="4">
                        <div class="tip center">所属地区</div>
                    </el-col>
                    <el-col :span="4">
                        <div class="tip bold center">西安市</div>
                    </el-col>
                    <el-col :span="4">
                        <div class="tip center">核准日期</div>
                    </el-col>
                    <el-col :span="4">
                        <div class="tip bold center">2012-3-26</div>
                    </el-col>
                    <el-col :span="4">
                        <div class="tip center">营业期限</div>
                    </el-col>
                    <el-col :span="4">
                        <div class="tip bold center">2012-3-26至</div>
                    </el-col>
                </el-row>
                <el-row :gutter="2">
                    <el-col :span="4">
                        <div class="tip center">曾用名</div>
                    </el-col>
                    <el-col :span="8">
                        <div class="tip bold center">北京字节跳动科技有限公司</div>
                    </el-col>
                    <el-col :span="4">
                        <div class="tip center">登记机关</div>
                    </el-col>
                    <el-col :span="8">
                        <div class="tip bold center">北京市海淀区市场监督管理局</div>
                    </el-col>
                </el-row>
                <el-row :gutter="2">
                    <el-col :span="4">
                        <div class="tip center extend">经营范围</div>
                    </el-col>
                    <el-col :span="20">
                        <div class="tip bold center extend">
                            许可项目：第二类增值电信业务；第一类增值电信业务；广播电视节目制作经营；网络文化经营；出版物零售；演出经纪。（依法须经批准的项目，经相关部门批准后方可开展经营活动，具体经营项目以相关部门批准文件或许可证件为准）一般项目：社会经济咨询服务；技术服务、技术开发、技术咨询、技术交流、技术转让、技术推广；计算机系统服务；数据处理服务；软件开发；软件销售；广告设计、代理；广告制作；广告发布；人力资源服务（不含职业中介活动、劳务派遣服务）。（除依法须经批准的项目外，凭营业执照依法自主开展经营活动）（不得从事国家和本市产业政策禁止和限制类项目的经营活动。）
                        </div>
                    </el-col>
                </el-row>
            </div>
            <el-row :gutter="2">
                <el-col :span="24">
                    <div class="tip openMore" @click="showComInfoMore = !showComInfoMore">
                        <span>{{ showComInfoMore ? '关闭查看' : '查看全部' }}</span>
                        <img :class="{ moreIcon: true, close: showComInfoMore }" src="@/assets/images/下拉更多 icon@2x.png">
                    </div>
                </el-col>
            </el-row>
        </div>
        <div class="title" data-label="公司地址">
            <h3>公司地址</h3>
            <div class="edit-box">
                <img src="@/assets/images/编辑 icon1@2x.png">
                <span>编辑</span>
            </div>
        </div>
        <div class="mapBox">
            <div class="address">
                <img class="addressIcon" src="@/assets/images/定位 icon@2x.png">
                <span>西安·雁塔区·科技二路科旺大厦3A1201</span>
            </div>
            <div class="mapCtx"></div>
        </div>
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue';
import ExpandBox from '@/components/ExpandBox.vue';
import { ref, inject, watch, onMounted, nextTick } from 'vue';
const startEdit = ref(false)
import companyPic_1 from '@/assets/images/公司图1@2x.png'
import companyPic_2 from '@/assets/images/公司图2@2x.png'
import companyPic_3 from '@/assets/images/公司图3@2x.png'

const showTextMore = ref(false)
const imgList = ref([companyPic_1, companyPic_2, companyPic_3, companyPic_1, companyPic_1, companyPic_2, companyPic_3, companyPic_1])
const showComInfoMore = ref(false)

// 父级元素提供当前被卷去的位置
const { currentY, setTitleList, setCurrentTitle } = inject('home-scroll')

const containerRef = ref(null)

onMounted(() => {
    getScrollInfo()
})

const getScrollInfo = () => {
    if (!containerRef.value) return
    titleList.value = Array.from(containerRef.value.querySelectorAll('.title[data-label] h3')).map((item) => {
        return {
            label: item.innerText,
            top: item.offsetTop - 80
        }
    })
    setTitleList(titleList.value)
}

const titleList = ref([])
const currentTitle = ref('')

const cancel = () => {
    startEdit.value = false
}

const submit = () => {
    
}

watch(currentY, (e) => {
    if (!containerRef.value) return
    currentTitle.value = [...titleList.value].reverse().find((i) => i.top < e)?.label
    nextTick(() => {
        getScrollInfo()
        setCurrentTitle(currentTitle.value)
    })
}, { immediate: true })
</script>

<style lang="scss" scoped>
.box-card {
    .title {
        display: flex;
        justify-content: space-between;
        align-items: start;

        h3 {
            font-size: 24px;
        }

        .edit-box {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 2px;
            width: 78px;
            height: 28px;
            border-radius: 28px;
            background-image: var(--background-lightGolden3);

            img {
                width: 12px;
            }

            span {
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                font-size: 14px;
                background-image: var(--background-golden);
            }
        }
    }

    .description {
        margin: 16px 0;
        padding: var(--box--padding);
        display: flex;
        justify-content: space-between;
        align-items: end;

        .info {
            flex: 1;
            font-size: 18px;
            overflow: hidden;
            display: -webkit-box;
            display: -moz-box;
            display: box;
            -webkit-line-clamp: 3;
            -moz-line-clamp: 3;
            line-clamp: 3;
            line-height: 36px;
            -webkit-box-orient: vertical;
            -moz-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;

            &.expanded {
                -webkit-line-clamp: none;
                -moz-line-clamp: none;
                line-clamp: none;
                -webkit-line-clamp: unset;
            }
        }

        .openMore {
            user-select: none;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 130px;
            height: 37px;
            background: #f7f7f7;
            border-radius: 4px;

            span {
                font-size: 18px;
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
            }

            img.moreIcon {
                width: 24px;
                height: 24px;

                &.close {
                    transform: rotate(180deg);
                }
            }
        }
    }

    .imgCtx-Box {
        padding: 40px 0;
    }

    .culture {
        font-weight: 800;
        margin: 16px 0 40px 0;
    }

    .tags-box {
        margin-top: 16px;
        margin-bottom: 40px;
        display: flex;
        flex-wrap: wrap;
        gap: 16px;

        span.tag {
            display: inline-block;
            padding: 4px 8px;
            background: #f0f0f0;
            color: #666666;
            font-size: 16px;
            border-radius: 4px;
        }
    }

    .product-box {
        margin: 16px 0 40px 0;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 23px;

        .item {
            display: flex;
            gap: 8px;
            justify-content: space-between;
            height: 171px;
            background: #f7f7f7;
            border-radius: 20px;
            padding: 32px;

            img.pic {
                width: 72px;
                height: 70px;
                border-radius: 16px;
            }

            .info {
                h3 {
                    font-size: 18px;
                    margin-bottom: 8px;
                }

                span {
                    color: #666666;
                    font-size: 16px;
                }
            }
        }
    }

    .webUrl {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 32px;
        margin: 16px 0 40px 0;
        height: 84px;
        background: #f7f7f7;
        border-radius: 20px;

        .info {
            display: flex;
            align-items: center;
            gap: 8px;

            span {
                font-size: 18px;
                color: #666666;
            }

            img.logo {
                width: 36px;
                height: 36px;
            }
        }

        .goto {
            display: flex;
            align-items: center;

            span {
                font-size: 18px;
            }

            img {
                width: 20px;
                height: 21px;
            }
        }
    }

    .corporateInfo-box {
        margin-top: 24px;
        margin-bottom: 40px;
        border-radius: 20px;
        overflow: hidden;

        .el-row {
            margin-bottom: 2px;
        }

        .tip {
            display: flex;
            align-items: center;
            padding-left: 30px;
            height: 57px;
            font-size: 18px;
            background-color: #f7f8fb;

            &.bold {
                font-weight: 800;
            }

            &.center {
                padding-left: 0px;
                align-items: center;
                justify-content: center;
            }

            &.extend {
                flex-direction: column;
                justify-content: start;
                width: 100%;
                padding: 16px;
                height: 100%;
                overflow: hidden;
            }

            &.openMore {
                padding-left: 0;
                justify-content: center;

                span {
                    background: var(--background-golden);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }

                img.moreIcon {
                    width: 24px;
                    height: 24px;

                    &.close {
                        transform: rotate(180deg);
                    }
                }
            }
        }
    }

    .mapBox {
        display: flex;
        flex-direction: column;
        margin-top: 24px;
        height: 236px;
        border: 1px solid #e0e0e0;
        border-radius: 20px;
        overflow: hidden;

        .address {
            flex: 1;
            display: flex;
            flex-direction: row;
            align-items: center;
            padding: 0 16px;

            span {
                font-size: 20px;
            }

            img.addressIcon {
                width: 18px;
                height: 18px;
                margin-right: 5px;
            }
        }

        .mapCtx {
            height: 176px;
            background-color: #e0e0e0;
        }
    }
}
.editBox {
    border-radius: 20px;
    padding: 16px;
    background-color: #f8f8f8;

    .column-box {
        display: grid;
        grid-template-columns: 1fr;
        gap: 23px;
        padding: 24px 0;

        .column-item {
            display: flex;
            flex-direction: column;
            gap: 11px;

            .title {
                font-size: 14px;
            }

            .item {
                display: flex;


                .btn {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    height: 52px;
                    background: #f2f2f2;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;

                    &.select {
                        background-image: var(--background-lightGolden2);

                        span {
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                            -webkit-background-clip: text;
                        }
                    }
                }
            }
        }
    }

    .sub-box {
        display: flex;
        justify-content: end;
        gap: 24px;

        .btn {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 132px;
            height: 41px;
            border: 1px solid #000000;
            border-radius: 8px;

            &.sub {
                background-image: var(--background-golden);
                border: none;
                color: #fff;
            }
        }
    }
}
</style>