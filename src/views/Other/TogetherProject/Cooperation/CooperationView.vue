<template>
    <div class="drawer-box">
        <img v-show="!drawerConfig.showTitle" @click="closeFn" class="close" src="@/assets/images/close_2@2x.png">
        <div class="pic" v-show="!drawerConfig.showTitle">
            <div class="logo">
                <div class="logo-item">
                    <img src="@/assets/images/和光通35 logo@2x.png" />
                    <div class="sub">
                        创业空间
                    </div>
                </div>
                <span>{{ tipMsgList[step] }}</span>
            </div>
        </div>
        <div class="content">
            <CooperationTitleView v-show="step == 1" v-model="form" v-model:step="step" v-model:config="drawerConfig" />
            <RequirementsView v-show="step == 2" v-model="form" v-model:step="step" />
            <CooperationContentView v-show="step == 3" v-model="form" v-model:step="step" />
            <PublishBrowseView @smit="smit" v-show="step == 4" v-model="form" v-model:step="step" />
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, computed, inject, watch} from 'vue';
import CooperationTitleView from './components/CooperationTitleView.vue';
import RequirementsView from './components/RequirementsView.vue';
import { saveCooperation } from '@/apis/cooperation'
import CooperationContentView from './components/CooperationContentView.vue';
import PublishBrowseView from './components/PublishBrowseView.vue';


const   refreshProjectList  = inject('refreshProjectList', ()=>{})
const openDrawer = defineModel()
const drawerConfig = defineModel('config')

const tipMsgList = ['', '让我们写一个项目合作标题', '填写下你的预算和要求', '填写你的项目内容', '选择你的发布类型']
const step = ref(1)
const props = defineProps({
    flag:{
        type:Number,
        default:-1       
    }
})
console.log("flaa", props.flag)

// watch(step, () => {
//     if (drawerConfig.value) {
//         if (step.value !== 4) {
//             drawerConfig.value.showTitle = false
//             drawerConfig.value.size = '70%'
//         } else {
//             drawerConfig.value.showTitle = true
//             drawerConfig.value.size = '50%'
//         }
//     }
// }, { immediate: true })

const form = reactive({
    flag:0,
    project_title: '',
    project_type: '',
    ability_tag: [],
    cooperation_mode: '小时制工作',
    budget: '',
    pay_type: '',
    time: '',
    exp: '',
    address: '',
    detail: ''
})

// 清除数据
const clearData = () => {
    step.value = 1
    Object.assign(form, {
        project_name: '',
        project_type: '',
        address: '',
        detail: '',
        introduction: '',
        team: '',
        want_role: [],
        want_role_detail: '',
        project_advantage: '',
        financing_needs: '',
        files: [],
        privacy: ''
    })
}

// 关闭前提示
const closeFn = () => {
    ElMessageBox.confirm('还没有提交完成,是否关闭?')
        .then(() => {
            clearData()
            openDrawer.value = false
            drawerConfig.value = {
                size: '70%',
                showTitle: false,
                type: 0
            }
        })
}

const smit = async() => {
    console.log(form)
    console.log(props.flag)
    form.flag = props.flag
  const coores = await saveCooperation(form)
  await refreshProjectList()
  console.log(coores)
  //openDrawer.value = false
  ElMessage({
        message: coores.message,
        type: 'success',
            }) 
            clearData()
            openDrawer.value = false
            drawerConfig.value = {
                size: '70%',
                showTitle: false,
                type: 0
            }     
//    clearData()
//    drawerConfig.value = 0 
}
</script>

<style lang="scss" scoped>
.drawer-box {
    display: flex;
    height: 100%;

    .close {
        position: absolute;
        right: 32px;
        top: 16px;
        width: 36px;
        height: 36px;
    }

    .pic {
        position: relative;
        width: 496px;
        height: 100%;

        .logo {
            position: absolute;
            display: flex;
            flex-direction: column;
            align-items: start;
            top: 84px;
            left: 56px;
            font-size: 32px;
            color: #000;
            font-weight: 800;

            img {
                width: 172px;
                height: 55px;
                background-color: #000;
            }

            .logo-item {
                display: flex;
                justify-content: center;
                align-items: start;
                gap: 8px;

                .sub {
                    display: inline-block;
                    font-size: 16px;
                    color: #fff;
                    padding: 6px 10px;
                    border-radius: 16px;
                    background-image: var(--background-golden);
                }
            }
        }

        &::before {
            content: '';
            position: absolute;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            background-image: url('@/assets/images/发布图2@2x.png');
            background-position: center right;
            background-size: 100% 100%;
            background-repeat: no-repeat;
        }
    }

    .content {
        flex: 1;
        height: 100%;
        overflow: auto;
    }
}
</style>