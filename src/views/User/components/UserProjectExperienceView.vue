<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>项目经历</h3>
            <div class="edit" @click="addProjectExperience">
                <img src="@/assets/images/添加 icon@2x.png"
                    style="height: 12px;vertical-align: middle;margin-right: 2px;">
                <span>添加</span>
            </div>
        </div>
        <div class="item">
            <div v-if="projectExperienceList.length==0">
                尚未填写
            </div>
            <div v-else>
                <div class="experience-item" v-for="(item, index) in projectExperienceList" :key="index">
                    <div class="title">
                        <div class="project-name">
                            <span>{{ item.projectName }}</span>·<span>{{ item.role }}</span>
                        </div>
                        <div class="time">{{ item.startDate }}至{{ item.endDate }}</div>
                    </div>
                    <div class="detail">
                        {{ item.projectDescription || '项目描述尚未填写' }}
                    </div>
                    <div class="edit">
                        <div class="btn" @click="changeProjectExperience(item)">
                            <span>
                                <img src="@/assets/images/编辑 icon@2x.png" style="height: 12px;vertical-align: middle;">
                                编辑
                            </span>
                        </div>
                        <div class="btn" @click="delProjectExperience(item)">
                            <img src="@/assets/images/删除 icon@2x.png" style="height: 12px;vertical-align: middle;">
                            <span>删除</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
    <div v-show="startEdit" class="editBox">
        <h3 v-if="currentForm.id>0">修改项目经历</h3>
        <h3 v-else>添加项目经历</h3>
        <el-form class="column-box" :model="currentForm" :rules="rules" ref="formRef">
            <div class="column-item">
                <div class="title">项目名称</div>
                <div class="item">
                    <el-input class="white" v-model="currentForm.projectName" placeholder="您开发的项目名称"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">项目角色</div>
                <div class="item">
                    <el-input class="white" v-model="currentForm.role" placeholder="您入职的项目角色"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">所属职位(选填)</div>
                <div class="item">
                    <el-input class="white" v-model="currentForm.position" placeholder="您所在的部门"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">项目开始时间</div>
                <div class="item">
                    <el-form-item prop="startDate">
                        <el-date-picker class="white" v-model="currentForm.startDate" @change="changeStartTime" style="width: 100%;height: 52px;"
                        type="date" value-format="YYYY-MM-DD" placeholder="选择年月" />                        
                    </el-form-item>

                    <!-- <el-select class="white" v-model="currentForm.startTime" placeholder="选择年月">
                        <el-option></el-option>
                    </el-select> -->
                    <span>至</span>
                    <el-form-item >
                        <el-date-picker class="white" v-model="currentForm.endDate" @change="changeLastTime" style="width: 100%;height: 52px;"
                        type="date" value-format="YYYY-MM-DD" placeholder="选择年月" />
                    </el-form-item>
                    <!-- <el-select class="white" v-model="currentForm.lastTime" placeholder="选择年月">
                        <el-option></el-option>
                    </el-select> -->
                </div>
            </div>
            <div class="column-item" style="grid-column: 3 / 1;">
                <div class="title">项目描述</div>
                <div class="item">
                    <TextareaBox v-model="currentForm.projectDescription" :max-len="3000"
                        :placeholder="'介绍该项目，向面试官展示您的项目经验\n例如：\n1.项目描述...\n2.人员分工...\n3.我的分工...'">
                    </TextareaBox>
                </div>
            </div>
            <div class="column-item" style="grid-column: 3 / 1;">
                <div class="title">工作业绩(选填)</div>
                <div class="item">
                    <TextareaBox v-model="currentForm.achievements" :max-len="1000"
                        :placeholder="'展现您工作中取得的成绩\n如：\n1.获得了多少用户\n2.帮助了企业获得进步'"></TextareaBox>
                </div>
            </div>
        </el-form>
        <div class="sub-box">
            <div class="noneMe"></div>
            <div class="btnBox">
                <div class="btn" @click="cancel">取消</div>
                <div class="btn sub" @click="submit">保存</div>
            </div>
        </div>
    </div>
    <!-- 二次确认弹窗 -->
    <SecondConfirm v-model="confirmModel" @success="startEdit = false"></SecondConfirm>
    <SecondConfirmDel v-model="confirmModel2" @success="submitDel()"></SecondConfirmDel>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, reactive, computed } from 'vue'
import SecondConfirm from './SecondConfirm.vue'
import SecondConfirmDel from './SecondConfirmDel.vue'
import deepEqual from './general/deepequal'

const emit = defineEmits(['update', 'ststus'])
const props = defineProps(['id', 'projectExperienceList'])
const form = defineModel()
const idd = ref(0)
const formRef = ref()
const confirmModel = ref(false)
const confirmModel2 =ref(false)
const startEdit = ref(false)
if(props.projectExperienceList.length<=0 ){
    emit("status", 1)
}
// 记录之前数据
const beforForm = ref({})

const currentForm = ref({
    id: undefined,
    projectName: '',
    role: '',
    startDate: '',
    endDate: '',
    department: '',
    projectDescription: '',
    achievements: ''
})
const clear = () => {
    currentForm.value = {
        id: undefined,
        projectName: '',
        role: '',
        startDate: '',
        endDate: '',
        department: '',
        projectDescription: '',
        achievements: ''
    }
    beforForm.value = {
        id: undefined,
        projectName: '',
        role: '',
        startDate: '',
        endDate: '',
        department: '',
        projectDescription: '',
        achievements: ''
    }
}

const rules = reactive({
    startDate: [
        { required: true, message: '请输入项目开始时间', trigger: 'change' }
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

const addProjectExperience = () => {
    clear()
    startEdit.value = true
}
const changeProjectExperience = (item) => {
    beforForm.value = item
    currentForm.value = JSON.parse(JSON.stringify(item))
    startEdit.value = true
}
const delProjectExperience = (item) => {
   
    idd.value = item.id
    confirmModel2.value = true
    //form.value = form.value.filter((i) => i.id !== item.id)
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
    currentForm.value.startTime = formattedDate
}

const changeLastTime = (e) =>{
    const formattedDate = e.replace(/=/g, '-');
    currentForm.value.lastTime = formattedDate
}

const submit = async() => {
    await validateForm()
    emit("currentForm", currentForm)
    // if (currentForm.value.id) {
    //     const index = form.value.findIndex(item => item.id == currentForm.value.id)
    //     if (index == -1) return startEdit.value = false
    //     form.value[index] = currentForm.value
    // } else {
    //     const ids = form.value.map((item) => item.id)
    //     const maxid = Math.max(...ids)
    //     currentForm.value.id = maxid + 1
    //     form.value.push(currentForm.value)
    // }
    clear()
    startEdit.value = false
}

const submitDel = () => {
    emit("idd", idd.value)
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

                .project-name {
                    display: flex;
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