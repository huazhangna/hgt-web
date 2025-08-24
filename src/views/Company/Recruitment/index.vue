<template>
    <div>
        招聘职位
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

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

<style lang="scss" scoped></style>