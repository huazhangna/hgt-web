<template>
    <div class="card-box">
        <div class="title">
            <div class="left">
                <h3>附件简历</h3>
                <span>({{form.length}}/3)</span>
            
            </div>
            <img src="@/assets/images/添加 icon@2x.png" alt="" class="add" @click="openNewModal1">
        </div>
   
        <div class="content" v-if="form.length>0">
            <div class="item" v-for="(item, index) in form" :key="index">
                <div class="info-box">
                    <img src="@/assets/images/jpg  icon@2x.png" alt="" class="app">
                    <div class="info">
                        <h3>{{item.fileName}}</h3>
                        <span class="time">更新于{{item.createTime}}</span>
                    </div>
                </div>
                <el-dropdown trigger="click" placement="bottom">
                    <img src="@/assets/images/更多_icon@2x.png" alt="" class="more" />
                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item @click="delItem(item)">删除</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>
            <!-- <div class="item select">
                <div class="info-box">
                    <img src="@/assets/images/jpg  icon@2x.png" alt="" class="app">
                    <div class="info">
                        <h3>我的作品·2025版.jpg</h3>
                        <span class="time">更新于2025-08-12 16:50</span>
                    </div>
                </div>
                <img src="@/assets/images/更多_icon@2x.png" alt="" class="more">
            </div>
            <div class="item">
                <div class="info-box">
                    <img src="@/assets/images/ppt  icon@2x.png" alt="" class="app">
                    <div class="info">
                        <h3>自我介绍·2024版.ppt</h3>
                        <span class="time">更新于2025-08-12 16:50</span>
                    </div>
                </div>
                <img src="@/assets/images/更多_icon@2x.png" alt="" class="more">
            </div> -->
        </div>
        <div class="content" v-else>附件暂未上传</div>
        <PromptModel v-model="openPrompt">
            <template #title>
                <h3 class="tip">温馨提示</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <span class="msg">删除简历后不可恢复，确认删除吗？</span>
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="opePrompt = false">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="confirm">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
            </template>
        </PromptModel>  
    </div>
</template>

<script setup>
import { ref, inject } from 'vue';
import PromptModel from '@/components/PromptModel_white.vue';
import { DelResumeById } from '@/apis/user'

const form = defineModel()
const openPrompt = ref(false)
const openNewModal = inject("openNewModal")
const attachmentId = ref(0)
const emit = defineEmits(['delResume'])
// 点击按钮时，向数组中添加新项，触发弹框渲染
const openNewModal1 = async() => {
    await openNewModal()
};

//删除简历
const delItem = (item) => {
    attachmentId.value = item.id
    console.log('删除历', item)
    openPrompt.value = true
}
const confirm = async() => {
   const res = await DelResumeById(attachmentId.value)
   ElMessage({
                message: res.message,
                type: 'success',
            })
    openPrompt.value = false
    emit('delResume')
}

</script>

<style lang="scss" scoped>
.tip {
    font-size: 24px;
}

.delbox {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-top: 24px;

    span.msg {
        font-size: 18px;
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

                span {
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }

            &.suss {
                background-image: var(--background-golden);
                color: #fff;
            }
        }
    }
}
.card-box {
    min-height: 324px;
    background: #ffffff;
    border-radius: 20px;

    .title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 32px;
        border-radius: 20px 20px 0 0;
        height: 60px;
        background: var(--background-lightGolden);

        .left {
            display: flex;
            align-items: center;

            h3,
            span {
                font-size: 20px;
            }

            span {
                color: #666666;
            }
        }

        img.add {
            width: 20px;
        }
    }

    .content {
        display: flex;
        flex-direction: column;
        padding: 24px 16px;
        gap: 24px;

        .item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 9px 16px;
            border-radius: 8px;

            &.select {
                background-color: #f2f2f2;
            }

            .info-box {
                display: flex;
                align-items: end;
                gap: 8px;

                img.app {
                    width: 40px;
                    height: 40px;
                }

                .info {
                    h3 {
                        font-size: 16px;
                    }

                    span.time {
                        font-size: 14px;
                    }
                }
            }

            img.more {
                width: 20px;
                height: 20px;
            }
        }
    }
}
</style>