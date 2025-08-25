<template>
    <div class="content-box">
        <div class="left">
            <CompInfo></CompInfo>
            <CurrentJob></CurrentJob>
        </div>
        <div class="right">
            <TimeOrAdv></TimeOrAdv>
            <HotJob></HotJob>
            <AdverView></AdverView>
        </div>
    </div>
</template>

<script setup>
import AdverView from '@/components/adverView.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import CompInfo from './components/CompInfo.vue'
import CurrentJob from './components/CurrentJob.vue'
import TimeOrAdv from '@/components/TimeOrAdv.vue'
import HotJob from './components/HotJob.vue'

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
console.log(companyId.value);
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