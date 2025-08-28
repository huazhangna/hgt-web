<template>
    <div class="drawer-content">
        <div class="top">
            <div class="num">1</div>
            <h3>职位基本信息</h3>
            <span>为了帮助您更快找到匹配的人才，请详细填写职位基本信息</span>
        </div>
        <div class="recruitmentType-box">
            <div class="menuText">
                招聘类型
            </div>
            <div class="btnBox">
                <div :class="{ btn: true, select: form.type == '社招全职' }" @click="form.type = '社招全职'">社招全职</div>
                <div :class="{ btn: true, select: form.type == '兼职招聘' }" @click="form.type = '兼职招聘'">兼职招聘</div>
            </div>
        </div>
        <div class="job-box">
            <div class="ctxBox">
                <div>
                    <div class="menuText">
                        职位名称
                    </div>
                    <el-select popper-class="select-item" placeholder="请选择职位名称" v-model="form.jobName">
                        <el-option v-for="(item, index) in jobNameList" :key="index" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </div>
                <div>
                    <div class="menuText">
                        工作地址
                    </div>
                    <el-select popper-class="select-item" placeholder="请选择工作地址" v-model="form.address">
                        <el-option v-for="(item, index) in addressList" :key="index" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        职位标题
                    </div>
                    <el-select popper-class="select-item" placeholder="请选择职位名称" v-model="form.title">
                        <el-option v-for="(item, index) in jobTitleList" :key="index" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        职位详情
                    </div>
                    <div class="textBox">
                        <div class="tip">
                            <div class="len">
                                <span>{{ form.detail.length }}</span><span class="max">{{ maxLen }}</span>
                            </div>
                            <div class="useAi uselink">Ai帮填</div>
                        </div>
                        <textarea placeholder="请填写岗位详情，请勿填写电话、QQ、微信等联系方式、性别歧视、地域歧视、海外招工、违反法律法规的相关内容"
                            v-model="form.detail" class="textCtx"></textarea>
                    </div>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        任职详情
                    </div>
                    <div class="textBox">
                        <div class="tip">
                            <div class="len">
                                <span>{{ form.detail.length }}</span><span class="max">{{ maxLen }}</span>
                            </div>
                            <div class="useAi uselink">Ai帮填</div>
                        </div>
                        <textarea placeholder="请填写岗位详情，请勿填写电话、QQ、微信等联系方式、性别歧视、地域歧视、海外招工、违反法律法规的相关内容"
                            v-model="form.detail" class="textCtx"></textarea>
                    </div>
                </div>
            </div>
        </div>
        <div class="top">
            <div class="num">2</div>
            <h3>职位要求</h3>
            <span>为了帮助您精准推荐更合适的人才，请填写具体要求</span>
        </div>
        <div class="job-box">
            <div class="ctxBox">
                <div>
                    <div class="menuText">
                        工资
                    </div>
                    <div class="ctxBox than">
                        <el-select popper-class="select-item" placeholder="请选择最低工资" v-model="form.min">
                            <el-option v-for="(item, index) in salaryMinList" :key="index" :label="item.label"
                                :value="item.value" />
                        </el-select>
                        <span>~</span>
                        <el-select popper-class="select-item" placeholder="请选择最高工资" v-model="form.max">
                            <el-option v-for="(item, index) in salaryMaxList" :key="index" :label="item.label"
                                :value="item.value" />
                        </el-select>
                    </div>
                </div>
                <div>
                    <div class="menuText">
                        单位
                    </div>
                    <el-select popper-class="select-item" placeholder="请选择结算时长" v-model="form.day">
                        <el-option v-for="(item, index) in settlementList" :key="index" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </div>
            </div>
            <div class="ctxBox">
                <div>
                    <div class="menuText">
                        岗位关键词
                    </div>
                    <el-select popper-class="select-item" multiple placeholder="请选择职位名称" v-model="form.tags">
                        <el-option v-for="(item, index) in jobNameList" :key="index" :label="item.label"
                            :value="item.value" />
                    </el-select>
                </div>
            </div>
        </div>
        <div class="subBtn">
            <span>发布信息即表示遵守《和光通35职位信息发布规则》，如果违反规则则可能导致您的账号异常</span>
            <div class="btn del">删除</div>
            <div class="btn submit">确认发布</div>
        </div>
    </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';

const props = defineProps({
    id: { type: Number, default: null }
})


const jobNameList = ref([
    { label: "客服经理", value: '客服经理' },
    { label: "项目总监", value: '项目总监' }
])

const addressList = ref([
    { label: "西安", value: '西安' },
    { label: "北京", value: '北京' }
])

const jobTitleList = ref([
    { label: "教育客服经理", value: '教育客服经理' },
    { label: "AI人工智能工程师", value: 'AI人工智能工程师' }
])

const salaryMinList = ref([
    { label: "1k", value: 1 },
    { label: "2k", value: 2 },
    { label: "3k", value: 3 },
    { label: "4k", value: 4 },
    { label: "5k", value: 5 },
    { label: "6k", value: 6 },
    { label: "7k", value: 7 },
    { label: "8k", value: 8 },
])
const salaryMaxList = computed(() => {
    return salaryMinList.value.filter((item) => item.value >= form.value.min)
})

const settlementList = ref([
    { label: "元/月", value: '元/月' },
    { label: "元/日", value: '元/日' }
])

const form = ref({
    type: '社招全职',
    jobName: '',
    address: '',
    detail: '',
    title: '',
    min: '',
    max: '',
    day: '',
    tags: []
})

const maxLen = ref(2500)
watch(() => form.value.detail, (newVal) => {
    if (newVal.length > maxLen.value) {
        form.value.detail = newVal.slice(0, maxLen.value)
    }
    console.log(form.value.tags);

})

</script>

<style lang="scss" scoped>
.menuText {
    font-size: 18px;
    color: #666666;
    margin: 8px 0;
}

.drawer-content {
    padding: 0 32px;
    padding-bottom: 10px;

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

    .recruitmentType-box {
        .btnBox {
            display: flex;
            align-items: center;
            margin-bottom: 24px;
            gap: 24px;

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 162px;
                height: 49px;
                background: #E0E0E0;
                border: 1px solid #e0e0e0;
                border-radius: 4px;

                &.select {
                    background-image: var(--background-golden);
                    color: #fff;
                    border: none;
                }
            }
        }

    }

    .job-box {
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