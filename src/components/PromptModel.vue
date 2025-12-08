<template>
    <div v-if="modelValue" class="modal-overlay"  @click="closeModal">
    
        <div class="modal-container" :class="{ notPadding: notPadding }" :style="{top:Top + '%', left: Left+'%'}" @click.stop>
            <div class="title">
                <slot name="title">
                    <div></div>
                </slot>
                <div class="close-btn" @click="closeModal">
                    <slot name="close-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" />
                        </svg>
                    </slot>
                </div>
            </div>
            <div class="model-content">
                <slot></slot>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, inject } from 'vue';
const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    },
    notPadding: {
        type: Boolean,
        default: false
    },
    positionModel:{
        type:Number,
        default:-1
    }
})
console.log("positionModel", props.positionModel)
const Top = ref(0)
const Left = ref(0)
if(props.positionModel==0){
    Top.value = 45
    Left.value=35
}
if(props.positionModel==1){
    Top.value = 40
    Left.value=85
}
// if(props.positionModel==1){
//     Top.value = 85
//     Left.value=70
// }
if(props.positionModel==2){
    Top.value = 30
    Left.value=20
}
if(props.positionModel==3){
    Top.value = 80
    Left.value=40
}
if(props.positionModel==4){
    Top.value = 40
    Left.value=46
}
if(props.positionModel==5){
    Top.value = 45
    Left.value=35
}
const emit = defineEmits(['update:modelValue'])
const closeModal = () => {
    emit('update:modelValue', false)
}



</script>

<style scoped>
/* 遮罩层样式 */
.modal-overlay {
    position: absolute;
    box-sizing: border-box;
    padding: 15%;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
 /* background-color: rgba(0, 0, 0, 0.5);*/
    display: flex;
    justify-content: center;
    align-items: start;
    z-index: 1000;
}

/* 模态框容器 */
.modal-container {
   position: relative;
    background-color: #fff;
   /* background-image: linear-gradient(180deg, #f4e6c1 0%, #ffffff 100px);*/
    /*top: 270px;
    left: 506px;*/
    transform: translate(-50%, -50%);
    border-radius: 20px;
    padding: 32px;
    min-width: 448px;
  /*  max-width: 80%;*/
    min-height: 222px;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

}

.modal-container.notPadding {
    padding: 0;
}

.modal-container .title {
    display: flex;
    justify-content: space-between;
    align-items: start;
}

/* 关闭按钮 */
.close-btn {
    position: absolute;
    top: 32px;
    right: 32px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    color: #000;
    transition: color 0.2s;
}

.close-btn:hover {
    color: #333;
}

/* 内容区域 */
.model-content {
    margin-top: 16px;
}
</style>
