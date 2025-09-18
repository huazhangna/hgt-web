<template>
    <el-form class="drawer-content" :model="form" :rules="rules" ref="formRef">
        <div class="top">
            <div class="num">1</div>
            <h3>项目合作标题</h3>
        </div>
        <div class="project-box">
            <div class="ctxBox one">
                <el-form-item prop="project_title">
                    <div class="menuText">
                        项目名称
                    </div>
                    <el-input placeholder="请选择职位名称" v-model="form.project_title"></el-input>
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="project_type">
                    <div class="menuText">
                        项目类型
                    </div>
                    <el-select placeholder="请选择项目类型" v-model="form.project_type"></el-select>
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="ability_tag">
                    <div class="menuText">
                        能力标签
                    </div>
                    <el-select multiple="" placeholder="请选择能力标签" v-model="form.ability_tag"></el-select>
                </el-form-item>
            </div>
        </div>
        <div class="top">
            <div class="num">2</div>
            <h3>预算与要求</h3>
        </div>
        <div class="project-box">
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        合作方式
                    </div>
                    <div class="btn-box">
                        <div :class="{ btn: true, select: form.cooperation_mode == '小时制工作' }"
                            @click="form.cooperation_mode = '小时制工作'">
                            <img src="@/assets/images/小时制-选中 icon@2x.png" style="width: 15px;">
                            <span>小时制工作</span>
                        </div>
                        <div :class="{ btn: true, select: form.cooperation_mode == '项目制工作' }"
                            @click="form.cooperation_mode = '项目制工作'">
                            <img src="@/assets/images/项目制 icon@2x.png" style="width: 15px;">
                            <span>项目制工作</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="budget">
                    <div class="menuText">
                        预算金额范围
                    </div>
                    <el-select placeholder="请选择预算金额范围" v-model="form.budget"></el-select>
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="pay_type">
                    <div class="menuText">
                        结算方式
                    </div>
                    <el-select placeholder="请选择结算方式" v-model="form.pay_type"></el-select>
                </el-form-item>
            </div>
            <div class="ctxBox one" v-show="form.cooperation_mode == '小时制工作'">
                <el-form-item prop="time">
                    <div class="menuText">
                        工作时长
                    </div>
                    <el-select placeholder="请选择工作时长" v-model="form.time"></el-select>
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="exp">
                    <div class="menuText">
                        工作经验
                    </div>
                    <el-select placeholder="请选择工作经验" v-model="form.exp"></el-select>
                </el-form-item>
            </div>
        </div>
        <div class="top">
            <div class="num">3</div>
            <h3>项目内容</h3>
        </div>
        <div class="project-box">
            <div class="ctxBox one">
                <el-form-item prop="address">
                    <div class="menuText">
                        工作地点
                    </div>
                    <el-select placeholder="请选择工作地点" v-model="form.address"></el-select>
                </el-form-item>
            </div>
            <div class="ctxBox one">
                <el-form-item prop="detail">
                    <div class="menuText">
                        项目描述
                    </div>
                    <TextareaBox v-model="form.detail" placeholder="可填写项目内容和任职要求" :max-len="300"></TextareaBox>
                </el-form-item>
            </div>
        </div>
        <div class="top">
            <div class="num">4</div>
            <h3>上传更多</h3>
        </div>
        <div class="subBtn">

            <span>发布信息即表示遵守《和光通35职位信息发布规则》，如果违反规则则可能导致您的账号异常</span>
            <div class="btn del">删除</div>
            <div class="btn submit useBtn">确认</div>
        </div>
    </el-form>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue';
import { computed, ref, watch, reactive } from 'vue';
const form = defineModel()
const step = defineModel('step')
const formRef = ref(null)

const rules = reactive({
    budget: [
        { required: true, message: '请选择预算范围', trigger: 'blur' }
    ],
    pay_type: [
        { required: true, message: '请选择结算方式', trigger: 'blur' }
    ],
    time: [{
        validator: (rule, value, callback) => {
            if (form.value.cooperation_mode == '小时制工作' && value?.trim() == '') {
                callback(new Error('请输入工作时长'))
                return
            }
            callback()
        }, trigger: 'blur'
    }],
    exp: [
        { required: true, message: '请选择项目地点', trigger: 'blur' }
    ],
    project_title: [
        { required: true, message: '项目名称不能为空', trigger: 'blur' },
        { min: 3, message: '项目名称至少需要3个字符', trigger: 'blur' },
        { max: 100, message: '项目名称不能超过40个字符', trigger: 'blur' }
    ],
    project_type: [
        { required: true, message: '请选择项目类型', trigger: 'blur' }
    ],
    ability_tag: [
        { required: true, message: '请选择项目地点', trigger: 'blur' }
    ],
    address: [
        { required: true, message: '请选择项目类型', trigger: 'blur' }
    ],
    detail: [
        { required: true, message: '项目名称不能为空', trigger: 'blur' },
        { min: 3, message: '项目名称至少需要3个字符', trigger: 'blur' },
        { max: 300, message: '项目名称不能超过300个字符', trigger: 'blur' }
    ]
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
</script>

<style lang="scss" scoped>
.menuText {
    font-size: 18px;
    color: #666666;
    margin: 8px 0;
}

.drawer-content {
    padding: 0 32px;
    padding-bottom: 48px;

    .top {
        margin: 24px 0;
        display: flex;
        justify-content: start;
        align-items: end;
        gap: 8px;

        .num {
            padding: 2px 6px;
            background-image: var(--background-golden);
            border-radius: 6px;
            color: #fff;
        }

        h3 {
            font-size: 20px;
        }

        span {
            font-size: 16px;
            color: #666666;
        }
    }

    .project-box {
        display: flex;
        flex-direction: column;
        gap: 24px;

        .ctxBox {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            align-items: center;
            gap: 32px;


            &.one {
                grid-template-columns: repeat(1, 1fr);
            }

            &.than {
                gap: 8px;
                grid-template-columns: 1fr 8px 1fr;
            }

            .btn-box {
                display: flex;
                justify-content: space-between;
                height: 52px;
                gap: 24px;

                .btn {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100%;
                    gap: 4px;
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

    .textBox {
        position: relative;
        background: #f2f2f2;
        border-radius: 8px;
        height: 208px;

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

    .subBtn {
        margin-top: 28px;
        display: flex;
        justify-content: end;
        align-items: end;
        gap: 16px;

        span {
            font-size: 14px;
            color: #666666;
        }

        .btn {
            padding: 12px 40px;
            border-radius: 4px;

            &.del {
                border: 1px solid #000000;
            }

            &.submit {
                background-image: var(--background-golden);
                color: #fff;
            }
        }
    }
}
</style>