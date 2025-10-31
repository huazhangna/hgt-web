<template>
    
    <div class="project-item" v-for="(item, index) in processedProjects" :key="index" :class="{ select: currentIndex1==index }" @click="btn(item, index)">
        <div class="project-item-top" v-if="item != null ">
            <div class="title">
                
                <h3 :class="{ select: currentIndex1==index  }">{{item.name}}</h3>
                <!-- <h3 class="salary">{{item.budgetDO.budgetRange}}</h3> -->
            </div>
            <div class="tags">
                <span class="tag" v-for="(itm, idx) in item.capacityArr" :key="idx">
                    {{ itm }}
                </span>

            </div>
            <!-- <div class="pic">
                <img src="@/assets/images/公司logo1@2x.png">
            </div>
            <div class="sub">
                <div class="top">
                    <h3>全季连锁酒店</h3>
                    <div class="types">
                        <div class="type cy">
                            <span>合伙创业</span>
                        </div>
                    </div>
                </div>
                <div class="tags">
                    <span class="tag">特色面馆</span>
                    <span class="tag">中式私房面</span>
                    <span class="tag">门店运营</span>
                </div>
            </div> -->
        </div>
        <div class="project-item-buttom" v-if="item != null">
            <div class="for">
                <img :src="item.userDO.avatar" alt="">
                <span>{{item.userDO.nickname}}</span>
                <span class="online">在线</span>
            </div>
            <div class="tags">
                <span class="tag" style="margin-top: -14px;" v-if="item.userDO.identityStatus==0">未实名</span>
                <span class="tag" style="margin-top: -14px;"  v-if="item.userDO.identityStatus==1">已实名</span>
            </div>
        </div>
        <!-- <div class="progress-box">
            <h3>
                <span>获得10000人关注</span>
                <span class="jd">当前进度 81%</span>
            </h3>
            <div class="progress-bar">
                <div class="progress-fill"></div>
            </div>
        </div>
        <div class="project-item-buttom">
            <img src="@/assets/images/头像2@2x.png" alt="" class="pic">
            <span class="shop">赵总·六爷餐饮</span>
            <div class="status-tags">
                <span class="tag online">在线</span>
                <span class="tag">企业认证</span>
            </div>
        </div>-->
    </div> 
</template>

<script setup>
import { useRouter } from 'vue-router';
import { ref, onMounted, computed, watch } from 'vue';
const currentIndex1 = ref(0)

const emit = defineEmits(['projects']);

const props = defineProps({
    select: { default: false, type: Boolean },
    projectOverviewList: { default: ()=>[], type: Array }
})
// 使用计算属性处理数据，避免直接修改props
const processedProjects = computed(() => {
    return props.projectOverviewList.map(project => {
      //  处理技能标签数组
      if(project.teamRecruitmentDO != null || project.teamRecruitmentDO != undefined){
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

const btn = (item, index) => {
    currentIndex1.value = index
    emit('projects', item);
    console.log("item", item, item.id)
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
    min-height: 196px;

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
        background: var(--background-golden);
        border-radius: 32px;
        mask-composite: exclude;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        padding: 1px;
    }

    .project-item-top {
    //    display: flex;
    //    gap: 8px;
        padding: 32px;
        padding-bottom: 0;
        flex: 1;

        .pic {
            width: 82px;
            height: 82px;
            flex-shrink: 0;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
        }

        .sub {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 8px;
            min-width: 0;

            .top {
                display: flex;
                align-items: center;
                justify-content: start;
                gap: 4px;
                min-width: 0;

                h3 {
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    font-size: 22px;
                    min-width: 0;
                }

                div.types {
                    min-width: 94px;
                    display: flex;


                    .type {
                        display: flex;
                        padding: 2px 10px;
                        border-radius: 6px;
                        background-image: #666666;

                        &.rz {
                            background-color: #ecf3fe;

                            span {
                                color: #3E7EED;
                            }
                        }

                        &.cy {
                            background-image: var(--background-lightGolden4);

                            span {
                                font-size: 18px;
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


        }

    }

    .tags {
        display: flex;
        margin-top: 14px;
        gap: 16px;

        .tag {
            font-size: 16px;
            display: flex;
            padding: 4px 8px;
            background: #f0f0f0;
            border-radius: 4px;
        }
    }

    .progress-box {
        display: flex;
        flex-direction: column;
        gap: 3px;
        padding: 25px 32px;
        padding-top: 10px;

        h3 {
            display: flex;
            justify-content: space-between;

            span {
                font-size: 16px;

                &.jd {
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }

        .progress-bar {
            width: 100%;
            height: 10px;
            background: rgba(224, 224, 224, 0.50);
            border-radius: 21px;

            .progress-fill {
                width: 81%;
                height: 100%;
                border-radius: 21px;
                background-image: var(--background-golden);
            }
        }
    }

    .project-item-buttom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 17px 32px;
        height: 56px;
        background: #e7ebf3;
        border-radius: 0 0 30px 30px;
        gap: 4px;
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
        img.pic {
            width: 24px;
            height: 24px;
            border-radius: 4px;
        }

        .shop {
            font-size: 16px;
        }

        .status-tags {
            display: flex;
            gap: 4px;

            .tag {
                display: flex;
                align-items: center;
                font-size: 14px;
                padding: 2px 10px;
                gap: 4px;
                background: #e5e5e5;
                border-radius: 8px;


                &.enterprise {
                    color: #5d8ef0;
                    background-color: #dfe8fc;

                    &::before {
                        display: block;
                        content: '';
                        width: 12px;
                        height: 14px;
                        background-image: url('@/assets/images/企业认证 icon@2x.png');
                        background-repeat: no-repeat;
                        background-size: 100% 100%;
                    }
                }
            }
            
          /*  .online {
                background-color: #d5e9e3;
                color: #2ed64d;

                &::before {
                    display: block;
                    content: '';
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background-color: #2ed64d;
                }
            }*/
        }
    }
}
</style>
