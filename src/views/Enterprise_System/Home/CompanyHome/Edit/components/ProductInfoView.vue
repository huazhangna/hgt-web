<template>
    <div class="edit-box">
        <div class="edit-content">
            <div class="progress-box">
                <div class="progress-title">
                    产品介绍 {{ step }}/7
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: step / 9 * 100 + '%' }"></div>
                </div>
            </div>
            <div class="why-tip">
                <div class="sub">填写产品介绍有什么用?</div>
                <div class="text">公司主营产品，往往是牛人对公司认知的第一步;完整、详细的产品介绍可以让牛人快速感知公司经营内容，提高沟通效率。</div>
            </div>
            <el-form ref="formRef" :model="form" :rules="rules" class="edit-list">
                <el-tabs tab-position="top" class="edit-tabs">
                    <el-tab-pane label="网站应用">
                        <div class="tabs-box">
                            <div class="edit-item">
                                <div class="title">产品名称</div>
                                <div class="item">
                                    <el-form-item>
                                        <el-input placeholder="请输入您的产品名称"></el-input>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">产品介绍</div>
                                <div class="item">
                                    <el-form-item>
                                        <TextareaBox placeholder="请输入您的产品介绍" class="textCtx" :show-ai="true"
                                            :max-len="1000"></TextareaBox>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">产品链接</div>
                                <div class="item">
                                    <el-form-item>
                                        <el-input placeholder="请输入您的产品链接，用户可跳转到产品页面"></el-input>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">产品相关图片
                                    <span>上传注意事项</span>
                                    <img style="width: 13px;vertical-align: middle;margin-left: 1px"
                                        src="@/assets/images/提示 icon3@2x.png" class="tip-icon">
                                </div>
                                <div class="item">
                                    <el-form-item>
                                        <UploadOnePic />
                                    </el-form-item>
                                </div>
                            </div>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="实体产品">
                        <div class="tabs-box">
                            <div class="edit-item">
                                <div class="title">产品名称</div>
                                <div class="item">
                                    <el-form-item>
                                        <el-input placeholder="请输入您的产品名称"></el-input>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">产品介绍</div>
                                <div class="item">
                                    <el-form-item>
                                        <TextareaBox placeholder="请输入您的产品介绍" class="textCtx" :show-ai="true"
                                            :max-len="1000"></TextareaBox>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">产品链接</div>
                                <div class="item">
                                    <el-form-item>
                                        <el-input placeholder="请输入您的产品链接，用户可跳转到产品页面"></el-input>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">产品相关图片
                                    <span>上传注意事项</span>
                                    <img style="width: 13px;vertical-align: middle;margin-left: 1px"
                                        src="@/assets/images/提示 icon3@2x.png" class="tip-icon">
                                </div>
                                <div class="item">
                                    <el-form-item>
                                        <UploadOnePic />
                                    </el-form-item>
                                </div>
                            </div>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="服务方案">
                        <div class="tabs-box">
                            <div class="edit-item">
                                <div class="title">服务名称</div>
                                <div class="item">
                                    <el-form-item>
                                        <el-input placeholder="请输入您的服务名称"></el-input>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">服务介绍</div>
                                <div class="item">
                                    <el-form-item>
                                        <TextareaBox placeholder="请输入您的服务介绍" class="textCtx" :show-ai="true"
                                            :max-len="1000"></TextareaBox>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">服务链接</div>
                                <div class="item">
                                    <el-form-item>
                                        <el-input placeholder="请输入您的服务链接，用户可跳转到服务页面"></el-input>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">服务案例图片
                                    <span>上传注意事项</span>
                                    <img style="width: 13px;vertical-align: middle;margin-left: 1px"
                                        src="@/assets/images/提示 icon3@2x.png" class="tip-icon">
                                </div>
                                <div class="item">
                                    <el-form-item>
                                        <UploadOnePic />
                                    </el-form-item>
                                </div>
                            </div>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="自定义">
                        <div class="tabs-box">
                            <div class="edit-item">
                                <div class="title">添加板块名称</div>
                                <div class="item">
                                    <el-form-item>
                                        <el-input placeholder="请输入您需要的自定义名称"></el-input>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">添加名称</div>
                                <div class="item">
                                    <el-form-item>
                                        <el-input placeholder="请输入您需要的自定义名称"></el-input>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">添加介绍</div>
                                <div class="item">
                                    <el-form-item>
                                        <TextareaBox placeholder="请输入您的产品介绍" class="textCtx" :show-ai="true"
                                            :max-len="1000"></TextareaBox>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">添加链接</div>
                                <div class="item">
                                    <el-form-item>
                                        <el-input placeholder="请输入您的产品链接，用户可跳转到产品页面"></el-input>
                                    </el-form-item>
                                </div>
                            </div>
                            <div class="edit-item">
                                <div class="title">添加图片
                                    <span>上传注意事项</span>
                                    <img style="width: 13px;vertical-align: middle;margin-left: 1px"
                                        src="@/assets/images/提示 icon3@2x.png" class="tip-icon">
                                </div>
                                <div class="item">
                                    <el-form-item>
                                        <UploadOnePic />
                                    </el-form-item>
                                </div>
                            </div>
                        </div>
                    </el-tab-pane>
                </el-tabs>
            </el-form>
        </div>
        <div class="btn-box">
            <!-- <div class="btn" @click="step = 9">跳过</div> -->
            <div class="btn befor" @click="step = 8">上一步</div>
            <div class="btn next" @click="next">下一步</div>
        </div>
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue';
import { ref, reactive } from 'vue';
import UploadOnePic from './UploadOnePic.vue';


const step = defineModel('step')
const form = defineModel()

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

const emit = defineEmits(['submit'])
const next = async () => {
    await validateForm()
    emit('submit')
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
            overflow: auto;
            padding-right: 10px;

            &::-webkit-scrollbar {
                width: 6px;
            }

            &::-webkit-scrollbar-thumb {
                background: #c1c1c1;
                border-radius: 3px;
            }


            .edit-tabs {
                .tabs-box {
                    display: flex;
                    flex-direction: column;

                    .edit-item {
                        display: flex;
                        flex-direction: column;
                        gap: 8px;

                        .title {
                            font-size: 18px;
                            color: #666666;

                            span {
                                font-size: 14px;
                            }
                        }

                        .textCtx {
                            height: 104px;
                            background-color: #f2f2f2;
                        }
                    }
                }
            }
        }
    }

}
</style>