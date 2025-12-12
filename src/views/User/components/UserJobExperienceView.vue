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
        <div class="item" v-if="jobExperienceList && jobExperienceList.length > 0">
               
            <div class="experience-item" v-for="(item, index) in jobExperienceList" :key="item.id || index">
                <div class="title">
                    <div class="job-name">
                        <span>{{ item.company }}</span>
                        <span>{{ item.position }}</span>
                    </div>
                    <div class="time">{{ item.startDate }}至{{ item.endDate }}</div>
                </div>
                <div class="detail">
                    {{ item.description || '尚未填写' }}
                    <div class="achievements"><span>{{ item.achievements || '尚未填写' }}</span></div>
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
        <div class="item empty-state" v-else>
            <div class="empty-content">
                <div class="empty-icon">💼</div>
                <div class="empty-text">尚未填写工作经历</div>
                <div class="empty-hint">点击上方"添加"按钮开始填写</div>
            </div>
        </div>
    </div>
    <div v-show="startEdit" class="editBox">
        <h3 v-if="currentForm.id>0">修改工作经历</h3>
        <h3 v-else>添加工作经历</h3>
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
                    <el-input class="white" v-model="currentForm.position" placeholder="您的职位名称"></el-input>
                    <!-- <el-select class="white" v-model="currentForm.job" placeholder="您入职公司的名称"></el-select> -->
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
                  <el-date-picker class="white" v-model="currentForm.startDate" @change="changeStartTime" style="width: 100%;height: 52px;"
                            type="date" value-format="YYYY-MM-DD" placeholder="选择入职时间" />
                   
                    <!-- <el-select class="white" v-model="currentForm.startTime" placeholder="选择入职时间">
                        <el-option></el-option>
                    </el-select> -->
                    <span>至</span>
                    <el-date-picker class="white" v-model="currentForm.endDate" @change="changeLastTime" style="width: 100%;height: 52px;"
                    type="date" value-format="YYYY-MM-DD" placeholder="选择离职时间" />
                    <!-- <el-select class="white" v-model="currentForm.lastTime" placeholder="选择离职时间">
                        <el-option></el-option>
                    </el-select> -->
                </div>
            </div>
            <div class="column-item" style="grid-column: 3 / 1;">
                <div class="title">工作内容</div>
                <div class="item">
                    <TextareaBox v-model="currentForm.description" :max-len="3000"
                        :placeholder="'1.为老客户在线解决异议问题，维护更新客户信息\n2.通知高客参加活动及活动礼品领取登记\n3.为公司养老、医养业务板块发展新客户'">
                    </TextareaBox>
                </div>
            </div>
            <div class="column-item" style="grid-column: 3 / 1;">
                <div class="title">工作业绩(选填)</div>
                <div class="item">
                    <TextareaBox v-model="currentForm.achievements" :max-len="1000"
                        :placeholder="'展现完整、有吸引力的业绩，吸引更多的老板的关注\n如：\n1.取得的成绩\n2.实现的突破\n3.获得的表彰'"></TextareaBox>
                </div>
            </div>
        </div>
        <div class="sub-box">
            <div class="noneMe">
                <input v-model="isHidden" type="checkbox" @change="changeBox" class="golden">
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
    <SecondConfirmDel v-model="confirmModel1" @success="submitDel()"></SecondConfirmDel>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, computed, watch, toRefs } from 'vue'
import deepEqual from './general/deepequal'
import SecondConfirm from './SecondConfirm.vue'
import SecondConfirmDel from './SecondConfirmDel.vue'
import { addPositionItemAPI } from '@/apis/position';
import { delProjectExperiences } from '@/apis/user';
const emit = defineEmits(['currentForm', 'idd', 'status'])

const props = defineProps(['id', 'jobExperienceList'])
const form = defineModel()
const startEdit = ref(false)
const confirmModel =ref(false)
const confirmModel1 =ref(false)
const beforForm = ref({})
const isHidden = ref(false)
const idd = ref(0)

// 使用 computed 确保响应式更新
const jobExperienceList = computed(() => {
    return props.jobExperienceList || []
})

// 检查工作经历列表是否为空
watch(() => props.jobExperienceList, (newVal) => {
    if(!newVal || (Array.isArray(newVal) && newVal.length <= 0)){
        emit("status", 1)
    } else {
        emit("status", 0)
    }
}, { immediate: true })
const currentForm = ref({
    id: undefined,
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    department: '',
    description: '',
    achievements: '',
    isHideCurrentCompany:0
})
const clear = () => {
    currentForm.value = {
        id: undefined,
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        department: '',
        description: '',
        achievements: '',
        isHideCurrentCompany:0
    }
    beforForm.value = {
        id: undefined,
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        department: '',
        description: '',
        achievements: '',
        isHideCurrentCompany:0
    }
}

const addJobExperience = () => {
    clear()
    startEdit.value = true
    // 滚动到编辑框位置，确保编辑框可见
    setTimeout(() => {
        const editBox = document.getElementById(`editBox-${props.id}`)
        if (editBox) {
            editBox.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' })
        }
    }, 100)
}
const changeJobExperience = (item) => {
    beforForm.value = item
    currentForm.value = JSON.parse(JSON.stringify(item))
    startEdit.value = true
    // 滚动到编辑框位置，确保编辑框可见
    setTimeout(() => {
        const editBox = document.getElementById(`editBox-${props.id}`)
        if (editBox) {
            editBox.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' })
        }
    }, 100)
}
const delJobExperience = (item) => {
    idd.value = item.id
    confirmModel1.value = true
}
const submitDel = () => {
    emit("idd", idd.value)
}
//是否对公司隐藏我的信息
const changeBox = (e) => {
    if(isHidden==true){
        currentForm.value.isHideCurrentCompany = 1
    }else{
        currentForm.value.isHideCurrentCompany = 0
    }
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

const changeStartTime = (e) =>{
    const formattedDate = e.replace(/=/g, '-');
    currentForm.value.startDate = formattedDate
}

const changeLastTime = (e) =>{
    const formattedDate = e.replace(/=/g, '-');
    currentForm.value.endDate = formattedDate
}
const submit = () => {
    emit("currentForm", currentForm)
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

            &.empty-state {
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 40px 20px;
                min-height: 120px;

                .empty-content {
                    text-align: center;

                    .empty-icon {
                        font-size: 48px;
                        margin-bottom: 12px;
                        opacity: 0.5;
                    }

                    .empty-text {
                        font-size: 16px;
                        color: #666;
                        font-weight: 500;
                        margin-bottom: 8px;
                    }

                    .empty-hint {
                        font-size: 13px;
                        color: #999;
                    }
                }
            }
        }
    }
}

.editBox {
    position: relative;
    z-index: 10;
    border-radius: 20px;
    padding: 16px;
    background-color: #f8f8f8;
    margin-top: 24px;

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