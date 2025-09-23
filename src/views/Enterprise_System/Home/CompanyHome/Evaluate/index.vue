<template>
    <div>
        <div class="content">
            <div class="left">
                <CompReview :comment-list="commentList" />
            </div>
            <div class="right">
                <div class="box-card setEvaluate-box">
                    写点评
                </div>
                <TimeOrAdv></TimeOrAdv>
                <AdverView></AdverView>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import CompReview from './components/CompReview.vue'
import AdverView from '@/components/adverView.vue'
import TimeOrAdv from '@/components/TimeOrAdv.vue'
import companyPic_1 from '@/assets/images/公司图1@2x.png'
import companyPic_2 from '@/assets/images/公司图2@2x.png'
import companyPic_3 from '@/assets/images/公司图3@2x.png'
import userPic from '@/assets/images/匿名头像@2x.png'

// 实现企业id获取
const route = useRoute()
const companyId = computed(() => {
    if (route.params.id) {
        return route.params.id
    }
    const pathParts = route.path.split('/')
    const companyIndex = pathParts.indexOf('info')
    if (companyIndex !== -1 && companyIndex + 1 < pathParts.length) {
        return pathParts[companyIndex + 1]
    }
    return null
})
console.log(companyId.value);

// 模拟评论数据
const commentList = ref([
    {
        username: '匿名用户',
        pic: userPic,
        evaluate: 5,
        text: `加入亿鑫汇硕科技客户端岗位的实习已经一年多了，期间经历了从零到一的项目，经历了支援其他部门的出差，也经历过了紧张的转正答辩。如今拿到了offer的我又坐回了工位上，把在字节跳动客户端技术岗的实习体验分享一下。
                <br/><p class="title">
                    <span>入职的感受</span>
                </p>
                技术 技术一直都是亿鑫汇硕科技引以为傲的部分，我也是因此加入亿鑫汇硕科技的。在客户端方向的实习过程中，我所在的团队对技术的追求主要体现在以下几个方面：
                技术需求：一个客户端产品，在做好功能需求之外，也需要完成一些技术需求。这些需求可能包括代码架构、滑动性能、图片缓存、包大小、热修复等方向的不断优化，而这个优化过程，就是字节范里所提倡的“追求极致”。
                稳定性&代码质量：产品的异常、崩溃乃至一点一滴的卡顿问题，都会被我们加以分析，并逐个攻破，产品的崩溃率一直都是一个很重要的指标，一般都会要求做到几个零（小数点后0的个数）以下。同时，我们有严格的代码准入流程，需要确保代码符合各方面的质量要求，过五关斩六将才能合入你的代码哦。
                <br/><p class="title">
                    <span>在这工作的感受</span>
                </p>
                技术 技术一直都是亿鑫汇硕科技引以为傲的部分，我也是因此加入亿鑫汇硕科技的。在客户端方向的实习过程中，我所在的团队对技术的追求主要体现在以下几个方面：
                技术需求：一个客户端产品，在做好功能需求之外，也需要完成一些技术需求。这些需求可能包括代码架构、滑动性能、图片缓存、包大小、热修复等方向的不断优化，而这个优化过程，就是字节范里所提倡的“追求极致”。
                稳定性&代码质量：产品的异常、崩溃乃至一点一滴的卡顿问题，都会被我们加以分析，并逐个攻破，产品的崩溃率一直都是一个很重要的指标，一般都会要求做到几个零（小数点后0的个数）以下。同时，我们有严格的代码准入流程，需要确保代码符合各方面的质量要求，过五关斩六将才能合入你的代码哦。`
    },
    {
        username: '匿名用户',
        pic: userPic,
        evaluate: 4,
        imgList: [companyPic_1, companyPic_2, companyPic_3, companyPic_1],
        text: `①在亿鑫汇硕科技，是我人生的第二份工作😁<br/>②入职亿鑫汇硕科技前找工作的方向是:平台大+工作环境好+能学习到新的东西，能为自己带了不一样的视野<br/>③入职字节面试了3轮，😂加入亿鑫汇硕科技的原因是:都是一群自由的年轻人，富有激情和创造力+平台大发展前景好+工作环境超级好+福利待遇不用说；😊😊😊`
    },
    {
        username: '匿名用户',
        pic: userPic,
        evaluate: 4,
        imgList: [companyPic_1, companyPic_2, companyPic_3, companyPic_1],
        text: `①在亿鑫汇硕科技，是我人生的第二份工作😁<br/>②入职亿鑫汇硕科技前找工作的方向是:平台大+工作环境好+能学习到新的东西，能为自己带了不一样的视野<br/>③入职字节面试了3轮，😂加入亿鑫汇硕科技的原因是:都是一群自由的年轻人，富有激情和创造力+平台大发展前景好+工作环境超级好+福利待遇不用说；😊😊😊`
    }
])

defineExpose({
    name:'公司点评'
})
</script>

<style lang="scss" scoped>
.content {
    display: flex;
    gap: 24px;

    .left {
        flex: 2;
    }

    .right {
        flex: 1;

        .setEvaluate-box {
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 16px;
            font-size: 24px;
            font-weight: 800;
            color: #fff;
            height: 74px;
            background-image: var(--background-golden);
        }
    }
}
</style>