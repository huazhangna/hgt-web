<template>
    <div class="edit-box">
        <div class="edit-content">
            <div class="progress-box">
                <div class="progress-title">
                    公司相册 {{ step }}/7
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: step / 7 * 100 + '%' }"></div>
                </div>
            </div>
            <div class="why-tip">
                <div class="sub">上传公司相册有什么用?</div>
                <div class="text">丰富的公司宣传视频、环境图片、团建活动图片等可以加深人才对公司的印象;完整的公司环境视频增强牛人沉漫感，有效吸引人才。(视频最多可上传5个视频，图片最多可上传20张)
                </div>
            </div>
            <el-form ref="formRef" :model="form" :rules="rules" class="edit-list">
                <div class="edit-item">
                    <div class="item one">
                        <el-form-item prop="album">
                            <UploadPic v-model="form.album" />
                        </el-form-item>
                    </div>
                </div>
                <span style="font-size: 14px;color: #666666;">上传注意事项</span>
            </el-form>
        </div>
        <div class="btn-box">
            <!-- <div class="btn" @click="step = 8">跳过</div> -->
            <div class="btn befor" @click="step = 6">上一步</div>
            <div class="btn next" @click="next">完成</div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import UploadPic from './UploadPic.vue';
const step = defineModel('step')
const form = defineModel()
const emit = defineEmits(['submit'])
const rules = reactive({})
const formRef = ref(null)

// 表单校验函数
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
    await validateForm()
    console.log('foom', form)
    emit('submit', form)
  //  step.value = 8
}
</script>

<style lang="scss" scoped>
.edit-box {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    padding: 0 78px;
    padding-bottom: 24px;

    .btn-box {
        display: flex;
        justify-content: end;
        flex-shrink: 0;
        height: 41px;
        gap: 24px;

        .btn {
            height: 100%;
            padding: 8px 48px;
            font-size: 18px;
            border: 1px solid #000000;
            border-radius: 8px;

            &.befor {
                border: none;
                background: #f2f2f2;
            }

            &.next {
                color: #fff;
                border: none;
                background-image: var(--background-golden);
            }
        }
    }

    .edit-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        padding-bottom: 24px;
        overflow: auto;

        .progress-box {
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            margin-right: 10px;
            gap: 8px;

            .progress-title {
                font-size: 24px;
                font-weight: 800;
            }

            .progress-bar {
                height: 8px;
                border-radius: 34px;
                background-color: #f5f5f5;

                .progress-fill {
                    height: 100%;
                    width: 0;
                    border-radius: 34px;
                    background-image: var(--background-golden);
                }
            }
        }

        .why-tip {
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
            margin-right: 10px;
            gap: 8px;
            margin-top: 16px;
            margin-bottom: 24px;
            background: #f2f2f2;
            border-radius: 8px;
            padding: 24px;

            .sub {
                font-size: 14px;
            }

            .text {
                font-size: 14px;
                color: #666666;
            }
        }

        .edit-list {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 4px;
            overflow: auto;
            padding-right: 10px;

            .edit-item {
                flex-shrink: 0;
                display: flex;
                flex-direction: column;
                gap: 8px;

                .edit-tip {
                    font-size: 18px;
                    color: #666666;
                }

                .item {
                    width: 100%;
                }
            }
        }
    }

}
</style>