<template>
    <div class="box-card">
        <div class="title">
            <h3>职位介绍</h3>
            <div class="codeBox">
                <img class="code" src="@/assets/images/扫码分享 icon_1@2x.png">
                <span>扫码分享职位</span>
            </div>
        </div>
        <AdvantageTags class="tags" :tags="tagsList"></AdvantageTags>
        <div class="description">
            1.负责物业客户的日常沟通与服务管理；<br />
            2.处理客户咨询，解决客户在物业管理服务中遇到的问题；<br />
            3.监督服务质量，确保客户满意度；4.协调内部资源，提高服务效率。<br />
            任职要求：1.具备良好的沟通能力和服务意识；<br />
            2.能够处理客户投诉和问题；<br />
            3.具有团队合作精神，能与团队成员有效沟通；<br />
            4.具备基本的物业管理和服务知识。<br /><br />
            薪资详情<br />
            薪资范围：8000-13000元/月<br />
            职位底薪：6400元/月<br />
            社保类型：五险一金<br />
            奖金补贴：餐补、节假日加班费、年终奖<br />
            试用薪资：6400元/月
        </div>
        <div class="sourceBox">
            <div class="user">
                <img class="pic" src="@/assets/images/头像7_1@2x.png">
                <div class="info">
                    <div class="top">
                        <h3>王先生</h3>
                        <span class="time online">•&nbsp;在线</span>
                        <span>已实名</span>
                        <span>企业认证</span>
                    </div>
                    <div class="bottom" @click="gotoComp">
                       <span class="uselink">亿鑫汇硕科技</span>  · CEO
                    </div>
                </div>
            </div>
            <div class="get-code">
                <img class="code" src="@/assets/images/微信扫码 icon_1@2x.png">
                <span>扫码与老板随时沟通</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import AdvantageTags from '@/components/AdvantageTags.vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const tagsList = ref(['8-10年工作经验', '本科', '全职', '英语口语较好', '正常工作制', '五险一金', '周末双休'])

// 新窗口打开公司信息
const router = useRouter()
const gotoComp = () => {
    const route = router.resolve({ path: `/comany/${1}` });
    window.open(route.href, '_blank')
}
</script>

<style lang="scss" scoped>
.box-card {
    padding: 32px 0 10px 0;

    .title {
        padding: 0 32px;
        display: flex;
        justify-content: space-between;
        align-items: start;

        h3 {
            font-size: 24px;
        }

        .codeBox {
            span {
                font-size: 16px;
                color: #666666;
            }

            img.code {
                width: 14px;
                height: 14px;
                vertical-align: middle;
                margin-right: 4px;
            }
        }
    }

    .tags {
        padding: 0 32px;
        margin-top: 16px;
    }

    .description {
        font-size: 20px;
        padding: 32px 32px;
    }

    .sourceBox {
        padding: 0 32px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 104px;
        border-top: 1px solid #e0e0e0;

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
                    .online{
                        background-color: #ebfbee;
                        color: #2ed64d;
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
</style>