<template>
    <div>
        <div class="item" v-if="projectItem.projectsDO==undefined && projectItem.projectOverviewDO==undefined">
            <div class="info" v-if="projectItem.title==undefined && projectItem.name!=undefined">
                <h3 >{{ projectItem.name }}</h3>
                <div class="sub-box">
                    <div class="sub" v-for="(item, index) in projectItem.teamRecruitmentDO.lookingTeamsArr" :key="index">
                        {{ item }}
                    </div>
                </div>
            </div>
            <div class="info" v-if="projectItem.title!=undefined && projectItem.name==undefined">
                <h3 >{{ projectItem.title }}</h3>
                <div class="sub-box">
                    <div class="sub" v-for="(item, index) in projectItem.capacityArr" :key="index">
                        {{ item }}
                    </div>
                </div>
            </div>
            <template v-if="projectItem.isOpen !== undefined">
                <div v-if="projectItem.isOpen == 1" class="status wait">
                    待开放
                </div>
                <div v-if="projectItem.isOpen == 0" class="status open">
                    开放中
                </div>
                <div v-if="projectItem.isOpen == 2" class="status failure">
                    审核失败
                </div>
                <div v-if="projectItem.isOpen == 3" class="status close">
                    已关闭
                </div>
                <div v-if="projectItem.isOpen == 4" class="status lost">
                    已失效
                </div>
            </template>
            <div class="operation-box">
                <span class="uselink" @click="delItem()" v-show="[4].includes(projectItem.isOpen)">删除</span>
                <span class="uselink" @click="openEdit" v-show="[0, 1, 3].includes(projectItem.isOpen)">编辑</span>
                <span class="uselink" v-show="[2, 4].includes(projectItem.isOpen)">重发</span>
                <span class="uselink" @click="delItem" v-show="[2].includes(projectItem.isOpen)">删除</span>
                <span class="uselink" @click="openn(projectItem)" v-show="[1].includes(projectItem.isOpen)">打开</span>
                <span class="uselink" @click="close(projectItem)" v-show="[0].includes(projectItem.isOpen)">关闭</span>
                <span class="uselink" @click="openDetail">预览</span>
                <span class="uselink">
                    <el-dropdown trigger="click" placement="bottom">
                        <span class="el-dropdown-link uselink">
                            ···
                        </span>
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item @click="delItem(projectItem, projectItem.id)">删除</el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </span>
            </div>
        </div>
        <div class="item" v-if="projectItem.projectsDO!=undefined && projectItem.projectOverviewDO==undefined">
            <div class="info">
                <h3 v-if="projectItem.title==null">{{ projectItem.projectsDO.title }}</h3>
                
                <div class="sub-box">
                    <div class="sub" v-for="(ProjectItem, index) in projectItem.projectsDO.capacityArr" :key="index">
                        {{ item }}
                    </div>
                </div>

            </div>
            <template v-if="projectItem.projectsDO.isOpen !== undefined">
                <div v-if="projectItem.projectsDO.isOpen == 1" class="status wait">
                    待开放
                </div>
                <div v-if="projectItem.projectsDO.isOpen == 0" class="status open">
                    开放中
                </div>
                <div v-if="projectItem.projectsDO.isOpen == 2" class="status failure">
                    审核失败
                </div>
                <div v-if="projectItem.projectsDO.isOpen == 3" class="status close">
                    已关闭
                </div>
                <div v-if="projectItem.projectsDO.isOpen == 4" class="status lost">
                    已失效
                </div>
            </template>
            <div class="operation-box">
                <span class="uselink" @click="delItem()" v-show="[4].includes(projectItem.projectsDO.isOpen)">删除</span>
                <span class="uselink" @click="openEdit" v-show="[0, 1, 3].includes(projectItem.projectsDO.isOpen)">编辑</span>
                <span class="uselink" v-show="[2, 4].includes(projectItem.projectsDO.isOpen)">重发</span>
                <span class="uselink" @click="delItem" v-show="[2].includes(projectItem.projectsDO.isOpen)">删除</span>
                <span class="uselink" @click="openn(projectItem)" v-show="[1].includes(projectItem.projectsDO.isOpen)">打开</span>
                <span class="uselink" @click="close(projectItem)" v-show="[0].includes(projectItem.projectsDO.isOpen)">关闭</span>
                <span class="uselink" @click="openDetail">预览</span>
                <span class="uselink">
                    <el-dropdown trigger="click" placement="bottom">
                        <span class="el-dropdown-link uselink">
                            ···
                        </span>
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item @click="delItem(projectItem, projectItem.id)">删除</el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </span>
            </div>
        </div> 
        <div class="item" v-if="projectItem.projectsDO==undefined && projectItem.projectOverviewDO!=undefined">
            <div class="info">
                <h3 v-if="projectItem.title==null">{{ projectItem.projectOverviewDO.name }}</h3>
                
                <div class="sub-box">
                    <div class="sub" v-for="(item, index) in projectItem.teamRecruitmentDO.lookingTeamsArr" :key="index">
                        {{ item }}
                    </div>
                </div>
            </div>
            <template v-if="projectItem.projectOverviewDO.isOpen !== undefined">
                <div v-if="projectItem.projectOverviewDO.isOpen == 1" class="status wait">
                    待开放
                </div>
                <div v-if="projectItem.projectOverviewDO.isOpen == 0" class="status open">
                    开放中
                </div>
                <div v-if="projectItem.projectOverviewDO.isOpen == 2" class="status failure">
                    审核失败
                </div>
                <div v-if="projectItem.projectOverviewDO.isOpen == 3" class="status close">
                    已关闭
                </div>
                <div v-if="projectItem.projectOverviewDO.isOpen == 4" class="status lost">
                    已失效
                </div>
            </template>
            <div class="operation-box">
                <span class="uselink" @click="delItem()" v-show="[4].includes(projectItem.projectOverviewDO.isOpen)">删除</span>
                <span class="uselink" @click="openEdit" v-show="[0, 1, 3].includes(projectItem.projectOverviewDO.isOpen)">编辑</span>
                <span class="uselink" v-show="[2, 4].includes(projectItem.projectOverviewDO.isOpen)">重发</span>
                <span class="uselink" @click="delItem" v-show="[2].includes(projectItem.projectOverviewDO.isOpen)">删除</span>
                <span class="uselink" @click="openn(projectItem)" v-show="[1].includes(projectItem.projectOverviewDO.isOpen)">打开</span>
                <span class="uselink" @click="close(projectItem)" v-show="[0].includes(projectItem.projectOverviewDO.isOpen)">关闭</span>
                <span class="uselink" @click="openDetail">预览</span>
                <span class="uselink">
                    <el-dropdown trigger="click" placement="bottom">
                        <span class="el-dropdown-link uselink">
                            ···
                        </span>
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item @click="delItem(projectItem.id)">删除</el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </span>
            </div>
        </div>        
    </div>

</template>

<script setup>
import { provide, inject, ref } from 'vue';
import { delProjectsById } from '@/apis/cooperation'
import { delSpaceById } from '@/apis/space'
const projectid = ref(0)
const props = defineProps({
    projectItem: { default: {}, type: Object }
})
const emit = defineEmits(['openEdit1', 'open-detail', 'del', 'openn', 'close'])
const {  openEditFn, currentId, currentType  } = inject('edit-model')
const {  openDetailFn } = inject('detail-model')
console.log("propps", props.projectItem)
const openEdit = async() => {

    try {
   
    if( props.projectItem.title != undefined && props.projectItem.name==undefined){
        await openEditFn(props.projectItem.id)
        projectid.value = props.projectItem.id
    }
    if( props.projectItem.title == undefined && props.projectItem.name!=undefined){
        await openEditFn(-props.projectItem.id)
        projectid.value =  -props.projectItem.id
    }
  } catch (error) {
    console.error('openEditFn 执行出错:', error) // 捕获错误
  }

}
const openDetail = async() => {
    if(props.projectItem.title != undefined && props.projectItem.name == undefined){
        await openDetailFn(props.projectItem.id)
    }
    if(props.projectItem.title == undefined && props.projectItem.name != undefined){
        await openDetailFn(-props.projectItem.id)
    }
    
  //  emit('open-detail', props.projectItem.id)
}
const delItem = async(projectItem, id) => {
    if(props.projectItem.title != undefined && props.projectItem.name == undefined){
        const res = await delProjectsById(id)
        ElMessage({
                message: res.message,
                type: 'success',
            })  
         emit("del")     
    }
    if(props.projectItem.title == undefined && props.projectItem.name != undefined){
        const rees = await delSpaceById(id)
        ElMessage({
                message: rees.message,
                type: 'success',
            }) 
            emit("del")  
    }

 //   emit('start-del', props.projectItem.id)
}
const openn = (projectItem) => {
    emit("openn", projectItem)
}
const close = (projectItem) => {
    emit('close', projectItem)
}
</script>

<style lang="scss" scoped>
.item {
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
    height: 122px;
    padding: 0 23px;

    border-radius: 16px;
    background-color: #fff;

    .info {
        flex: 2;
        display: flex;
        flex-direction: column;
        align-items: start;
        gap: 8px;

        h3 {
            font-size: 20px;
        }

        .sub-box {
            display: flex;
            gap: 12px;

            .sub {
                font-size: 16px;
                padding: 4px 8px;
                background: #f0f0f0;
                border-radius: 4px;
                color: #666666;

                &:first-child {
                    color: #000;
                }
            }
        }
    }

    .record {
        flex: 1;
        display: flex;
        justify-content: center;
        height: 100%;
        gap: 30px;

        div {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            h3 {
                font-size: 20px;
            }

            span {
                font-size: 18px;
                color: #666666;
            }
        }
    }

    .status {
        flex: .8;
        display: flex;
        gap: 4px;
        justify-content: center;
        align-items: center;

        &::before {
            display: block;
            content: '';
            width: 9px;
            height: 9px;
            background-color: transparent;
            border-radius: 50%;
        }

        &.open::before {
            background-color: #27C840;
            box-shadow: 0px 0px 3px #27C840;
        }

        &.wait::before {
            background-color: #FF8D28;
            box-shadow: 0px 0px 3px #FF8D28;
        }

        &.lost::before {
            background-color: #666666;
            box-shadow: 0px 0px 3px #666666;
        }

        &.failure::before {
            background-color: #ff383c;
            box-shadow: 0px 0px 3px #ff383c;
        }

        &.close::before {
            background-color: #666666;
            box-shadow: 0px 0px 3px #666666;
        }
    }

    .operation-box {
        flex: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        gap: 24px;

        span {
            font-size: 18px;
        }
    }
}
</style>