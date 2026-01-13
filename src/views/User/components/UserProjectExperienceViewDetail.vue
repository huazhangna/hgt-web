<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>项目经历</h3>
        </div>
        <div class="item" v-if="form && form.length > 0">
            <div class="experience-item" v-for="(item, index) in form" :key="index">
                <div class="title">
                    <div class="project-name">
                        <span>{{ item.projectName || '项目名称尚未填写' }}</span>·<span>{{ item.role || '角色尚未填写' }}</span>
                    </div>
                    <div class="time">
                        <span v-if="item.startDate">{{ item.startDate }}至</span>
                        <span v-if="item.endDate != null && item.endDate != ''">{{ item.endDate }}</span>
                        <span v-else>至今</span>
                    </div>
                </div>
                <div class="detail">
                    {{ item.projectDescription || '项目描述尚未填写' }}
                </div>

            </div>
        </div>
        <div v-else>待完善</div>
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, computed } from 'vue'
import SecondConfirm from './SecondConfirm.vue'
import SecondConfirmDel from './SecondConfirmDel.vue'
import deepEqual from './general/deepequal'

const props = defineProps(['id'])
const form = defineModel()
const idd = ref(0)
const confirmModel = ref(false)
const confirmModel2 =ref(false)
const startEdit = ref(false)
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