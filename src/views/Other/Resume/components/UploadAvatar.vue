<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>上传头像 6/6</h3>
                <div class="line-box">
                    <span style="width: 100%"></span>
                </div>
            </div>
            <div class="column-box">
                <el-upload @before-upload="beforeAvatarUpload" @change="handleAvatarChange"
                    class="upload-box avatar-update" :limit="1" drag action="#" :accept="acceptTypes"
                    :show-file-list="false" :auto-upload="false" ref="uploadRef">
                    <template #default>
                        <div class="picBox">
                            <div class="upload-tip" v-if="!form.avatar">
                                <img class="temp" src="@/assets/images/上传照片.png">
                                <span class="none-tip">上传头像</span>
                            </div>
                            <img v-else :src="form.avatar">
                        </div>
                    </template>
                </el-upload>
                <span class="tip">点击上传头像，从电脑相册中选择一张求职头像或者从下方选择默认头像</span>
                <div class="defaultAvatar-box">
                    <div class="item">
                        <img style="width:92px; height:92px; border-radius: 50%;" :src="form.avatar" >
                    </div>
                    <div class="item"></div>
                    <div class="item"></div>
                    <div class="item"></div>
                </div>
            </div>
            <div class="submit-box">
                <div class="btn" @click="step = 6">上一步</div>
                <div class="btn next" @click="submit">完成</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { UploadAvater } from '@/apis/user'
const form = defineModel()
const step = defineModel('step')
const emit = defineEmits(['sumit'])
const avatarPath = ref(null)
const uploadRef = ref(null)

// 接受的文件类型
const acceptTypes = ref('image/jpeg,image/png,image/gif,image/webp')

// 处理文件选择变化
const handleAvatarChange = (file) => {
    console.log("ffile", file)
   
    if (file.raw) {
        // 将文件转换为 Data URL 用于预览
        const reader = new FileReader()
        reader.onload = (e) => {
        //    form.value.avatar = e.target.result
            UploadAvater(file.raw).then((res)=>{
                console.log("头",res)
                if(res.code==200){
                    console.log("1111", form)
                    form.value.avatar = res.data[0].url
                    ElMessage({
                        message: res.message,
                        type: 'success',
                    })
                }
                console.log("头像上传", res, form)
            }).catch((err)=>{
                
            })
        }
        reader.readAsDataURL(file.raw)
        setTimeout(() => {
            if (uploadRef.value) {
                uploadRef.value.clearFiles()
            }
        }, 100)
    }
}

// 上传前的验证
const beforeAvatarUpload = (file) => {
    const isImage = file.type.startsWith('image/')
    const isLt2M = file.size / 1024 / 1024 < 2

    if (!isImage) {
        ElMessage.error('只能上传图片文件!')
        return false
    }
    if (!isLt2M) {
        ElMessage.error('图片大小不能超过 2MB!')
        return false
    }
    return true
}

const submit = async () => {
    // 创建 FormData 并添加文件
    const formData = new FormData()

    // 如果你需要上传文件，可以从 el-upload 组件获取文件
    // 这里假设你已经通过其他方式获取了文件

    // emit('sumit', formData)
    emit('sumit', form)
}
</script>

<style lang="scss" scoped>
.infomation-box {
    display: flex;
    height: 100%;
    padding-top: 12%;
    flex-direction: column;
    align-items: center;

    .content {
        display: flex;
        flex-direction: column;
        gap: 32px;
        width: 70%;
        min-width: 496px;

        .step-box {
            display: flex;
            flex-direction: column;
            align-items: start;
            gap: 8px;

            h3 {
                font-size: 24px;
            }

            .line-box {
                height: 8px;
                width: 100%;

                span {
                    display: flex;
                    height: 100%;
                    background-image: var(--background-golden);
                    border-radius: 34px;
                }
            }
        }

        .column-box {
            display: flex;
            flex-direction: column;
            box-sizing: border-box;
            align-items: center;
            padding-top: 80px;
            min-height: 580px;
            gap: 32px;

            .picBox {
                display: flex;
                justify-content: center;
                align-items: center;

                border-radius: 50%;
                width: 200px;
                height: 180px;
                transform: scale(1.1);

                .upload-tip {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;

                    span.none-tip {
                        color: #fff;
                        font-size: 20px;
                    }

                    img.temp {
                        width: 69px;
                        height: 68px;
                    }
                }

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            }

            span.tip {
                text-align: center;
                padding: 0 14%;
                color: #666666;
            }

            .defaultAvatar-box {
                display: flex;
                width: 100%;
                margin-top: 56px;
                gap: 24px;
                justify-content: center;

                .item {
                    width: 94px;
                    height: 94px;
                    border-radius: 50%;
                    background-color: #666666;
                }
            }
        }

        .submit-box {
            user-select: none;
            display: flex;
            margin-top: 24px;
            justify-content: end;
            gap: 24px;
            height: 41px;

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100%;
                width: 150px;
                font-size: 18px;
                border-radius: 8px;
                border: 1px solid #000000;

                &.next {
                    color: #fff;
                    border: none;
                    background-image: var(--background-golden);
                }
            }
        }
    }
}

// 添加错误样式
:deep(.el-form-item__error) {
    color: #ff4d4f;
    font-size: 12px;
    margin-top: 4px;
}

:deep(.el-input.dark .el-input__inner) {
    &::placeholder {
        color: #999;
    }

    &:focus {
        border-color: #409eff;
    }
}

:deep(.el-input.dark.is-error .el-input__inner) {
    border-color: #ff4d4f;
}
</style>
