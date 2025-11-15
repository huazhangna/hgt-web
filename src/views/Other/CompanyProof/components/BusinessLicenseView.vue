<template>
    <div class="base-box">
        <div class="content">
            <div class="progress-box">
                <h3>上传营业执照 {{ step }}/2</h3>
                <div class="progress-bar">
                    <div class="fill" :style="{ width: (step / 3) * 100 + '%' }"></div>
                </div>
            </div>
            <el-form-item class="column-box">
                <el-upload class="upload-box businessCard-update" :limit="1" drag action="#"
                    @change="handleAvatarChange($event)" :show-file-list="false" :auto-upload="false">
                    <template #default>
                        <div v-show="!isActive" class="upBtn"><img src="@/assets/images/上传icon@2x.png">上传照片</div>
                        <img class="temp" :src="businessCardTemp">
                    </template>
                </el-upload>
            </el-form-item>
        </div>
        <div class="btn-box">
            <!-- <div class="goldenBorder beforBtn" @click="step = 1">
                <span>上一步</span>
            </div> -->
            <div :class="{ subBtn: true, isActive: isActive }" @click="next">
                <span>下一步</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import businessTemp from '@/assets/images/营业执照 icon@2x.png'
import { ElMessage } from 'element-plus'

const form = defineModel()
const step = defineModel('step')
const businessCardTemp = ref(businessTemp)

const isActive = computed(() => {
    return businessCardTemp.value !== businessTemp
})
const handleAvatarChange = (file, index) => {
    if (file.raw) {
        const reader = new FileReader()
        reader.onload = (e) => {
            businessCardTemp.value = e.target.result
        }
        reader.readAsDataURL(file.raw)
    }
}


const next = async () => {
    if (!isActive.value) return
    // 进行上传校验操作



    step.value = 2
}
</script>

<style lang="scss" scoped>
.upload-box.businessCard-update {
    position: relative;

    .temp {
        width: 110%;
    }

    .upBtn {
        display: flex;
        align-items: center;
        gap: 2px;
        position: absolute;
        top: 40%;
        left: 40%;
        transform: (-50%, -50%);
        padding: 8px 24px;
        color: #fff;
        border-radius: 28px;
        background-image: var(--background-golden);
        opacity: .9;

        img {
            width: 18px;
        }
    }

    &:hover {
        .upBtn {
            opacity: 1;
        }
    }
}

.base-box {
    padding: 56px 63px 0 64px;
    height: 100%;

    .content {
        height: calc(425px - 56px);

        .progress-box {
            h3 {
                font-size: 22px;
                margin-bottom: 8px;
            }

            .progress-bar {
                height: 8px;
                border-radius: 34px;

                .fill {
                    width: 30%;
                    height: 100%;
                    border-radius: 34px;
                    background-image: var(--background-golden);
                }
            }
        }

        .column-box {
            display: flex;
            flex-direction: column;
            margin-top: 32px;
            gap: 32px;

            .title {
                margin-bottom: 10px;

                h3 {
                    font-size: 20px;
                }

                span {
                    font-size: 14px;
                }
            }

            .column-item {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .option-item {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;

                    .item {
                        flex: 1;
                        position: relative;
                        display: flex;
                        flex-direction: row;
                        justify-content: center;
                        align-items: center;
                        height: 52px;

                        .inputCtx {
                            padding-left: 50px;
                        }

                        .ipnt-title {
                            position: absolute;
                            display: flex;
                            justify-content: start;
                            padding-left: 5%;
                            align-items: center;
                            width: 130px;
                            height: 100%;
                            top: 50%;
                            left: 0;
                            font-size: 16px;
                            transform: translateY(-50%);
                            z-index: 999;
                        }
                    }
                }
            }
        }

    }

    .btn-box {
        display: flex;
        width: 100%;
        gap: 24px;
        justify-content: space-between;

        .beforBtn {
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 16px;
            width: 143px;
            height: 46px;
            border-radius: 8px;

            span {
                font-size: 16px;
                color: transparent;
                background-image: var(--background-golden);
                background-clip: text;
                -webkit-background-clip: text;
            }
        }

        .subBtn {
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 46px;
            background-color: #666666;
            border-radius: 8px;
            cursor: not-allowed;

            &.isActive {
                background-image: var(--background-golden);
                cursor: pointer;

                &:hover {
                    opacity: 0.9;
                    transform: translateY(-1px);
                }

                &:active {
                    transform: translateY(0);
                }
            }

            span {
                font-size: 16px;
                color: #fff;
            }
        }
    }
}
</style>