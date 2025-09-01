<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>实名认证</h3>
                <div class="change" @click="step = 0">
                    <img src="@/assets/images/切换 icon@2x.png">
                    <span>身份证不在，切换为手动输入</span>
                </div>
            </div>
            <div class="column-box">
                <div class="title">
                    <h3>请填写您的真实身份信息</h3>
                    <span>我们将严格保密您的身份信息，仅用于核实身份</span>
                </div>
                <div class="column-item idcardItem">
                    <el-upload class="upload-box idcard-update" :limit="1" drag action="#"
                        @change="handleAvatarChange($event, 0)" :show-file-list="false" :auto-upload="false">
                        <template #default>
                            <img class="temp" :src="idcardTemp[0]">
                        </template>
                    </el-upload>
                    <el-upload class="upload-box idcard-update" :limit="1" drag action="#"
                        @change="handleAvatarChange($event, 1)" :show-file-list="false" :auto-upload="false">
                        <template #default>
                            <img class="temp" :src="idcardTemp[1]">
                        </template>
                    </el-upload>
                </div>
                <div class="column-item">
                    <div class="option-item">
                        <div :class="{ subBtn: true, isOver: isOver }" @click="handleSubmit">确定</div>
                        <div class="readme">
                            <input type="checkbox" v-model="isAgreed">
                            <span class="text">已阅读并同意<span class="tip">《职场35+实名认证服务协议》</span></span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="moreBox">
                <span>实名认证后更快被联系，您将获得以下权益</span>
                <div class="moreList">
                    <div class="moreItem">
                        <img src="@/assets/images/极速审核  icon@2x.png" alt="">
                        <span>极速审核</span>
                    </div>
                    <div class="moreItem">
                        <img src="@/assets/images/专属客服 icon@2x.png" alt="">
                        <span>专属客服</span>
                    </div>
                    <div class="moreItem">
                        <img src="@/assets/images/快速发布 icon@2x.png" alt="">
                        <span>快速发布</span>
                    </div>
                    <div class="moreItem">
                        <img src="@/assets/images/高亮标识 icon@2x.png" alt="">
                        <span>高亮标识</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import idcard_temp_1 from '@/assets/images/身份证正面.png'
import idcard_temp_2 from '@/assets/images/身份证背面.png'

const step = defineModel('step')
const isAgreed = ref(false)
const isOver = ref(false)
const idcardTemp = ref([idcard_temp_1, idcard_temp_2])

const emit = defineEmits(['submit'])
const handleAvatarChange = (file, index) => {
    if (file.raw) {
        const reader = new FileReader()
        reader.onload = (e) => {
            idcardTemp.value[index] = e.target.result
        }
        reader.readAsDataURL(file.raw)
    }
}
const next = async () => {
    emit('submit')
}
</script>

<style lang="scss" scoped>
.idcardItem {
    img.temp {
        transform: scale(1.1);
        width: 100%
    }
}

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
        width: 60%;

        .step-box {
            display: flex;
            user-select: none;
            flex-direction: row;
            align-items: center;
            gap: 8px;

            h3 {
                font-size: 24px;
            }

            div.change {
                display: flex;
                align-items: center;
                gap: 5px;
                padding: 8px 24px;
                border-radius: 39px;
                background-image: var(--background-lightGolden2);

                img {
                    width: 16px;
                    height: 16px;
                }

                span {
                    font-size: 16px;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }

        .column-box {
            display: flex;
            flex-direction: column;
            margin-top: 76px;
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

                &.idcardItem {
                    flex-direction: row;
                    gap: 40px;
                    justify-content: space-between;
                }

                .title {
                    font-size: 18px;
                    color: #666666;
                }

                .option-item {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;

                    .subBtn {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        background-color: #666666;
                        border-radius: 8px;
                        width: 100%;
                        height: 46px;
                        color: #fff;
                        cursor: not-allowed;
                        transition: all 0.3s ease;

                        &.isOver {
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
                    }

                    .readme {
                        display: flex;
                        justify-content: start;
                        align-items: center;
                        gap: 8px;


                        input[type="checkbox"] {
                            appearance: none;
                            /* 隐藏默认样式 */
                            -webkit-appearance: none;
                            background-position: center center;
                            width: 16px;
                            height: 16px;
                            border: 2px solid #ccc;
                            /* border-radius: 4px; */
                            cursor: pointer;
                            transition: all 0.2s;
                        }

                        input[type="checkbox"]:checked {
                            border-color: transparent;
                            background-image: url(@/assets/images/单选-选择@2x.png);
                            background-position: center center;
                            background-size: 150% 150%;
                            background-repeat: no-repeat;
                        }

                        input[type="checkbox"]:checked::after {
                            content: "✓";
                            color: white;
                            position: absolute;
                            left: 4px;
                            top: 0;
                            font-size: 14px;
                        }

                        .text {
                            font-size: 14px;
                            color: #666666;

                            span.tip {
                                color: #000;
                                cursor: pointer;

                                &:hover {
                                    text-decoration: underline;
                                }
                            }
                        }
                    }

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

        .moreBox {
            display: flex;
            flex-direction: column;
            margin-top: 110px;
            gap: 16px;

            span {
                font-size: 14px;
                color: #666666;
            }

            .moreList {
                display: flex;
                justify-content: space-between;

                .moreItem {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;

                    img {
                        width: 32px;
                        height: 32px;
                    }

                    span {
                        color: #000;
                    }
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
