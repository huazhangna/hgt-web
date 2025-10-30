<template>
    
    <div class="creation-item-box"  v-for="(item, index) in projectList" :key="index">
       
        <div class="left">
            <h3 v-if="item.title==undefined && item.name != undefined">{{item.name}}</h3>
            <h3 v-if="item.title!=undefined && item.name == undefined">{{item.title}}</h3>
            <div class="tags-box" v-if="item.title==undefined && item.name != undefined">
                <div class="tag" v-for="(itm, indx) in item.teamRecruitmentDO.lookingTeamsArr" :key="indx">{{ itm }}</div>
            </div>
            <div class="tags-box" v-if="item.title!=undefined && item.name == undefined">
                <div class="tag" v-for="(itm, indx) in item.capacityArr" :key="indx">{{ itm }}</div>
            </div>
        </div>
        <div class="middle">
            <span class="open" v-if="item.isOpen==0">开放中</span>
            <span class="close" v-if="item.isOpen==1">已关闭</span>
        </div>
        <div class="right" @click="openDrawers(item)">
            <div class="btn">
                <span>管理</span>
            </div>
        </div>

    </div>
 
        <Creation :projetDetail="projetDetail" v-model="openDraw"></Creation>
   
</template>

<script setup>
import { ref } from 'vue';
import Creation from './CreationDrawer.vue'
const emit = defineEmits(['projetDetail'])
const props = defineProps({
    projectList:{
        type:Array,
        default:()=>[]
    }
})
console.log("props", props.projectList)

const openDraw = ref(false)
const projetDetail = ref([])
//管理
const openDrawers = (item) =>{
    console.log("管理", item)
    projetDetail.value = item
    openDraw.value = true
    emit('projetDetail', projetDetail)
}
</script>

<style lang="scss" scoped>
.creation-item-box {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 32px;
    height: 133px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    .left {
        flex: 3;
        display: flex;
        flex-direction: column;
        gap: 8px;

        h3 {
            font-size: 22px;
        }

        .tags-box {
            display: flex;
            gap: 16px;
            align-items: center;

            .tag {
                font-size: 16px;
                padding: 4px 8px;
                background: #f0f0f0;
                border-radius: 4px;
            }
        }
    }

    .middle {
        flex: 1;

        span {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 18px;

            &.open::before {
                content: '';
                width: 9px;
                height: 9px;
                border-radius: 50%;
                background-color: #27c840;
            }
        }
    }

    .right {
        flex: 1;
        display: flex;
        justify-content: end;
        font-size: 18px;

        .btn {
            border-radius: 8px;
            padding: 8px 24px;
        }
    }

    &:hover {
        .right {
            .btn {
                background-image: var(--background-lightGolden3);

                span {
                    font-weight: 800;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }
    }
}
</style>