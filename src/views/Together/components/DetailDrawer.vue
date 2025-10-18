<template>
    <div class="detail-box">
        
        <div class="title">
            项目合作标题
        </div>
        <div class="detail-content">
            <div class="column">
                <div class="item">
                    <div class="item-title">项目名称</div>
                    <div class="item-text">{{userInfo.title}}</div>
                </div>
                <div class="item">
                    <div class="item-title">项目类型</div>
                    <div class="item-text">{{userInfo.type}}</div>
                </div>                
            </div>
            <div class="column">

                <div class="item">
                    <div class="item-title">能力标签</div>
                    <div class="item-text">
                        <span class="tag" v-for="(item, index) in userInfo.capacityArr" :key="index">{{item}}</span>
                    </div>
                </div>
            </div>
            <div class="column one">
                <div class="item">
                    <div class="item-title">项目描述</div>
                    <div class="item-text">
                        {{ userInfo.description }}
                        <!-- 1.负责物业客户的日常沟通与服务管理；<br />2.处理客户咨询，解决客户在物业管理服务中遇到的问题；<br />3.监督服务质量，确保客户满意度；<br />4.协调内部资源，提高服务效率。<br /><br /> -->
                        <!-- 任职要求：<br /> -->
                        {{userInfo.requirement}}
                        <!-- 1.具备良好的沟通能力和服务意识；<br />2.能够处理客户投诉和问题；<br />3.具有团队合作精神，能与团队成员有效沟通；<br />4.具备基本的物业管理和服务知识。 -->
                    </div>
                </div>
            </div>
            <div class="column">
                <div class="item">
                    <div class="item-title">工作地址</div>
                    <div class="item-text">{{userInfo.place}}-{{userInfo.detail1}}</div>
                </div>
            </div>
        </div>
        <div class="title">
            预算与要求
        </div>
        <div class="detail-content" v-if="userInfo.budgetVO != undefined">
            <div class="column">
                <div class="item">
                    <div class="item-title">合作方式</div>
                    <div class="item-text">{{userInfo.budgetVO.cooperate}}</div>
                </div>
            </div>
            <div class="column">
                <div class="item">
                    <div class="item-title">预算金额范围</div>
                    <div class="item-text salary">{{userInfo.budgetVO.budgetRange}}</div>
                </div>
                <div class="item">
                    <div class="item-title">结算方式</div>
                    <div class="item-text">{{userInfo.budgetVO.settlement}}</div>
                </div>
            </div>
            <div class="column">
                <div class="item">
                    <div class="item-title center">工作时长</div>
                    <div class="item-text">
                        <div class="item-text">{{userInfo.budgetVO.workHours}}</div>
                        <!-- <span class="tag" v-for="(item, index) in userInfo.positionArr" :key="index">{{item}}</span> -->
                        <!-- <span class="tag">客服经理</span>
                         <span class="tag">5-10年</span>
                         <span class="tag">管理大牛</span>
                         <span class="tag">O2O/生活服务</span> -->
                    </div>
                </div>
                <div class="item">
                    <div class="item-title">工作经验</div>
                    <div class="item-text">{{userInfo.budgetVO.workExperience
                    }}</div>
                </div>
            </div>
        </div>
   
    </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { getPositionItemAPI } from '@/apis/position';
import { getProjectsById } from '@/apis/cooperation'

const userInfo = ref({})


// 接收父组件传递的ID
const props = defineProps({
  everyId: {
    type: [String, Number],
    required: true,
    validator: (value) => {
      // 简单验证：确保ID有效
      return value !== null && value !== undefined && value !== '';
    }
  },
    // 新增：接收抽屉是否显示的状态
    visible: {
    type: Boolean,
    default: false
  }
});
// 定义关闭抽屉的事件
const emit = defineEmits(['close-drawer']);

onMounted(()=>{
   // getEveryId(props.everyId)
})
const getEveryId = (id)=>{
    console.log("everyId", props.everyId)
    getProjectsById(id).then((res)=>{
        userInfo.value = res.data
       userInfo.value.capacityArr = res.data.capacityTags.split(",")
        console.log("详情", res)
    }).catch((err)=>{
        
    })
    
}
// 监听ID变化，重新加载数据
watch(
  [() => props.everyId, () => props.visible],

  ([newId, newVisible], [oldId, oldVisible])  => {
  console.log("newVisible:", newVisible, newId)
   
        console.log("新的everyId", newId);
        if(newId > 0){
            getEveryId(newId);  // ID变化时重新加载数据
        }
        if(newId < 0){
            userInfo.value = []
            console.log("小于0")
        }
  },
  { immediate: true }  // 初始化时执行一次
);

</script>

<style lang="scss" scoped>
.detail-box {
    padding: 24px 32px;

    &>.title {
        display: flex;
        align-items: center;
        font-size: 20px;
        font-weight: 800;
        margin-bottom: 16px;
        gap: 4px;

        &::before {
            content: '';
            display: block;
            width: 6px;
            height: 22px;
            border-radius: 6px;
            background-color: #000;
        }
    }

    .detail-content {
        display: flex;
        flex-direction: column;
        margin-bottom: 48px;
        gap: 26px;

        .column {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            font-size: 20px;


            .item {
                display: flex;
                gap: 8px;


                .item-title {
                    display: flex;
                    white-space: nowrap;

                    &.center {
                        align-items: center;
                    }
                }

                .item-text {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    font-weight: 800;

                    &.salary {
                        color: #FF383C;
                    }

                    span.tag {
                        font-weight: 400;
                        padding: 6px 8px;
                        background: #e0e0e0;
                        border-radius: 4px;
                    }
                }
            }

            &.one {
                grid-template-columns: repeat(1, 1fr);
            }
        }
    }
}
</style>