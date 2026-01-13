<template>
  <el-drawer class="roundedDrawer" size="30%"  v-model="openDrawer">
    <template #title>
      <h3 style="padding: 10px 32px;border-bottom: 1px solid #666666;">意见反馈</h3>
      
  </template>
  <template #default>
    <Prompt></Prompt>
    <FeedBody v-model="form" @form="forms" @close="close"></FeedBody>
  </template>
  </el-drawer>
</template>

<script setup>
  import {reactive} from 'vue'
import Prompt from './components/prompt.vue'
import FeedBody from './components/feedBody.vue'
import {  uploadFile } from '@/apis/file'
import {  subFeedbackAPI } from '@/apis/feedback'
const openDrawer = defineModel()
const form = reactive({
    feedbackContent:"",
    imgUrl:[],  
    imgUrlArr:[],
    feedbackImages:'' ,
    feedbackType:''
})
const refresh = ()  => {
    form.feedbackContent = '',
    form.imgUrl = [],
    form.imgUrlArr = [],
    form.feedbackImages='',
    form.feedbackType = 'function_suggestion'
}

//取消
const close = () => {
  openDrawer.value = false
  refresh()
}

const forms = () => {
  try{
    console.log('fe', form)
    
    if(form.imgUrl.length > 0){
      let arr =[]
      for(let i = 0; i < form.imgUrl.length; i++){
          arr.push(form.imgUrl[i].file)
      }  
        uploadFile(arr, 'public').then(rres => {
      rres.data.forEach(item => {
        form.imgUrlArr.push(item.url); // 逐个保存相册图片地址
      });
      form.imgUrlArr.forEach((item, index)=>{
        form.feedbackImages+= item + ','
      })
      subFeedbackAPI(form).then((res)=>{
        console.log('11',res)
        ElMessage({
                message: res.message,
                type: 'success',
            })
            if(res.code==200){
              openDrawer.value = false
              refresh()
            }

      }).catch((err)=>{
        
      })
      console.log('frrm', e)
    })
      
    }else{
      subFeedbackAPI(form).then((res)=>{
        console.log('11',res)
        ElMessage({
                message: res.message,
                type: 'success',
            })
            if(res.code==200){
              openDrawer.value = false
              refresh()
            }

      }).catch((err)=>{
        
      })
      console.log('frrm', e)
    }    
  }catch(error){
    console.log(error)
  }

}
</script>

<style>

</style>