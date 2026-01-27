<template>
    <PromptModel v-model="promptModel">
        <template #title>
            <h3 class="tip">账号已在其他终端登录 </h3>
        </template>
        <template #default>
            <div>
               
               <div class="btnBox">
                <div class="btn  close" @click="promptModel = false">
                    <span>取消</span>
                </div>
                <div class="btn suss" @click="submit">
                    <span>确认</span>
                </div>
            </div>
            </div>
            
        </template>
    </PromptModel>
    <div v-if="modelRef==true">
      <LoginModel @getInfo="getInfo" :status="status" v-model="modelRef"></LoginModel>  
    </div>
    
</template>

<script setup>
import { ref } from 'vue'
import PromptModel from '@/components/PromptModel_white.vue'

const promptModel = defineModel()
const modelRef = ref(false) // 登录
const status = ref(0)
const emit = defineEmits(['status'])
const submit = () => {
    status.value = 0
    modelRef.value = true
    promptModel.value = false
    emit("status", status)
}

const getInfo = (e) => {
    console.log(e)
}
</script>

<style lang="scss" scoped>
    .tip {
        width:320px;
        font-size: 24px;
    }
    
    .btnBox {
        margin-top: 32px;
        display: flex;
        justify-content: end;
        align-items: center;
        gap: 16px;
    
        .btn {
            font-weight: 800;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 8px;
            width: 112px;
            height: 46px;
            
            &.close {
                background-color: #fff;
                 border:1px solid #666;
                span {
                    color: #666;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: #666;
                   
                }
            }
    
            &.suss {
                background-color: #f56c6c;
                color: #fff;
            }
        }
    }
</style>