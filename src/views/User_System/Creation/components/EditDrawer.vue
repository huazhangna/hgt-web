<template>
    <el-drawer class="roundedDrawer" size="50%" v-model="openEditDraw">
        <template #title>
            <h3 style="padding: 10px 32px;">编辑</h3>
            
        </template>
        <CreationCooperation v-model="projetDetail" v-if="projetDetail.title != undefined && projetDetail.name ==undefined"></CreationCooperation>
        <CreationSpace v-model="projetDetail" v-if="projetDetail.title == undefined && projetDetail.name !=undefined"></CreationSpace>
    </el-drawer> 
</template>

<script setup>
import { ref } from 'vue'
import CreationCooperation from './CreationCooperationView.vue'
import CreationSpace from './CreationSpaceView.vue'
const openEditDraw = defineModel()
const projetDetail = ref([])
const props = defineProps({
    projetDetail:{
        default:[],
        type:Array
    }
})
projetDetail.value = props.projetDetail
</script>

<style>

</style>