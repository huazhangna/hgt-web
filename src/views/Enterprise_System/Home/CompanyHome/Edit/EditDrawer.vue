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
import { ElMessage, ElMessageBox } from 'element-plus'
const openDrawer = defineModel()

// 定义事件
const emit = defineEmits(['success'])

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
  let logoUrl = null; // 保存 logo URL，用于后续过滤相册
  
  console.log("eee",e, e.value.logo, e.value.logo?.file)
  
  // 1. 处理 logo - 优先使用 serverUrl（已在 UploadLogoView 中上传）
  // 注意：UploadLogoView 中已经上传了文件，所以这里只需要提取 URL，不需要重复上传
  if (e.value.logo && e.value.logo !== '') {
    // 优先检查 serverUrl（已在 UploadLogoView 中上传并保存）
    if (e.value.logo.serverUrl && typeof e.value.logo.serverUrl === 'string') {
      logoUrl = e.value.logo.serverUrl;
      form.logo = logoUrl; // 直接保存为 URL 字符串
      console.log('使用已上传的 logo URL:', logoUrl);
    } 
    // 如果已经是 URL 字符串，直接使用
    else if (typeof e.value.logo === 'string' && e.value.logo !== '') {
      logoUrl = e.value.logo;
      form.logo = logoUrl;
      console.log('使用字符串类型的 logo URL:', logoUrl);
    } 
    // 如果 logo 对象中有 path 属性且是 HTTP URL，使用 path
    else if (e.value.logo?.path && typeof e.value.logo.path === 'string' && e.value.logo.path.startsWith('http')) {
      logoUrl = e.value.logo.path;
      form.logo = logoUrl;
      console.log('使用 path 属性的 logo URL:', logoUrl);
    }
    // 如果以上都没有，但有 file 属性，说明 UploadLogoView 中上传失败，需要在这里上传（备用逻辑）
    else if (e.value.logo.file && typeof e.value.logo.file === 'object') {
      console.warn('Logo 未在 UploadLogoView 中上传，在提交时上传（备用逻辑）');
      const logoPromise = uploadFile(e.value.logo.file,'logo').then(res => {
        // 获取 logo URL（处理不同的响应格式）
        if (Array.isArray(res.data) && res.data.length > 0) {
          logoUrl = res.data[0].url || res.data[0].fileUrl || res.data[0];
        } else if (res.data?.url) {
          logoUrl = res.data.url;
        } else if (typeof res.data === 'string') {
          logoUrl = res.data;
        }
        // 确保 logoUrl 是字符串
        if (logoUrl) {
          form.logo = String(logoUrl);
          console.log('备用上传成功，logo URL:', logoUrl);
        }
      });
      uploadPromises.push(logoPromise);
    } else {
      console.warn('无法提取 logo URL，logo 对象:', e.value.logo);
    }
  }

  // 2. 处理相册多图上传（多个文件）
  if (e.value.album && e.value.album.length > 0) {
    let arr =[]
    for(let i = 0; i < e.value.album.length; i++){
        if (e.value.album[i].file) {
          arr.push(e.value.album[i].file)
        }
    }
    if (arr.length > 0) {
      const albumPromise = uploadFile(arr, 'public').then(rres => {
        // 清空原有的相册数组
        form.albumArr = [];
        rres.data.forEach(item => {
          const url = item.url || item.fileUrl || item;
          // 确保不会将 logo URL 添加到相册中
          if (url && url !== logoUrl && !url.includes('/logos/')) {
            form.albumArr.push(url);
          }
        });
      });
      uploadPromises.push(albumPromise);
    }
  }

  // 3. 等待所有上传任务完成后，执行保存操作
  await Promise.all(uploadPromises);
  
  // 确保 form.logo 是字符串类型的 URL
  if (form.logo && typeof form.logo !== 'string') {
    // 如果 form.logo 是对象，尝试提取 URL
    if (form.logo.path && form.logo.path.startsWith('http')) {
      form.logo = form.logo.path;
    } else if (form.logo.serverUrl) {
      form.logo = form.logo.serverUrl;
    } else if (logoUrl) {
      form.logo = logoUrl;
    } else {
      form.logo = '';
    }
  }
  
  // 更新 logoUrl 变量（用于后续过滤）
  if (form.logo && typeof form.logo === 'string') {
    logoUrl = form.logo;
  }
  
  // 4. 最终过滤：确保相册中不包含 logo URL
  if (logoUrl && form.albumArr && form.albumArr.length > 0) {
    form.albumArr = form.albumArr.filter(url => {
      // 过滤掉 logo URL 和 logos 目录下的图片
      return url !== logoUrl && !url.includes('/logos/');
    });
  }
  
  console.log('提交前的 form.logo:', form.logo, 'logoUrl:', logoUrl);
  const res = await saveCompanyInfo(form);
  console.log('最终保存结果', res);
  
  if (res.code === 200 || res.id) {
    ElMessage({
      message: res.message || '保存成功',
      type: 'success',
    })
    openDrawer.value = false
    // 触发成功事件，通知父组件刷新数据
    emit('success')
  } else {
    ElMessage({
      message: res.message || '保存失败，请稍后重试',
      type: 'error',
    })
  }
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