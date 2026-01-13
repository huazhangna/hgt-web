<template>
  <div class="feedBody">
    <div>
        
        <h4><span class="label-required">*</span>描述内容</h4>
        <div class="descriptionTabs">
            <div class="tab" v-for="(item, index) in tabs" :key="index" :class="{'active':currentIndex==item.val}" @click="choseTab(item.val)">{{item.label}}</div>  
        </div>
        <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
            <el-form-item prop="feedbackContent" ref="contentItem">
                    <TextareaBox style="height: 156px;background-color: #fff;" v-model="form.feedbackContent"
                        :max-len="500"  placeholder="请描述遇到的问题，并写出您的诉求或需要什么帮助（必填）" :error="hasError" @blur="validateForm">
                    </TextareaBox>                  
            </el-form-item>
          
        </el-form>     
    </div>
    <div class="part2">
        <div class="part2_title">
          <h4 style="margin-bottom: 12px;">问题截图</h4>
          <img class="help_icon" src="@/assets/images/意见反馈帮助 icon@2x.png" >
        </div>
         <div class="par2_img">
           <!-- <div class="upload_img">
              <el-upload>
                <div>
                   <img src="@/assets/images/添加照片 icon.png" /> 
                </div>
                <div>上传图片</div>
            </el-upload>                
            </div> -->
            <el-form-item>
                <UploadPic v-model="form.imgUrl" />
            </el-form-item>
            
        </div>
        <div class="footer">
            <button class="cancell" @click="cancel">取消</button>
            <button class="subb" @click="submit">确定</button>
        </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, reactive } from 'vue'
import TextareaBox from '@/components/TextareaBox.vue'
import UploadPic from './UploadPic.vue';
const emit = defineEmits(['form', 'close'])
const form = defineModel()
const currentIndex = ref('')
const isDetailError = ref('111')
const description = ref('')
const formRef = ref()
const contentItem = ref()  // 获取el-form-item的引用

const tabs = ref([
    {
        label:"#功能建议",
        val:"function_suggestion"
    },
    {
        label:"#反馈",
        val:"bug_report-Bug"
    },
    {
        label:"#体验优化",
        val:"experience_optimization"
    },
    {
        label:"#其他",
        val:"other"
    }
])

onMounted(()=>{
    choseTab('function_suggestion')
})

const rules = reactive({
  feedbackContent: [
    { required: true, message: '反馈内容不能为空', trigger: 'blur' }
  ],
  feedbackType: [
    { required: true, message: '反馈类型不能为空', trigger: 'change' }
  ]
//   imgUrl: [
//     { required: true, message: '图片不能为空', trigger: 'change' }
//   ]
})

const validateForm = () => {
    return new Promise((resolve, reject) => {
        if (!formRef.value) {
            reject(new Error('表单引用未找到'))
            return
        }
        formRef.value.validate((valid) => {
            if (valid) {
                resolve(true)
            } else {
                reject(new Error('请完善表单信息'))
            }
        })
    })
}

// 计算是否有错误
const hasError = computed(() => {
    if (!contentItem.value) return false
    // 获取Element Form Item的验证状态
    return contentItem.value.validateState === 'error'
})


const choseTab = (val) => {
    try{
        currentIndex.value = val
        if(form.value){
           form.value.feedbackType = val  
        }
         
    }catch(e){
        console.log(e)
    }

 
}

const cancel = () =>{
    emit('close')
}
const submit = async() => {
    try{
        await validateForm()
        // if(form.value.imgUrl==''){
        //     ElMessage.error('图片不能为空')
        //     return
        // }
        console.log('意见', form)
        if(form.value){
           emit('form', form)   
        }
              
    }catch(e){
        console.log(e)
    }


}

</script>

<style lang="scss" scoped>
.feedBody{
    padding: 22px 25px;
    background-color: #f5f6fa;
    min-height: 100%;
    .label-required {
        color: #f56c6c;
      }
    .descriptionTabs{
        width: 100%;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 8px 0 12px;

        .tab{
            width: 113px;
            height: 20px;
            text-align: center;
            line-height: 20px;
            background: #f2f2f2;
            border-radius: 2px;
            font-size: 14px;
            color: #000000;
        }
        .active{
            background-color: #ffffff;
            color: rgba(181, 133, 66, 0.5);
        }
    }
    :deep(.el-upload) {
        flex-direction: column;
      }
   /* ::v-deep .el-upload{
        flex-direction: column;
    }*/
    .part2{
        margin-top: 24px;

        img.help_icon{
            width: 18px;
            height: 18px;
        }
        .part2_title{
            display: flex;
            align-items: center;

            h4{
                margin-right: 5px;
            }
        }
        .par2_img{
            margin-top: 7px;
            display: flex;
            justify-content: space-between;

            .upload_img{
                display: flex;
                background: rgba(255,255,255,0.50);
                justify-content: center;
                align-items: center;
                width: 131px;
                height: 131px;


            }
        }
    }
    .footer{
        display: flex;
        justify-content: center;
        margin-top: 26px;
        .cancell{
            width: 192px;
            height: 46px;
            margin-right: 24px;
            border: 1px solid #000000;         
            border-radius: 8px;

            &:active, &:hover{
                box-shadow: 2px 2px 2px 0px rgba(0, 0, 0, 0.229);
                opacity: .9;
            }
        }

        .subb{
            width: 192px;
            height: 46px;
            background:  linear-gradient(90deg,#b58542, #dfbd81 100%);
            border-radius: 8px;
            color: #FFFFFF;
            border: none;

            &:hover{
                opacity: .9;
            }

            &:active{
                box-shadow: 2px 2px 2px 0px rgba(0, 0, 0, 0.229);
                opacity: .9;
            }
        }
    }
}

</style>