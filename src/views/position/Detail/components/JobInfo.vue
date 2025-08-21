<template>
    <div class="box-card">
        <div class="title">
            <h3>公司介绍</h3>
            <div class="moreBox">
                <span>查看更多</span>
                <img class="more" src="@/assets/images/更多 icon_1@2x.png">
            </div>
        </div>
        <div class="imgListBox">
            <ImgListView class="imgCtx" :img-list="imgList"></ImgListView>
        </div>
        <div class="description">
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
        <div class="title">
            <h3>工商信息</h3>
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
            <el-row :gutter="2">
                <el-col :span="24">
                    <div class="tip openMore">
                        <span>{{ showTextMore ? '关闭查看' : '查看全部' }}</span>
                        <img :class="{ moreIcon: true, close: false }" src="@/assets/images/下拉更多 icon@2x.png">
                    </div>
                </el-col>
            </el-row>
        </div>
        <div class="title">
            <h3>工作地址</h3>
        </div>
        <div class="mapBox">
            <div class="address">
                <img class="addressIcon" src="@/assets/images/定位 icon@2x.png" alt="">
                <span>西安·雁塔区·科技二路科旺大厦3A1201</span>
            </div>
            <div class="mapCtx"></div>
        </div>
    </div>
</template>

<script setup>
import ImgListView from '@/components/ImgListView.vue';
import companyPic_1 from '@/assets/images/公司图1@2x.png'
import companyPic_2 from '@/assets/images/公司图2@2x.png'
import companyPic_3 from '@/assets/images/公司图3@2x.png'
import { ref } from 'vue';

const imgList = ref([companyPic_1, companyPic_2, companyPic_3])
const showTextMore = ref(false)

</script>

<style lang="scss" scoped>
.box-card {
    padding: 32px 0 32px 0;
    width: 100%;
    --box--padding: 0 32px;

    .title {
        padding: var(--box--padding);
        display: flex;
        justify-content: space-between;
        align-items: start;

        h3 {
            font-size: 24px;
        }

        .moreBox {
            span {
                font-size: 16px;
                color: #666666;
            }

            img.more {
                width: 14px;
                height: 14px;
                vertical-align: middle;
                margin-left: 4px;
            }
        }
    }

    .imgListBox {
        display: flex;
        justify-content: right;
        align-items: center;
        margin-left: 32px;
        margin-top: 24px;
        height: 240px;

        .imgCtx {
            width: 900px;
        }
    }

    .description {
        margin-bottom: 32px;
        padding: var(--box--padding);
        display: flex;
        justify-content: space-between;
        align-items: end;

        .info {
            flex: 1;
            font-size: 20px;
            overflow: hidden;
            display: -webkit-box;
            display: -moz-box;
            display: box;
            -webkit-line-clamp: 3;
            -moz-line-clamp: 3;
            line-clamp: 3;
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

    .corporateInfo-box {
        margin: var(--box--padding);
        margin-top: 24px;
        margin-bottom: 24px;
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
        margin: var(--box--padding);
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
</style>