<template>
    <div class="content-box">
        <div class="left">
            <CompInfo v-model="info"></CompInfo>
            <CurrentJob></CurrentJob>
        </div>
        <div class="right">
            <TimeOrAdv v-model="info"></TimeOrAdv>
            <HotJob></HotJob>
            <!-- <AdverView></AdverView> -->
        </div>
    </div>
</template>

<script setup>
import AdverView from '@/components/adverView.vue'
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import CompInfo from './components/CompInfo.vue'
import CurrentJob from './components/CurrentJob.vue'
import TimeOrAdv from '@/components/TimeOrAdv.vue'
import HotJob from './components/HotJob.vue'
import { getCompanyInfo } from '@/apis/company'
const info = ref({})
const route = useRoute()

// 实现企业id获取
const companyId = computed(() => {
    if (route.params.id) {
        return route.params.id
    }
    const pathParts = route.path.split('/')
    const companyIndex = pathParts.indexOf('company')
    if (companyIndex !== -1 && companyIndex + 1 < pathParts.length) {
        return pathParts[companyIndex + 1]
    }
    return null
})
onMounted(()=>{
    getInfos()
})
const getInfos = async() => {
    const res = await getCompanyInfo(companyId.value)
    info.value = res
    info.value['companyAlbumArr'] = info.value['companyAlbum'].split(',')
    info.value['companyBenefitsArr'] = info.value.companyBenefits.split(',')
    info.value['talentDevelopmentArr'] = JSON.parse(info.value.talentDevelopment)
    info.value['talentDevelopmentArr1'] = [
        ...info.value.talentDevelopmentArr.promotion, ...info.value.talentDevelopmentArr.incentive,
        ...info.value.talentDevelopmentArr.development, ...info.value.talentDevelopmentArr.more,
    ]
    console.log("企业id", info);
}

</script>

<style lang="scss" scoped>
.content-box {
    width: 100%;
    display: flex;
    gap: 24px;

    .left {
        flex: 2;
        min-height: 100px;
    }

    .right {
        flex: 1;
        min-height: 100px;
    }
}
</style>