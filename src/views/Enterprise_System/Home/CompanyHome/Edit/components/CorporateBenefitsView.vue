<template>
    <div class="edit-box">
        <div class="edit-content">
            <div class="progress-box">
                <div class="progress-title" v-if="step==4">
                    企业福利 {{ step }}/7
                </div>
                <div class="progress-title" v-else>
                    企业福利 / 编辑
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: step / 9 * 100 + '%' }"></div>
                </div>
            </div>
            <div class="why-tip">
                <div class="sub">填写公司福利有什么用?</div>
                <div class="text">公司福利是公司基本信息之一，调研显示85%的人才看公司时会关注公司福利信息;完善后，该类信息可作为公司亮点展示在不同推荐列表，吸引求职者关注。</div>
            </div>
            <el-form ref="formRef" :model="form" :rules="rules" class="edit-list">
                <el-tabs tab-position="top" class="edit-tabs">
                    <el-tab-pane label="保险">
                        <div class="edit-item">
                            <div class="edit-tip">保险</div>
                            <div class="item">
                                <el-form-item prop="companyBenefitsArr">
                                    <div class="tags-box">
                                        <div :class="{ 'tags-item': true, select: form.companyBenefitsArr?.includes(item.value) }"
                                            v-for="(item, index) in insuranceList" @click="changeTreatmentValue(item.value)" :key="index">
                                            <div class="pic">
                                                <img :src="item.pic">
                                            </div>
                                            <div class="info">
                                                <h3>{{ item.value }}</h3>
                                                <span>{{ item.sub }}</span>
                                            </div>
                                        </div>
                                    </div>
                                </el-form-item>
                            </div>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="薪资期权">
                        <div class="edit-item">
                            <div class="edit-tip">薪资期权</div>
                            <div class="item">
                                <el-form-item prop="companyBenefitsArr">
                                    <div class="tags-box">
                                        <div :class="{ 'tags-item': true, select: form.companyBenefitsArr?.includes(item.value) }"
                                            v-for="(item, index) in salaryTreatmentList" :key="index"
                                            @click="changeTreatmentValue(item.value)">
                                            <div class="pic">
                                                <img :src="item.pic">
                                            </div>
                                            <div class="info">
                                                <h3>{{ item.value }}</h3>
                                                <span>{{ item.sub }}</span>
                                            </div>
                                        </div>
                                    </div>
                                </el-form-item>
                            </div>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="度假休假">
                        <div class="edit-item">
                            <div class="edit-tip">度假休假</div>
                            <div class="item">
                                <el-form-item prop="companyBenefitsArr">
                                    <div class="tags-box">
                                        <div :class="{ 'tags-item': true, select: form.companyBenefitsArr?.includes(item.value) }"
                                            v-for="(item, index) in holidayList" :key="index" @click="changeTreatmentValue(item.value)">
                                            <div class="pic">
                                                <img :src="item.pic">
                                            </div>
                                            <div class="info">
                                                <h3>{{ item.value }}</h3>
                                                <span>{{ item.sub }}</span>
                                            </div>
                                        </div>
                                    </div>
                                </el-form-item>
                            </div>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="生活补贴">
                        <div class="edit-item">
                            <div class="edit-tip">生活补贴</div>
                            <div class="item">
                                <el-form-item prop="companyBenefitsArr">
                                    <div class="tags-box">
                                        <div :class="{ 'tags-item': true, select: form.companyBenefitsArr?.includes(item.value) }"
                                            v-for="(item, index) in subsidyList" :key="index" @click="changeTreatmentValue(item.value)">
                                            <div class="pic">
                                                <img :src="item.pic">
                                            </div>
                                            <div class="info">
                                                <h3>{{ item.value }}</h3>
                                                <span>{{ item.sub }}</span>
                                            </div>
                                        </div>
                                    </div>
                                </el-form-item>
                            </div>
                        </div>
                    </el-tab-pane>
                    <!-- <el-tab-pane label="自定义">
                        <div class="edit-item">
                            <div class="edit-tip">自定义</div>
                            <div class="item">
                                <el-form-item prop="companyBenefits">
                                    <div class="tags-box">
                                        <div :class="{ 'tags-item': true, select: form.companyBenefits?.includes(item.value) }"
                                            v-for="(item, index) in customList" :key="index" @click="changeTreatmentValue(item.value)">
                                            <div class="pic">
                                                <img :src="item.pic">
                                            </div>
                                            <div class="info">
                                                <h3>{{ item.value }}</h3>
                                                <span>{{ item.sub }}</span>
                                            </div>
                                        </div>
                                        <div class="tags-item add">
                                            <div class="pic">
                                                <img src="@/assets/images/添加福利待遇 icon@2x.png">
                                            </div>
                                            <div class="info">
                                                <div class="sub">添加福利待遇</div>
                                            </div>
                                        </div>
                                    </div>
                                </el-form-item>
                            </div>
                        </div>
                    </el-tab-pane> -->
                </el-tabs>
            </el-form>
            <div class="tags-show-box">
                <div class="tags-tip">已选 {{ form.companyBenefitsArr?.length || 0 }} 项</div>
                <div class="tags-content">
                    <div class="tag" v-for="(tag, index) in form.companyBenefitsArr" :key="index">
                        <span>{{ tag }}</span>
                        <img src="@/assets/images/close2@2x.png" alt="" class="del-icon"
                            @click="changeTreatmentValue(tag)">
                    </div>
                </div>
            </div>
        </div>
        <div class="btn-box" v-if="step==4">
            <div class="btn" @click="step = 5">跳过</div>
            <div class="btn befor" @click="step = 3">上一步</div>
            <div class="btn next" @click="next">下一步</div>
        </div>
        <div class="btn-box" v-else>
            <div class="btn next" @click="subb">完成</div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, watch, reactive } from 'vue';

// icon图标
import _wxyj from '@/assets/images/五险一金icon@2x.png'
import _bcylbx from '@/assets/images/补充医疗保险 icon@2x.png'
import _yyx from '@/assets/images/意外险 icon@2x.png'
import _dqtj from '@/assets/images/定期体检 icon@2x.png'
import _nzj from '@/assets/images/年终奖 icon@2x.png'
import _jxjj from '@/assets/images/绩效奖金 icon@2x.png'
import _bdgz from '@/assets/images/保底工资 icon@2x.png'
import _dxjtc from '@/assets/images/底薪加提成 icon@2x.png'
import _gpqq from '@/assets/images/股票期权 icon@2x.png'
import _gpzzq from '@/assets/images/股票增值权 icon@2x.png'
import _dxnj from '@/assets/images/带薪年假 icon@2x.png'
import _jtgaj from '@/assets/images/家庭关爱假 icon@2x.png'
import _hj from '@/assets/images/婚假 icon@2x.png'
import _cj from '@/assets/images/产假icon@2x.png'
import _pcj from '@/assets/images/陪产假  icon@2x.png'
import _dxpwj from '@/assets/images/带薪陪娃假 icon@2x.png'
import _jbbz from '@/assets/images/加班补助 icon@2x.png'
import _jtbz from '@/assets/images/交通补助 icon@2x.png'
import _zfbz from '@/assets/images/住房补贴 icon@2x.png'
import _txbz from '@/assets/images/通讯补贴 icon@2x.png'
import _jrlp from '@/assets/images/节日礼品 icon@2x.png'
import _txjt from '@/assets/images/特殊津贴 icon@2x.png'
import _jrfl from '@/assets/images/节日福利 icon@2x.png'
import _thjc from '@/assets/images/团建聚餐 icon@2x.png'
import _lsxwc from '@/assets/images/零食下午茶 icon@2x.png'
import _txgzz from '@/assets/images/弹性工作制 icon@2x.png'

const step = defineModel('step')
const form = defineModel()
const emit = defineEmits(['sumb'])
console.log("1234", form)
// if(step.value == 2 && form.value.companyBenefitsArr == undefined){
//   form.value['companyBenefitsArr'] = form.value.companyBenefits.split(',')
//   console.log("foo", form)  
// }

onMounted(()=>{
    if (!form.value.companyBenefitsArr) {
    form.value.companyBenefitsArr = []
  }
  // 如果是从后端获取的字符串，转换为数组
  else if (typeof form.value.companyBenefitsArr === 'string') {
    form.value.companyBenefitsArr = form.value.companyBenefitsArr.split(',')
  } 
})

// 监听 form 的变化，确保 companyBenefitsArr 存在
watch(() => form.value, (newVal) => {
  if (newVal && !newVal.companyBenefitsArr) {
    newVal.companyBenefitsArr = []
  }
}, { deep: true, immediate: true })

//修改完成
const subb = () => {
    emit("sumb", form)
}

const rules = reactive({})
const formRef = ref(null)

// 保险待遇列表
const insuranceList = ref([
    {
        pic: _wxyj,
        value: '五险一金',
        sub: '缴纳养老保险、医疗保险、失业保险工伤保险、生育保险和住房公积金、意外险'
    },
    {
        pic: _bcylbx,
        value: '补充医疗保险',
        sub: '补充医疗保险、商业医疗保险、社会互助和社区医疗保险等多种形式'
    },
    {
        pic: _yyx,
        value: '意外险',
        sub: '补充缴纳意外险'
    },
    {
        pic: _dqtj,
        value: '定期体检',
        sub: '阶段性职业健康检查'
    }
])

const salaryTreatmentList = ref([
    {
        pic: _wxyj,
        value: '年终奖',
        sub: '年末给予员工年终奖励，对一年来的工作业绩给予肯定'
    },
    {
        pic: _jxjj,
        value: '绩效奖金',
        sub: '月度/学度给予员工绩效奖金，对一个月一个季度的工作业绩给予肯定'
    },
    {
        pic: _bdgz,
        value: '保底工资',
        sub: '每月有保底工资'
    },
    {
        pic: _dxjtc,
        value: '底薪加提成',
        sub: '工资构成为每月有保底工资+提成'
    },
    {
        pic: _gpqq,
        value: '股票期权',
        sub: '员工以优惠价格购买公司股票的权利，后可通过市场差价获利。'
    },
    {
        pic: _gpzzq,
        value: '股票增值权',
        sub: '员工直接获得股价上涨部分的现金或股票，无需实际购买。'
    }
])

const holidayList = ref([
    {
        pic: _dxnj,
        value: '带薪年假',
        sub: '累计工作满足不同的年限可休不同的年假'
    },
    {
        pic: _jtgaj,
        value: '家庭关爱假',
        sub: '支持员工将更多的时间用于家庭活动，提升员工幸福感'
    },
    {
        pic: _hj,
        value: '婚假',
        sub: '符合婚姻法规定可休3天，晚婚额外增加假期'
    },
    {
        pic: _cj,
        value: '产假',
        sub: '女职工生育可休98天，难产或生育多胞胎可增加假期'
    },
    {
        pic: _pcj,
        value: '陪产假',
        sub: '男方护理假一般为7-30天'
    },
    {
        pic: _dxpwj,
        value: '带薪陪娃假',
        sub: '提供3天带薪假期用于子女陪护'
    }
])

const subsidyList = ref([
    {
        pic: _jbbz,
        value: '加班补助',
        sub: '为加班员工提供晚饭、加班费等补助'
    },
    {
        pic: _jtbz,
        value: '交通补助',
        sub: '上下班交通补贴、出差补助及专车接送服务，减轻通勤压力'
    },
    {
        pic: _zfbz,
        value: '住房补贴',
        sub: '提供住房公积金或租房补贴，缓解员工住房压力'
    },
    {
        pic: _txbz,
        value: '通讯补贴',
        sub: '按职位等级发放通讯费用津贴，保障日常沟通需求'
    },
    {
        pic: _jrlp,
        value: '节日礼品',
        sub: '春节、端午节、中秋节等传统节日发放礼品，增强归属感'
    },
    {
        pic: _txjt,
        value: '特殊津贴',
        sub: '女性员工在三八节获得专项津贴，婚丧嫁娶、直系亲属去世可获慰问金'
    }
])

const customList = ref([
    {
        pic: _jrfl,
        value: '节日福利',
        sub: '在法定节假日或特定节日向员工提供的额外福利，增强员工归属感和工作积极性'
    },
    {
        pic: _thjc,
        value: '团建聚餐',
        sub: '通过组织聚餐、团队游戏、讨论等增强团队凝聚力'
    },
    {
        pic: _lsxwc,
        value: '零食下午茶',
        sub: '在下午固定时间，向员工发放零食、茶点等，旨在补充能量并促进社交'
    },
    {
        pic: _txgzz,
        value: '弹性工作制',
        sub: '允许员工在完成规定工作任务或固定工作时长的前提下，自主选择具体工作时间'
    }
])

// 更改入职待遇策略
const changeTreatmentValue = (item) => {
    console.log('待遇',form, item)
    if (!form.value.companyBenefitsArr) return
    if (form.value.companyBenefitsArr.includes(item)) {
        form.value.companyBenefitsArr = form.value.companyBenefitsArr.filter((i) => i !== item)
    } else {
        form.value.companyBenefitsArr.push(item)
    }
}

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
    step.value = 5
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
                .edit-item {
                    flex-shrink: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;

                    .edit-tip {
                        font-size: 18px;
                        color: #000;
                    }

                    .item {
                        display: flex;
                        align-items: center;
                        gap: 12px;

                        .tags-box {
                            display: grid;
                            grid-template-columns: repeat(2, 1fr);
                            gap: 16px;

                            .tags-item {
                                display: flex;
                                align-items: center;
                                padding: 16px;
                                gap: 8px;
                                border: 1px solid #e0e0e0;
                                height: 114px;

                                &.add {
                                    flex-direction: column;
                                    justify-content: center;
                                    gap: 2px;


                                    .pic {
                                        height: 25px;
                                        width: 25px;
                                    }

                                    .info {
                                        flex: none;
                                    }
                                }

                                &.select {
                                    border: 1px solid goldenrod;

                                    .info {
                                        h3 {
                                            color: transparent;
                                            background-image: var(--background-golden);
                                            background-clip: text;
                                            -webkit-background-clip: text;
                                        }
                                    }
                                }

                                .pic {
                                    flex-shrink: 0;
                                    width: 40px;
                                    height: 40px;

                                    img {
                                        width: 100%;
                                        height: 100%;
                                    }
                                }

                                .info {
                                    flex: 1;
                                    flex-shrink: 0;
                                    display: flex;
                                    flex-direction: column;

                                    h3 {
                                        font-size: 16px;
                                    }

                                    span {
                                        font-size: 14px;
                                        line-height: 16px;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        .tags-show-box {
            display: flex;
            align-items: start;
            padding-top: 16px;
            gap: 16px;

            .tags-tip {
                flex-shrink: 0;
                margin-top: 5px;
                font-size: 18px;
            }

            .tags-content {
                display: flex;
                flex-wrap: wrap;
                gap: 16px;

                .tag {
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 4px 8px;
                    background-image: var(--background-lightGolden3);

                    span {
                        font-size: 16px;
                        color: transparent;
                        background-image: var(--background-golden);
                        background-clip: text;
                        -webkit-background-clip: text;
                    }

                    img {
                        width: 16px;
                        height: 16px;
                    }
                }
            }
        }
    }

}
</style>