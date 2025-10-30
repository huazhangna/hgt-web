<template>
    <el-drawer class="roundedDrawer" size="50%" v-model="openDraw">
        <template #title>
            <h3 style="padding: 10px 32px;">管理</h3>
            
        </template>
        
        <ProjectDetail :projetDetail="projetDetail" v-if="projetDetail.title !=undefined && projetDetail.name == undefined"></ProjectDetail>
        <BusinessDetail :projetDetail="projetDetail"  v-if="projetDetail.title ==undefined && projetDetail.name != undefined"></BusinessDetail>
    </el-drawer>
</template>
<script setup>
import { ref } from 'vue';
const openDraw = defineModel()
import ProjectDetail from './ProjectDetail.vue';
import BusinessDetail from './BusinessDetail.vue';
//const form = defineModel()
const props = defineProps({
    projetDetail:{
        default:[],
        type:Array
    }
})
console.log("pDetail", props.projetDetail)
//管理
const openDrawers = () =>{
  //  console.log("管理", item)
  //  projetDetail.value = item
    openDraw.value = true
}

</script>
<style scoped>

</style>
