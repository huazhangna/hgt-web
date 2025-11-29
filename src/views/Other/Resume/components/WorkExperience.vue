<template>
    <div class="infomation-box">
        <div class="content">
            <div class="step-box">
                <h3>工作经历 2/6</h3>
                <div class="line-box">
                    <span style="width: calc(16.6% * 2)"></span>
                </div>
            </div>
            <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                <div class="column-item">
                    <div class="title">你最近工作的职位是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="workExperiences.position">
                            <el-input class="dark" v-model="form.workExperiences.position" placeholder="请选择工作职位"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">你最近就职的公司是</div>
                    <div class="option-item">
                        <el-form-item class="item" prop="workExperiences.company">
                            <el-input class="dark" v-model="form.workExperiences.company" placeholder="请输入公司名称"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">在职时间</div>
                    <div class="option-item" style="gap: 8px;">
                        <el-form-item class="item" prop="workExperiences.startDate">
                            <el-date-picker v-model="form.workExperiences.startDate" class="dark" style="width: 100%;height: 52px;"
                                type="date" placeholder="请选择入职日期"  value-format="YYYY-MM-DD"  @change="changeStartDate" />
                        </el-form-item>
                        <span style="margin-top: 10px;">至</span>
                        <el-form-item class="item" prop="workExperiences.endDate">
                            <el-date-picker v-model="form.workExperiences.endDate" class="dark" style="width: 100%;height: 52px;"
                                type="date" placeholder="请选择离职日期"  value-format="YYYY-MM-DD" @change="changeEndDate"  />
                        </el-form-item>
                    </div>
                </div>
                <div class="column-item">
                    <div class="title">工作内容</div>
                    <div class="option-item">
                        <div class="item">
                            <div class="textBox">
                                <div class="tip">
                                    <div class="len">
                                        <!-- 富文本编辑器 -->
                                        <!-- <MdEditor v-model="form.workExperiences.description" />                                         -->
                                        <span>{{form ? form.workExperiences.description.length : 0}}</span><span class="max">{{ maxLen }}</span>
                                    </div>
                                    <!-- <div class="useAi uselink">Ai帮填</div> -->
                                </div>

                                    <!-- <TinymceEditor
                                    v-model="form.workExperiences.description"
                                    :height="150"
                                    :config="editorConfig"                            
                                    @input="handleContentChange"
                                /> -->

                                <!-- 提交按钮 -->
                               <!-- <button @click="submitArticle" class="submit-btn">提交文章</button> -->
                                <textarea v-if="form" placeholder="请描述你最近参加工作的工作内容..." v-model="form.workExperiences.description"
                                    class="textCtx"></textarea> 
                            </div>
                        </div>
                    </div>
                </div>
            </el-form>
            <div class="submit-box">
                <div class="btn" @click="step = 2">上一步</div>
                <div class="btn next" @click="next">下一步</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import MdEditor from '@/components/MdEditor.vue'
const form = defineModel()
const step = defineModel('step')
const formRef = ref()


// 调试方法
const checkEditorState = () => {
  console.log('当前内容:', form.workExperiences.description)
}

// 文章内容（初始值可从接口获取）
const articleContent = ref('<p>请输入文章内容...</p>')


// 提交文章（含 XSS 过滤）
const submitArticle = async () => {
  // 关键：提交前过滤 XSS 危险代码（避免注入攻击）
  const safeContent = DOMPurify.sanitize(articleContent.value)

  // 调用后端接口提交（示例）
  try {
    const res = await fetch('/api/article/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: '文章标题',
        content: safeContent // 提交过滤后的内容
      })
    })
    const data = await res.json()
    if (data.code === 200) {
      alert('提交成功！')
    }
  } catch (err) {
    console.error('提交失败', err)
  }
}
// 限制工作内容最大输入长度
const maxLen = ref(5000)
watch(() => form.value?.workExperiences?.description || '', (newVal) => {
    if (newVal.length > maxLen.value) {
        form.value.workExperiences.description = newVal.slice(0, maxLen.value)
    }
})

// 表单校验
const rules = reactive({
    "workExperiences.position": [
        { required: true, message: '请输入工作职位', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
   "workExperiences.company": [
        { required: true, message: '请输入公司名称', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
    "workExperiences.startDate": [
        { required: true, message: '请选择入职日期', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
    "workExperiences.endDate": [
        { required: true, message: '请选择离职日期', trigger: 'blur' },
        {
            // pattern: /^[\u4e00-\u9fa5a-zA-Z\s]{2,20}$/,
            // message: '姓名格式不正确（2-20个字符，支持中文和英文）',
            trigger: 'blur'
        }
    ],
})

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
const changeStartDate = (e)=>{
    const formattedDate = e.replace(/=/g, '-');
    console.log("frmm", form)
    form.value.workExperiences.startDate = formattedDate
    console.log("入职日期", form)
}
const changeEndDate = (e)=>{
    const formattedDate1 = e.replace(/=/g, '-');
    form.value.workExperiences.endDate = formattedDate1
    console.log("离职日期", form)
}
const next = async () => {
    // await validateForm()
    step.value = 4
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
            min-height: 580px;
            gap: 24px;

            .column-item {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .title {
                    font-size: 18px;
                    color: #666666;
                }

                .option-item {
                    display: flex;
                    flex-direction: row;
                    gap: 24px;

                    .item {
                        flex: 1;
                        min-height: 52px;

                        .textBox {
                            position: relative;
                            background: #e0e0e0;
                            border-radius: 8px;
                            height: 150px;

                            .tip {
                                position: absolute;
                                display: flex;
                                align-items: center;
                                gap: 8px;
                                bottom: 20px;
                                right: 16px;
                                font-size: 18px;

                                span.max::before {
                                    content: '/';
                                }

                                .useAi {
                                    font-size: 14px;
                                    color: #fff;
                                    padding: 4px 16px;
                                    background: #febc2f;
                                    border-radius: 21px;

                                    &:hover {
                                        background: #fac148;
                                    }
                                }
                            }

                            .textCtx {
                                box-sizing: border-box;
                                font-size: 20px;
                                padding: 24px;
                                margin: 0;
                                border: none;
                                outline: none;
                                background-color: transparent;
                                width: 100%;
                                height: 100%;
                                resize: none;
                                font-family: 'PingFang SC', 'PingFang SC-400';

                                &::-webkit-scrollbar {
                                    display: none !important;
                                }

                                &::placeholder {
                                    font-size: 18px;
                                    color: #a8abb2;
                                }
                            }
                        }

                        .btn {
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            height: 100%;
                            font-size: 18px;
                            background-color: #e0e0e0;
                            border-radius: 8px;
                            cursor: pointer;
                            transition: all 0.3s ease;

                            &:hover {
                                background-color: #d0d0d0;
                            }

                            &.select {
                                color: #fff;
                                background-image: var(--background-golden);

                                &:hover {
                                    opacity: 0.9;
                                }
                            }
                        }
                    }
                }
            }
        }

        .submit-box {
            user-select: none;
            display: flex;
            justify-content: end;
            margin-top: 24px;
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
