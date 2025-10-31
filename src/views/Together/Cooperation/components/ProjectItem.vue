<template>
    <div class="project-item"  v-for="(item, index) in processedProjects" :key="index" :class="{ select: currentIndex1==index }" @click="btn(item, index)">
        <div class="project-item-top" >
            <div class="title" >
                <h3 v-if="item.title != undefined && item.name==undefined" :class="{ select: currentIndex1==index  }">{{item.title}}</h3>
                <h3 v-if="item.title == undefined && item.name!=undefined" :class="{ select: currentIndex1==index  }">{{item.name}}</h3>
                <h3 v-if="item.budgetDO != undefined" class="salary">{{item.budgetDO.budgetRange}}</h3>
            </div>
            <div class="tagbox">
                <span class="tag" v-for="(itm, idx) in item.capacityArr" :key="idx">
                    {{ itm }}
                </span>

            </div>
        </div>
        <div class="project-item-buttom">
            <div class="for">
                <img :src="item.userDO.avatar" alt="">
                <span>{{item.userDO.nickname}}</span>
                <span class="online">在线</span>
            </div>
            <div class="tags">
                <span class="tag" v-if="item.userDO.identityStatus==0">未实名</span>
                <span class="tag" v-if="item.userDO.identityStatus==1">已实名</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { ref, onMounted, computed, watch } from 'vue';
const currentIndex1 = ref(0)
const emit = defineEmits(['projects']);

const props = defineProps({
    select: { default: false, type: Boolean },
    projectsList: { default: ()=>[], type: Array }
})
console.log("共创", props.projectsList)
//const projectsList = props.projectsList
// 使用计算属性处理数据，避免直接修改props
const processedProjects = computed(() => {
    return props.projectsList.map(project => {
        // 处理技能标签数组
        if(project.capacityTags != undefined){
                const capacityArr = project.capacityTags 
                    ? project.capacityTags.split(',').filter(Boolean) 
                    : [];
            return {
                ...project,
                capacityArr
            };                    
        }
        if(project.capacityTags == undefined){
                const capacityArr = project.teamRecruitmentDO.lookingTeamsTags 
                    ? project.teamRecruitmentDO.lookingTeamsTags.split(',').filter(Boolean) 
                    : [];
            return {
                ...project,
                capacityArr
            };                    
        }
            

    });
});

// 监听父组件传递的列表变化，重置选中状态
watch(
    () => props.projectsList,
    (newList) => {
        if (newList.length > 0 && currentIndex1.value >= newList.length) {
            currentIndex1.value = 0;
        }
    },
    { deep: true }
);
// for(let i = 0; i<projectsList.length; i++){
//     projectsList[i]["capacityArr"] = projectsList[i].capacityTags.split(",") 
// }
//console.log("projectsList:", projectsList)
const btn = async(item, index) => {
    currentIndex1.value = index
  
    emit('projects', item);
    console.log("itemmm", item, item.id)
}
</script>

<style lang="scss" scoped>
.project-item {
    position: relative;
    margin-bottom: 24px;
    display: flex;
    z-index: 1;
    flex-direction: column;
    background: #ffffff;
    border-radius: 30px;
    width: 100%;
    height: 186px;

    &.select {
        box-shadow: 2px 2px 13.1px 0px rgba(0, 0, 0, 0.08);
    }

    &.select::before {
        content: '';
        position: absolute;
        z-index: -1;
        top: -1px;
        left: -1px;
        right: -1px;
        bottom: -1px;
        background: linear-gradient(90deg, #b58542, #dfbd81);
        border-radius: 32px;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: exclude;
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        padding: 1px;
    }

    .project-item-top {
        padding: 32px;
        padding-bottom: 0;
        flex: 1;

        .title {
            display: flex;
            justify-content: space-between;
            font-size: 22px;

            h3.select {
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
            }


            h3.salary {
                color: #F33535;
            }
        }

        .tagbox {
            margin-top: 20px;
            display: flex;
            column-gap: 17px;
            flex-wrap: wrap;

            span.tag {
                display: inline-block;
                padding: 4px 8px;
                color: #666666;
                background: #f0f0f0;
                border-radius: 4px;
                font-size: 16px;
            }
        }
    }

    .project-item-buttom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 33px;
        height: 53px;
        border-radius: 0 0 30px 30px;
        background-color: #e7ebf3;



        .for {
            display: flex;
            align-items: center;
            gap: 5px;
            font-size: 16px;

            img {
                width: 21px;
                height: 21px;
                vertical-align: middle;
                margin-right: 4px;
                border-radius: 4px;
            }

            .online {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: 14px;
                padding: 2px 10px;
                color: #2ed64d;
                background-color: #d5e9e3;
                border: 0.5px solid #ffffff;
                border-radius: 8px;

                &::before {
                    display: block;
                    content: '';
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background-color: #2ed64d;
                }
            }
        }

        .tags {
            display: flex;
            gap: 8px;

            .tag {
                font-size: 14px;
                color: #666666;
                padding: 2px 10px;
                background: #e5e5e5;
                border-radius: 8px;
            }
        }
    }
}
</style>