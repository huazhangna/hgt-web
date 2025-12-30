<template>
    <div class="base-box" @click="openModell">
        <div class="tags-box">
               
                <div v-if="tags!==undefined && tags.length > 0"  @click.stop="() => null">
                    <span>{{ tags }}</span>
                    <!-- <img src="@/assets/images/关闭 icon@2x.png" class="del" @click.stop="delTagItem(tag)"> -->
                </div>                
        
            <div v-else class="tip">请选择你的职位关键词</div>
        </div>
        <div class="more">
            <img src="@/assets/images/下拉icon@2x.png" class="more-icon" />
        </div>
    </div>
    <PositionListModel :searchPositionList="searchPositionList" :positionList="positionList" :flag="flag" :positionModel="positionModel" @confirm="confirm" @keyword="keyword" v-model:open="openModel" v-model="tags"></PositionListModel>
</template>

 
<script setup>
import { ref, onMounted, inject } from 'vue';
import PositionListModel from './PositionListModel1.vue';

import { GetExpectedPosition } from '@/apis/user';
import { searchPosition } from '@/apis/position';
const emit = defineEmits(['positionList, searchPositionList']);
const openModel = ref(false)
const tags = defineModel()
const positionList = ref([])
const searchPositionList = ref([])
const positionModel = ref(1)
const props = defineProps({
    positionList: { default: ()=>[], type: Array },
    flag:{default:-1, type:Number}
})

const delTagItem = (item) => {
    tags.value = tags.value.filter((i) => i !== item)
}

const openModell = async() =>{
    const res = await GetExpectedPosition()
    console.log("fg", props.flag)
    positionList.value = res.data
   console.log("ppppppp", res) 
   emit("positionModel", positionModel)

    openModel.value = true

}   

//关闭
const confirm =()=>{
    openModel.value = false
}

//搜索
const keyword = async(e) =>{
    console.log("eee", e)
    if(e){
         const rees = await searchPosition(e);
        console.log("搜索", rees, e) 
        searchPositionList.value = rees.data
        emit("searchPositionList", searchPositionList)
    }
 
  
    
    
}

</script>

<style lang="scss" scoped>
.base-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 52px;
    padding: 0 16px;
    background: #e0e0e0 !important;
    border-radius: 8px;
    font-size: 18px;
    color: #000;
    border: 1.5px solid #dcdfe6;
    transition: border .3s;

    &:hover {
        border: 1.5px solid #c1c1c1;
    }

    .more {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 20px;
        height: 100%;

        img.more-icon {
            width: 20px;
            height: 20px;
        }
    }

    .tags-box {
        display: flex;
        align-items: center;
        padding: 10px 0;
        gap: 16px;
        width: 100%;
        flex-wrap: wrap;

        .tip{
            color: #b1b1b1;
        }

        .tag {
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: #e0e0e0;
            border-radius: 4px;
            padding: 4px 8px;
            padding-right: 8px;
            gap: 10px;
            color: #000;

            span {
                font-size: 16px;
            }

            img.del {
                width: 10px;
                height: 10px;
            }
        }
    }
}
</style>