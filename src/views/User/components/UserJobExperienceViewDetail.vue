<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>工作经历</h3>
            

        </div>
       
        <div class="item" v-if="form.workExperienceVOs">
          
            <div class="experience-item" v-for="(item, index) in form.workExperienceVOs" :key="index">
                <div class="title">
                    <div class="job-name">
                        <span>{{ item.company || '公司名称尚未填写' }}</span>
                        <span>{{ item.position || '职位名称尚未填写' }}</span>
                    </div>
                    <div class="time">
                        <span v-if="item.startDate">{{ item.startDate.substring(0,7) }}至</span>
                        <span v-if="item.endDate != null && item.endDate != ''">{{ item.endDate.substring(0,7) }}</span>
                        <span v-else>至今</span>
                    </div>
                </div>
                <div class="detail">
                    {{ item.description }}
                </div>
            </div>
        </div>
      
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, computed } from 'vue'
import deepEqual from './general/deepequal'
import SecondConfirm from './SecondConfirm.vue'
import SecondConfirmDel from './SecondConfirmDel.vue'
import { addPositionItemAPI } from '@/apis/position';
import { delProjectExperiences } from '@/apis/user';
const emit = defineEmits(['currentForm', 'idd'])

const props = defineProps(['id'])
const form = defineModel()
const startEdit = ref(false)
const confirmModel =ref(false)
const confirmModel1 =ref(false)
const beforForm = ref({})
const isHidden = ref(false)
const idd = ref(0)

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