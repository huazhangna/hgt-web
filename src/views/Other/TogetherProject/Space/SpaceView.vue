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
            <ProjectOverview v-show="step == 1" v-model="form" v-model:step="step" v-model:config="drawerConfig">
            </ProjectOverview>
            <TeamRecruitmentView v-show="step == 2" v-model="form" v-model:step="step"></TeamRecruitmentView>
            <AdvantageView v-show="step == 3" v-model="form" v-model:step="step"></AdvantageView>
            <UploadMoreView v-show="step == 4" v-model="form" v-model:step="step"></UploadMoreView>
            <PublishBrowseView @formDatas="formDatas" v-show="step == 5" v-model="form" v-model:step="step">
            </PublishBrowseView>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, computed, watch } from 'vue';
import ProjectOverview from './components/ProjectOverview.vue';
import TeamRecruitmentView from './components/TeamRecruitmentView.vue';
import AdvantageView from './components/AdvantageView.vue';
import UploadMoreView from './components/UploadMoreView.vue';
import PublishBrowseView from './components/PublishBrowseView.vue';
import { UploadFiles, UploadAvater } from '@/apis/user';
import { uploadLogo } from '@/apis/file'
import { saveSpace } from '@/apis/space';


const openDrawer = defineModel()
const drawerConfig = defineModel('config')

const tipMsgList = ['', '写出你的创业项目概览', '填写下你的团队与招募', '介绍下项目优势和融资需求', '上传更多的项目资料图片']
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
//         if (step.value !== 5) {
//             drawerConfig.value.showTitle = false
//             drawerConfig.value.size = '70%'
//         } else {
//             drawerConfig.value.showTitle = true
//             drawerConfig.value.size = '50%'
//         }
//     }
// })

const form = reactive({
    flag:0,
    project_name: '',
    project_type: '',
    address: '',
    detail: '',
    detail1: '',
    introduction: '',
    team: '',
    want_role: [],
    want_role_detail: '',
    project_advantage: '',
    financing_needs: '',
    files: [],
    logoFile:[],
    logp:"",
    logoName:"",
    privacy: 'public',
    attachment: []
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
        logoFile:[],
        logo:"",
        logoName:"",
        privacy: '',
        attachmentList: []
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
const formDatas = () => {
    //Object.assign(form, e);
    // form = e
    console.log("filesss", form.logoFile.file, form.files.length)
    const uploadPromises = [];
    if(form.files.length != 0){
        const promise = UploadFiles(form.files).then((res)=>{
            console.log("提交上传",res, form.files)
            for(let i=0; i<form.files.data.length; i++){
                form.attachment.push({attachment:res.data[i].url,fileName:res.data[i].fileName})
            }  
            console.log("formm", form)      

        })
        uploadPromises.push(promise);
    }
    if(form.logoFile.file != undefined){
        const promise = uploadLogo(form.logoFile.file).then((ress)=>{
            form.logo = ress.data.url
            form.logoName = form.logoFile.file.name
            console.log("上传logo", ress)
        })
        uploadPromises.push(promise);        
    }

        // 等待所有上传完成后再保存
        Promise.all(uploadPromises).then(() => {
            form.flag = props.flag
         saveSpace(form).then((ress)=>{
            openDrawer.value = false
            ElMessage({
                message: ress.message,
                type: 'success',
            })
            clearData()
            drawerConfig.value = {
                size: '70%',
                showTitle: false,
                type: 0
            } 
            step.value = 0 
            console.log("保存创业空间", ress)
        }).catch((err)=>{
            
        }).catch((err) => {
        // 处理上传失败
        })
    });   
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
            background-image: url('@/assets/images/发布图3@2x.png');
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