<template>
  <div class="feedBody">
    <div>
        <h4>描述内容</h4>
        <div class="descriptionTabs">
            <div class="tab" v-for="(item, index) in tabs" :key="index" :class="{'active':currentIndex==index}" @click="currentIndex=index">{{item.label}}</div>  
        </div>
        <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
            <TextareaBox style="height: 156px;background-color: #fff;" v-model="form.description"
                :max-len="500"  placeholder="请描述遇到的问题，并写出您的诉求或需要什么帮助（必填）" :error="isDetailError" @blur="validateForm">
            </TextareaBox>            
        </el-form>     
    </div>
    <div class="part2">
        <div class="part2_title">
          <h4>问题截图</h4>
          <img class="help_icon" src="@/assets/images/意见反馈帮助 icon@2x.png" >
        </div>
        <div class="par2_img">
            <div class="upload_img">
              <el-upload>
                <div>
                   <img src="@/assets/images/添加照片 icon.png" /> 
                </div>
                <div>上传图片</div>
            </el-upload>                
            </div>
          
        </div>
        <div class="footer">
            <button class="cancell">取消</button>
            <button class="subb">确定</button>
        </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TextareaBox from '@/components/TextareaBox.vue'
const currentIndex = ref(0)
const description = ref('')
const formRef = ref()
const form = ref({
    description:""  
})
const tabs = ref([
    {
        label:"#招聘效率慢",
        value:"#招聘效率慢"
    },
    {
        label:"#使用体验差",
        value:"#使用体验差"
    },
    {
        label:"#平台BUG",
        value:"#平台BUG"
    },
    {
        label:"#平台难用",
        value:"#平台难用"
    },
    {
        label:"#使用报错",
        value:"#使用报错"
    }
])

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

const next = async () => {
    try {
        await validateForm()
        step.value = 4
    } catch (error) {
        console.error('表单验证失败:', error.message)
        ElMessage.error(error.message)
    }
}
</script>

<style lang="scss" scoped>
.feedBody{
    padding: 22px 25px;
    background-color: #f5f6fa;
    min-height: 100%;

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
    ::v-deep .el-upload{
        flex-direction: column;
    }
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
        justify-content: flex-end;
        margin-top: 26px;
        .cancell{
            width: 192px;
            height: 46px;
            margin-right: 24px;
            border: 1px solid #000000;
            border-radius: 8px;
        }

        .subb{
            width: 192px;
            height: 46px;
            background:  linear-gradient(90deg,#b58542, #dfbd81 100%);
            border-radius: 8px;
            color: #FFFFFF;
            border: none;
        }
    }
}

</style>