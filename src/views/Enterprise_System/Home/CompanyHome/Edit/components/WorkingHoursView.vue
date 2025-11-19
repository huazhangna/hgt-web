<template>
    <div class="edit-box">
        <div class="edit-content">
            <div class="progress-box">
                <div class="progress-title" v-if="step==2">
                    工作时间 {{ step }}/7
                </div>
                <div class="progress-title" v-else>
                    工作时间 / 编辑
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: step / 7 * 100 + '%' }"></div>
                </div>
            </div>
            <div class="why-tip">
                <div class="sub">分享工作时间有什么用?</div>
                <div class="text">工作时间是公司基本信息之一，调研显示85%的人才看公司时会关注工作时间及体假安排，建议进行完善标准时间仅为求职者提供参考，不代表公司下所有职位工作时间</div>
            </div>
            <el-form ref="formRef" :model="form" :rules="rules" class="edit-list">
                <div class="edit-item">
                    <div class="edit-tip">工作时间</div>
                    <div class="item">
                        <el-time-picker
                        v-model="form.workTime"
                        is-range
                        value-format="HH:mm"
                        range-separator="至"
                        start-placeholder="上班时间"
                        end-placeholder="下班时间"
                      />
                        <!-- <el-form-item prop="workTimeStart" style="flex: 1;">
                            <el-select placeholder="选择上班时间" v-model="form.workTimeStart"></el-select>
                        </el-form-item>
                        <span style="margin-bottom: 12px;">至</span>
                        <el-form-item style="flex: 1;">
                            <el-select placeholder="选择下班时间" v-model="form.workTimeEnd"></el-select>
                        </el-form-item> -->
                    </div>
                </div>
                <div class="edit-item">
                    <div class="edit-tip">加班情况</div>
                    <el-form-item class="item" prop="overtimeType">
                        <div :class="{ btn: true, select: form.overtimeType == item.value }"
                            v-for="(item, index) in overtimeTypeList" :key="index" @click="form.overtimeType = item.value">
                            <span>{{ item.label }}</span>
                        </div>
                    </el-form-item>
                </div>
                <div class="edit-item">
                    <div class="edit-tip">休息时间</div>
                    <el-form-item class="item" prop="restType">
                        <div :class="{ btn: true, select: form.restType == item.value }" v-for="(item, index) in rustTimeList"
                        :key="index" @click="form.restType = item.value">
                            <span>{{ item.label }}</span>
                        </div>
                    </el-form-item>
                </div>
            </el-form>
        </div>
        <div class="btn-box" v-if="step==2">
            <div class="btn" @click="step = 3">跳过</div>
            <div class="btn befor" @click="step = 1">上一步</div>
            <div class="btn next" @click="next">下一步</div>
        </div>
        <div class="btn-box" v-else>
            <div class="btn next" @click="subb">完成</div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
const step = defineModel('step')
const form = defineModel()
const emit = defineEmits('sumb')
console.log('step', step, form)
if(step.value != 1){
    form.value['workTime'] = [form.value.workTimeStart, form.value.workTimeEnd]
    form.value['overtimeStatus'] = form.value.overtimeType
    form.value['restTime'] = form.value.restType
}
const workTime = ref<[Date, Date]>([
  new Date(2016, 9, 10, 8, 40),
  new Date(2016, 9, 10, 9, 40),
])
const rules = reactive({
    overtimeType: [
        { required: true, message: '请选择加班的具体情况', trigger: 'blur' }
    ],
    restType: [
        { required: true, message: '请选择具体的休息时间规划', trigger: 'blur' }
    ]
})
const formRef = ref(null)

const overtimeTypeList = ref([
    { label: '不加班', value: '不加班' },
    { label: '偶尔加班', value: '偶尔加班' },
    { label: '弹性工作', value: '弹性工作' }
])

const rustTimeList = ref([
    { label: '双休', value: '双休' },
    { label: '排班轮休', value: '排班轮休' },
    { label: '单双休', value: '单双休' }
])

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
    console.log("form", form)
    await validateForm()
    step.value = 3
}

//修改完成
const subb = () => {
    form.value['workTimeStart'] = form.value.workTime[0]
    form.value['workTimeEnd'] = form.value.workTime[1]
    emit("sumb", form)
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
                    display: flex;
                    align-items: center;
                    gap: 12px;

                    .btn {
                        flex-shrink: 0;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        background: #f2f2f2;
                        border-radius: 8px;
                        min-width: 136px;
                        height: 52px;
                        padding: 14px 32px;
                        margin-right: 16px;

                        span {
                            font-size: 18px;
                        }

                        &.select {
                            background-image: var(--background-lightGolden3);

                            span {
                                color: transparent;
                                background-clip: text;
                                -webkit-background-clip: text;
                                background-image: var(--background-golden);
                            }
                        }
                    }
                }
            }
        }
    }

}
</style>