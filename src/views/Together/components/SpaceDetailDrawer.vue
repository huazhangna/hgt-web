<template>
    <div class="detail-box">
        
        <div class="title">
            创业空间标题
        </div>
        <div class="detail-content">
            <div class="column">
                <div class="item">
                    <div class="item-title">项目名称</div>
                    <div class="item-text">{{userInfo.name}}</div>
                </div>
                <div class="item">
                    <div class="item-title">项目类型</div>
                    <div class="item-text">{{userInfo.type}}</div>
                </div>                
            </div>
            <!-- <div class="column">

                <div class="item">
                    <div class="item-title">能力标签</div>
                    <div class="item-text">
                        <span class="tag" v-for="(item, index) in userInfo.capacityArr" :key="index">{{item}}</span>
                    </div>
                </div>
            </div> -->
            <div class="column one">
                <div class="item">
                    <div class="item-title">项目详情</div>
                    <div class="item-text">
                        {{ userInfo.detail }}
                        <!-- 1.负责物业客户的日常沟通与服务管理；<br />2.处理客户咨询，解决客户在物业管理服务中遇到的问题；<br />3.监督服务质量，确保客户满意度；<br />4.协调内部资源，提高服务效率。<br /><br /> -->
                        <!-- 任职要求：<br /> -->
                        {{userInfo.requirement}}
                        <!-- 1.具备良好的沟通能力和服务意识；<br />2.能够处理客户投诉和问题；<br />3.具有团队合作精神，能与团队成员有效沟通；<br />4.具备基本的物业管理和服务知识。 -->
                    </div>
                </div>
            </div>
            <div class="column">
                <div class="item">
                    <div class="item-title">项目地址</div>
                    <div class="item-text">{{userInfo.place}}-{{userInfo.detail1}}</div>
                </div>
            </div>
        </div>
        <div class="title">
            团队与招募
        </div>
        <div class="detail-content" v-if="userInfo.teamRecruitmentVO!= undefined">
            <div class="column">
                <div class="item">
                    <div class="item-title">创始人介绍</div>
                    <div class="item-text">{{userInfo.teamRecruitmentVO.chuang}}</div>
                </div>
            </div>
            <div class="column">
                <div class="item">
                    <div class="item-title">现有团队</div>
                    <div class="item-text">{{userInfo.teamRecruitmentVO.existingTeam}}</div>
                </div>
            </div>
            <div class="column">
                <div class="item">
                    <div class="item-title">寻找角色</div>
                    <div class="item-text">
                        <span class="tag" v-for="(item, index) in userInfo.teamRecruitmentVO.lookingTeamsArr" :key="index">{{item}}</span>
                     </div>
                </div>
            </div>
          </div>  
            <div class="title">
                优势与融资           
            </div>
            <div class="detail-content">
                <div class="column">
                    <div class="item">
                        <div class="item-title">项目优势</div>
                        <div class="item-text">{{userInfo.advantages}}</div>
                    </div>
                </div>
                <div class="column">
                    <div class="item">
                        <div class="item-title">融资需求</div>
                        <div class="item-text">{{userInfo.financingNeeds}}</div>
                    </div>
                </div>
            </div>
            <div class="title">
               上传更多         
            </div>
            <UploadCtxView  :form="userInfo"></UploadCtxView>
   
    </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import UploadCtxView from './UploadDetailCtxView.vue';
import { getPositionItemAPI } from '@/apis/position';
import { getProjectsById } from '@/apis/cooperation';
import { getSpaceById } from '@/apis/space'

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
    console.log("everyId",  props.everyId)
    getSpaceById(id).then((res)=>{
        userInfo.value = res.data
       userInfo.value.teamRecruitmentVO.lookingTeamsArr = res.data.teamRecruitmentVO.lookingTeamsTags.split(",")
        console.log("详情", res, userInfo)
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
            userInfo.value = []
            getEveryId(newId);  // ID变化时重新加载数据
        }
        if(newId < 0){
            userInfo.value = []
            const spaceId = Math.abs(newId)
            getEveryId(spaceId)
            
            console.log("小于0", spaceId)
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