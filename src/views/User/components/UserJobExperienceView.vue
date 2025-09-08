<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>工作经历</h3>
            <div class="edit" @click="addJobExperience">
                <img src="@/assets/images/添加 icon@2x.png"
                    style="height: 12px;vertical-align: middle;margin-right: 2px;">
                <span>添加</span>
            </div>
        </div>
        <div class="item">
            <div class="experience-item" v-for="(item, index) in form" :key="index">
                <div class="title">
                    <div class="job-name">
                        <span>{{ item.company }}</span>
                        <span>{{ item.job }}</span>
                    </div>
                    <div class="time">{{ item.startTime }}至{{ item.lastTime }}</div>
                </div>
                <div class="detail">
                    {{ item.content }}
                </div>
                <div class="edit">
                    <div class="btn" @click="changeJobExperience(item)">
                        <span>
                            <img src="@/assets/images/编辑 icon@2x.png" style="height: 12px;vertical-align: middle;">
                            编辑
                        </span>
                    </div>
                    <div class="btn" @click="delJobExperience(item)">
                        <span>删除</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div v-show="startEdit" class="editBox">
        <h3>添加工作经历</h3>
        <div class="column-box">
            <div class="column-item">
                <div class="title">公司名称</div>
                <div class="item">
                    <el-input class="white" v-model="currentForm.company" placeholder="您入职公司的名称"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">职位名称</div>
                <div class="item">
                    <el-select class="white" v-model="currentForm.job" placeholder="您入职公司的名称"></el-select>
                </div>
            </div>
            <div class="column-item">
                <div class="title">所属部门</div>
                <div class="item">
                    <el-input class="white" v-model="currentForm.department" placeholder="您所在的部门"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">在职时间</div>
                <div class="item">
                    <el-select class="white" v-model="currentForm.startTime" placeholder="选择入职时间">
                        <el-option></el-option>
                    </el-select>
                    <span>至</span>
                    <el-select class="white" v-model="currentForm.lastTime" placeholder="选择离职时间">
                        <el-option></el-option>
                    </el-select>
                </div>
            </div>
            <div class="column-item" style="grid-column: 3 / 1;">
                <div class="title">工作内容</div>
                <div class="item">
                    <TextareaBox v-model="currentForm.content" :max-len="3000"
                        :placeholder="'1.为老客户在线解决异议问题，维护更新客户信息\n2.通知高客参加活动及活动礼品领取登记\n3.为公司养老、医养业务板块发展新客户'">
                    </TextareaBox>
                </div>
            </div>
            <div class="column-item" style="grid-column: 3 / 1;">
                <div class="title">工作业绩(选填)</div>
                <div class="item">
                    <TextareaBox v-model="currentForm.performance" :max-len="1000"
                        :placeholder="'展现完整、有吸引力的业绩，吸引更多的老板的关注\n如：\n1.取得的成绩\n2.实现的突破\n3.获得的表彰'"></TextareaBox>
                </div>
            </div>
        </div>
        <div class="sub-box">
            <div class="noneMe">
                <input type="checkbox" class="golden">
                <span>对该公司隐藏我的信息</span>
            </div>
            <div class="btnBox">
                <div class="btn" @click="cancel">取消</div>
                <div class="btn sub" @click="submit">保存</div>
            </div>
        </div>
    </div>
     <!-- 二次确认弹窗 -->
    <SecondConfirm v-model="confirmModel" @success="startEdit = false"></SecondConfirm>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, computed } from 'vue'
import deepEqual from './general/deepequal'
import SecondConfirm from './SecondConfirm.vue'

const props = defineProps(['id'])
const form = defineModel()
const startEdit = ref(false)
const confirmModel =ref(false)
const beforForm = ref({})

const currentForm = ref({
    id: undefined,
    company: '',
    job: '',
    startTime: '',
    lastTime: '',
    department: '',
    content: '',
    performance: ''
})
const clear = () => {
    currentForm.value = {
        id: undefined,
        company: '',
        job: '',
        startTime: '',
        lastTime: '',
        department: '',
        content: '',
        performance: ''
    }
    beforForm.value = {
        id: undefined,
        company: '',
        job: '',
        startTime: '',
        lastTime: '',
        department: '',
        content: '',
        performance: ''
    }
}

const emit = defineEmits(['update'])
const addJobExperience = () => {
    clear()
    startEdit.value = true
}
const changeJobExperience = (item) => {
    beforForm.value = item
    currentForm.value = JSON.parse(JSON.stringify(item))
    startEdit.value = true
}
const delJobExperience = (item) => {
    form.value = form.value.filter((i) => i.id !== item.id)
}

const cancel = () => {
    // 是否有未提交的数据
    if (!deepEqual(beforForm.value, currentForm.value)) {
        confirmModel.value = true
        return
    }
    clear()
    startEdit.value = false
}
const submit = () => {
    if (currentForm.value.id) {
        const index = form.value.findIndex(item => item.id == currentForm.value.id)
        if (index == -1) return startEdit.value = false
        form.value[index] = currentForm.value
    } else {
        const ids = form.value.map((item) => item.id)
        const maxid = Math.max(...ids)
        currentForm.value.id = maxid + 1
        form.value.push(currentForm.value)
    }
    startEdit.value = false
}

</script>

<style lang="scss" scoped>
.user-column-box {
    border-radius: 6px;

    &:hover {
        .nav-title {
            .edit {
                opacity: 1;
            }
        }
    }

    .nav-title {
        display: flex;
        align-items: center;
        position: relative;
        font-weight: 800;
        margin-bottom: 24px;
        padding: 0 16px;
        gap: 4px;
        font-size: 22px;

        h3 {
            font-size: 22px;
        }

        .edit {
            position: absolute;
            top: 50%;
            right: 16px;
            transform: translateY(-50%);
            opacity: 0;
            font-size: 14px;
            padding: 4px 16px;
            background: #f2f2f2;
            border-radius: 28px;

            span {
                color: #000000;
            }

        }

        &::before {
            content: '';
            display: block;
            width: 4px;
            height: 20px;
            background-image: var(--background-golden);
        }
    }


    .item {
        display: flex;
        flex-direction: column;
        gap: 0px;
        font-size: 16px;
        white-space: pre-wrap;
        word-wrap: break-word;

        .experience-item {
            position: relative;
            padding: 16px 16px;
            border-radius: 6px;
            display: flex;
            flex-direction: column;

            &:hover {
                background-color: #f2f2f2;

                .edit {
                    opacity: 1;
                }

                .time {
                    display: none;
                }
            }

            .edit {
                position: absolute;
                display: flex;
                gap: 16px;
                top: 16px;
                right: 16px;
                opacity: 0;

                .btn {
                    font-size: 14px;
                    padding: 4px 16px;
                    background: #e0e0e0;
                    border-radius: 28px;

                    span {
                        color: #000000;
                    }
                }
            }

            .title {
                position: relative;
                display: flex;
                padding-left: 10px;
                margin-bottom: 8px;
                justify-content: space-between;
                align-items: center;

                &::before {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 0;
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    transform: translateY(-50%);
                    background-image: var(--background-golden);
                }

                .job-name {
                    display: flex;
                    gap: 40px;
                    font-weight: 800;
                    font-size: 18px;
                }

                .time {
                    font-size: 16px;
                    color: #666666;
                }
            }

            .detail {
                font-size: 16px;
                color: #000000;
                line-height: 32px;
            }
        }
    }
}

.editBox {
    border-radius: 20px;
    padding: 16px;
    background-color: #f8f8f8;

    .column-box {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 23px;
        padding: 24px 0;

        .column-item {
            display: flex;
            flex-direction: column;
            gap: 11px;

            .title {
                font-size: 14px;
            }

            .item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 24px;

                .btn {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    height: 52px;
                    background: #f2f2f2;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;

                    &.select {
                        background-image: var(--background-lightGolden2);

                        span {
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                            -webkit-background-clip: text;
                        }
                    }
                }
            }
        }
    }

    .sub-box {
        display: flex;
        justify-content: space-between;
        gap: 24px;

        .noneMe {
            padding-left: 5px;
            display: flex;
            gap: 3px;
            align-items: center;

            span {
                font-size: 16px;
            }
        }

        .btnBox {
            display: flex;
            justify-content: center;
            gap: 24px;

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 132px;
                height: 41px;
                border: 1px solid #000000;
                border-radius: 8px;

                &.sub {
                    background-image: var(--background-golden);
                    border: none;
                    color: #fff;
                }
            }
        }
    }
}
</style>