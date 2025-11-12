<template>
    <div class="content-box">
        <div class="left">
           
            <CompInfo v-model="form"></CompInfo>
        </div>
        <div class="right">
            <TimeOrAdv v-model="form"></TimeOrAdv>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
const form = defineModel()
import CompInfo from './components/CompInfo.vue'
import TimeOrAdv from './components/TimeOrAdv.vue'


const route = useRoute()



// 实现企业id获取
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

defineExpose({
    name: '公司主页'
})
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