<template>
    <div>
        <div class="content">
            <div class="left">
                <CompReview />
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
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import CompReview from './components/CompReview.vue'
import AdverView from '@/components/adverView.vue'
import TimeOrAdv from '@/components/TimeOrAdv.vue'


// 实现企业id获取
const route = useRoute()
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