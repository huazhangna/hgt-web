<template>
    <div class="edit-box">
        <div class="edit-content">
            <div class="progress-box">
                <div class="progress-title">
                    公司地址 {{ step }}/8
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: step / 9 * 100 + '%' }"></div>
                </div>
            </div>
            <div class="why-tip">
                <div class="sub">方便用户查看详细地址</div>
                <!-- <div class="text">以员工身份向人才分享在职感受，可以增强人才的信任感，提升人才对公司的好感度，提高招聘效率。</div> -->
            </div>
            <el-form ref="formRef" :model="form" :rules="rules" class="edit-list">
                <div class="edit-item">
                    <el-form-item prop="review" style="flex: 1;">
                        <div class="item">
                            <TextareaBox v-model="form.review" placeholder="在这里输入省、市、区、街道、门牌号" class="textCtx"
                                :show-ai="true" :max-len="1000" />
                        </div>
                    </el-form-item>
                </div>
                <!-- <div class="topic-box">
                    <div class="topic-text">添加话题</div>
                    <div class="topic-tags">
                        <div class="tag">聊聊吃住行方便吗</div>
                        <div class="tag">聊聊公司福利</div>
                        <div class="tag">聊聊办公环境</div>
                    </div>
                </div> -->
            </el-form>
        </div>
        <div class="btn-box">
            <div class="btn" @click="step = 9">跳过</div>
            <div class="btn befor" @click="step = 7">上一步</div>
            <div class="btn next" @click="next">完成</div>
        </div>
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue';
import { ref, reactive } from 'vue';
const step = defineModel('step')
const form = defineModel()

const rules = reactive({
    description: [
        { required: true, message: '请选择融资阶段的具体情况', trigger: 'blur' },
        { min: 5, message: '描述的内容过短,请大于五个字', trigger: 'blur' }
    ]
})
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
 //   step.value = 9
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
                    display: grid;
                    width: 100%;
                    grid-template-columns: repeat(1, 1fr);
                    gap: 24px;

                    .textCtx {
                        background-color: #f2f2f2;
                        height: 258px;
                    }
                }
            }

            .topic-box {
                display: flex;
                justify-content: space-between;
                align-items: start;
                padding: 16px;
                background: #f2f2f2;
                border-radius: 8px;
                gap: 14px;

                .topic-text {
                    flex-shrink: 0;
                    display: flex;
                    font-size: 16px;
                    justify-content: center;
                    align-items: center;
                    height: 42px;
                }

                .topic-tags {
                    flex: 1;
                    display: flex;
                    gap: 14px;

                    .tag {
                        padding: 10px 16px;
                        font-size: 16px;
                        border: 1px solid #000000;
                        border-radius: 61px;

                        &::before {
                            content: '#';
                        }
                    }
                }
            }
        }
    }

}
</style>