<template>
    <div>
        <div class="content">
            <div class="left">
                <DynamicView :dynamicList="dynamicList"></DynamicView>
            </div>
            <div class="right">
                <TimeOrAdv></TimeOrAdv>
                <AdverView></AdverView>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AdverView from '@/components/adverView.vue'
import TimeOrAdv from '@/components/TimeOrAdv.vue'
import DynamicView from './components/DynamicView.vue'
import AvatarPic from '@/assets/images/头像7_1@2x.png'
import companyPic_1 from '@/assets/images/公司图1@2x.png'
import companyPic_2 from '@/assets/images/公司图2@2x.png'
import companyPic_3 from '@/assets/images/公司图3@2x.png'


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

// 模拟企业动态数据
const dynamicList = ref([
    {
        username: '王先生',
        identity: '亿鑫汇硕科技',
        avatar: AvatarPic,
        title: '亿鑫汇硕科技放大招啦！',
        content: `薪资待遇：月薪10-15k之间，综合年薪20W左右\n福利保障：六险二金、交通补贴、专业培 训、食宿补贴、带薪休假、定期体检、专业培 训、通讯补贴、节日慰问， 各种福利体系完善\n要求： 统招全日制大专以上学历，35岁以内 条件优秀者可适当放宽条件 专业不限、全国有\n想要了解感兴趣得评论区留言或者直接私哦`,
        imgList: [companyPic_1, companyPic_2, companyPic_3, companyPic_2, companyPic_3]
    },
    {
        username: '王先生',
        identity: '亿鑫汇硕科技',
        avatar: AvatarPic,
        title: '',
        content: `拥有IoT技术，想搞养老智能设备，但缺供应链资源，有没有小伙伴一起~`,
        imgList: [companyPic_1, companyPic_2, companyPic_3, companyPic_1, companyPic_2]
    }
])

defineExpose({
    name: '最新动态'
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

    }
}
</style>