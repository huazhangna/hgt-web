<template>
    <div class="body">
        <ConsultantHero />
        <ServiceSection />
        <StandardsSection />
        <FooterView></FooterView>
    </div>
</template>

<script setup>
import ConsultantHero from './ConsultantHero.vue'
import ServiceSection from './ServiceSection.vue'
import StandardsSection from './StandardsSection.vue'
import FooterView from '@/components/FooterView.vue'
</script>

<style lang="scss" scoped>
    .body{
        background-color: #f5f2ed;
        
    }
</style>