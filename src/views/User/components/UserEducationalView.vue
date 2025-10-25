<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>教育经历</h3>
            <div class="edit" @click="addEducational">
                <img src="@/assets/images/添加 icon@2x.png"
                    style="height: 12px;vertical-align: middle;margin-right: 2px;">
                <span>添加</span>
            </div>
        </div>
        <div class="item">
            <div class="school-item" v-for="(item, index) in form" :key="index">
                <div class="school-info">
                    <img src="@/assets/images/学校 logo@2x.png" class="avatar">
                    <div class="info-box">
                        <div class="top">
                            <h3>{{ item.school }}</h3>
                            <span>{{ item.startTime }}-{{ item.lastTime }}</span>
                        </div>
                        <div class="sub">
                            <span>{{ item.major }}</span>
                            <span>{{ item.academic }}</span>
                        </div>
                    </div>
                </div>
                <div class="experience-box">
                    <h3>在校经历</h3>
                    <span>{{ item.experience }}</span>
                </div>
                <div class="edit">
                    <div class="btn" @click="changeEducational(item)">
                        <img src="@/assets/images/编辑 icon@2x.png"
                            style="height: 12px;vertical-align: middle;margin-right: 2px;">
                        <span>编辑</span>
                    </div>
                    <div class="btn" @click="delEducational(item)">
                        <span>删除</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div v-show="startEdit" class="editBox">
        <h3>添加教育经历</h3>
        <div class="column-box">
            <div class="column-item">
                <div class="title">学校名称</div>
                <div class="item">
                    <el-input class="white" v-model="currentForm.school" placeholder="例如: 清华大学"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">学历</div>
                <div class="item">
                    <el-select class="white" v-model="currentForm.academic" placeholder="选择学历"></el-select>
                </div>
            </div>
            <div class="column-item">
                <div class="title">专业</div>
                <div class="item">
                    <el-select class="white" v-model="currentForm.major" placeholder="例如：数字媒体艺术"></el-select>
                </div>
            </div>
            <div class="column-item">
                <div class="title">时间段</div>
                <div class="item">
                    <el-select class="white" v-model="currentForm.startTime" placeholder="选择年份"></el-select>
                    <span>至</span>
                    <el-select class="white" v-model="currentForm.lastTime" placeholder="选择年份"></el-select>
                </div>
            </div>
            <div class="column-item" style="grid-column: 3 / 1;">
                <div class="title">在校经历(选填)</div>
                <div class="item">
                    <TextareaBox v-model="currentForm.experience" :max-len="3000"
                        :placeholder="'1.在校获得的荣誉...\n2.所学的主要课程...\n3.在校担任的职位...'" :show-ai="true">
                    </TextareaBox>
                </div>
            </div>
        </div>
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
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, computed } from 'vue'
import deepEqual from './general/deepequal'
import SecondConfirm from './SecondConfirm.vue'

const props = defineProps(['id'])
const form = defineModel()
const startEdit = ref(false)
const confirmModel = ref(false)

const beforForm = ref({})
const currentForm = ref({
    id: undefined,
    school: '',
    academic: '',
    major: '',
    lastTime: '',
    startTime: '',
    experience: ''
})
const clear = () => {
    currentForm.value = {
        id: undefined,
        school: '',
        academic: '',
        major: '',
        lastTime: '',
        startTime: '',
        experience: ''
    }
    beforForm.value = {
        id: undefined,
        school: '',
        academic: '',
        major: '',
        lastTime: '',
        startTime: '',
        experience: ''
    }
}

const emit = defineEmits(['update', 'currentForm'])
const addEducational = () => {
    clear()
    startEdit.value = true
}
const changeEducational = (item) => {
    beforForm.value = item
    currentForm.value = JSON.parse(JSON.stringify(item))
    startEdit.value = true
}
const delEducational = (item) => {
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
    emit("currentForm", currentForm)
    // if (currentForm.value.id) {
    //     const index = form.value.findIndex(item => item.id == currentForm.value.id)
    //     console.log(index);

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

        .school-item {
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

            .school-info {
                display: flex;
                gap: 8px;
                margin-bottom: 16px;

                img.avatar {
                    width: 68;
                    height: 68px;
                }

                .info-box {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;

                    .top {
                        display: flex;
                        align-items: center;
                        gap: 16px;

                        h3 {
                            font-size: 20px;
                        }

                        span {
                            font-size: 16px;
                            color: #666666;
                        }
                    }

                    .sub {
                        display: flex;
                        font-size: 16px;
                        color: #666666;
                        gap: 16px;
                    }
                }
            }

            .experience-box {
                display: flex;
                flex-direction: column;
                gap: 8px;

                h3 {
                    font-size: 18px;
                }

                span {
                    font-size: 16px;
                }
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