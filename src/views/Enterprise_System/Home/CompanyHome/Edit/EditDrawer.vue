<template>
    <el-drawer v-model="openDrawer" :close-on-click-modal="false" size="67%" class="roundedDrawer removeTitle">
        <template #default>
            <div class="drawer-box">
                <div class="left">
                    <div class="title">
                        <img src="@/assets/images/和光通 icon@2x.png" alt="" class="logo-icon">
                        <h3>填写后将展示在</h3>
                    </div>
                </div>
                <div class="right">
                    <WorkingHoursView v-show="step == 2" v-model="form" v-model:step="step" />
                    <CorporateBenefitsView v-show="step == 4" v-model="form" v-model:step="step" />
                    <DevelopmentStageView v-show="step == 3" v-model="form" v-model:step="step" />
                    <CompanyInfoView v-show="step == 1" v-model="form" v-model:step="step" />
                    <TalentDevelopmentView v-show="step == 5" v-model="form" v-model:step="step" />
                    <UploadLogoView v-show="step == 6" v-model="form" v-model:step="step" />
                    <UploadAlbumView v-show="step == 7" @submit="submit" v-model="form" v-model:step="step" />
                    <!-- <CompanyReviewView v-show="step == 8" v-model="form" v-model:step="step" /> -->
                    <!-- <ProductInfoView v-show="step == 9" v-model="form" v-model:step="step" @submit="submit" /> -->
                </div>
            </div>
            <img src="@/assets/images/close_7@2x.png" class="del-icon" @click="closeDrawer" />
        </template>
    </el-drawer>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import WorkingHoursView from './components/WorkingHoursView.vue';
import CorporateBenefitsView from './components/CorporateBenefitsView.vue';
import DevelopmentStageView from './components/DevelopmentStageView.vue';
import CompanyInfoView from './components/CompanyInfoView.vue';
import TalentDevelopmentView from './components/TalentDevelopmentView.vue';
import UploadLogoView from './components/UploadLogoView.vue';
import UploadAlbumView from './components/UploadAlbumView.vue';
import CompanyReviewView from './components/CompanyReviewView.vue';
import ProductInfoView from './components/ProductInfoView.vue';
import { uploadLogo, uploadFile } from '@/apis/file'
import { UploadFiles } from '@/apis/user'
import { saveCompanyInfo } from '@/apis/company'
const openDrawer = defineModel()

const step = defineModel('step', { default: 1 })

// 提交表单的数据 - 注意数据回显
const form = reactive({
    workTime:'',
    workTimeStart: '',
    workTimeEnd: '',
    overtimeStatus: '',
    restTime: '',
    companyIndustry:'',
    companyBenefitsArr:[], // 企业福利
    treatment: [], // 企业福利
    developmentStage: '',
    description: '',
    companyIndustry:"", // 公司行业
    upSystem: '', // 晋升制度
    incentives: [], // 人才激励
    incentive: [], // 人才激励
    cultivate: [], // 能力培养
    moreInfo: '', // 更多信息
    logo:'',
    logoUrl:'',
    logoName:'',
    album: [], // 相册
    albumArr: [], // 相册
    review: '' // 点评
})

// 用于数据回显
onMounted(() => {

})

// 用于最后的数据提交
const submit = async (e) => {
  const uploadPromises = []; // 存储所有文件上传的 Promise
    console.log("eee",e, e.value.logo, e.value.logo.file)
  // 1. 处理 logo 上传（单个文件）
  if (e.value.logo !== '') {
    const logoPromise = uploadFile(e.value.logo.file,'logo').then(res => {
      form.logo = res.data.url; // 保存 logo 地址
    });
    uploadPromises.push(logoPromise);
  }

  // 2. 处理相册多图上传（多个文件）
  if (e.value.album.length > 0) {
    let arr =[]
    for(let i = 0; i < e.value.album.length; i++){
        arr.push(e.value.album[i].file)
    }
    const albumPromise = uploadFile(arr, 'public').then(rres => {
      rres.data.forEach(item => {
        form.albumArr.push(item.url); // 逐个保存相册图片地址
      });
    });
    uploadPromises.push(albumPromise);
  }

  // 3. 等待所有上传任务完成后，执行保存操作
  await Promise.all(uploadPromises);
  const res = await saveCompanyInfo(form);
  console.log('最终保存结果', res);
  ElMessage({
        message: res.message,
        type: 'success',
    })
    openDrawer.value = false
};
// const submit = async(e) => {
//     console.log("eee",e, e.value.logo)
//     if(e.value.logo.file != undefined){
//         const res = await uploadLogo(e.value.logo.file)
//         form.logo = res.data.url
//         console.log("logo",res)
//     }
//     if(e.value.album.length>0){
//         const rres = await UploadFiles(e.value.album)
//         console.log("多图片", rres)
//         for(let i = 0; i < rres.data.length; i++){
//             form.albumArr.push(rres.data[i].url)
//         }
        
//      }
//     const res = await saveCompanyInfo(form)
//     console.log('ress', res)
// }

// 关闭弹出层
const closeDrawer = () => {
    ElMessageBox({
        title: '提示',
        showCancelButton: true,
        message: '还没有编辑完成,确定要退出吗?'
    }).then(() => {
        openDrawer.value = false
    })
}
</script>

<style lang="scss" scoped>
img.del-icon {
    position: absolute;
    top: 16px;
    right: 32px;
    width: 36px;
    height: 36px;
}

.drawer-box {
    position: relative;
    display: flex;
    height: 100%;

    .left {
        position: relative;
        flex-shrink: 0;
        width: 496px;
        height: 100%;
        background-image: url('@/assets/images/暂替图 后期更换.png');
        background-position: center center;
        background-size: contain;

        .title {
            position: absolute;
            top: 100px;
            left: 56px;

            img.logo-icon {
                width: 121px;
                height: 38px;
            }

            h3 {
                font-size: 24px;
            }
        }
    }

    .right {
        margin-top: 76px;
        flex-shrink: 0;
        flex: 1;
        height: calc(100% - 76px);
        overflow: auto;
    }
}
</style>