<template>
    <div class="user-sub" v-show="!startEdit">
        <div class="username">
            <h3>{{ form.name }}</h3>
            <div class="edit" @click="startEdit = true">
                <img src="@/assets/images/编辑 icon@2x.png"
                    style="height: 12px;vertical-align: middle;margin-right: 2px;">
                编辑
            </div>
        </div>
        <div class="infoTag-box">
            <div class="item">
                <img src="@/assets/images/工作经验 icon@2x.png">
                <span>10年以上经验</span>
            </div>
            <div class="item">
                <img src="@/assets/images/学历 icon@2x.png">
                <span>{{ form.education }}</span>
            </div>
            <div class="item">
                <img src="@/assets/images/当前状态@2x.png">
                <span>{{ form.jobStatus }}</span>
            </div>
            <div class="item">
                <img src="@/assets/images/性别@2x.png">
                <span>{{ form.gender }}</span>
            </div>
            <div class="item">
                <img src="@/assets/images/电话 icon@2x.png">
                <span>{{ form.phone }}</span>
            </div>
            <div class="item">
                <img src="@/assets/images/邮箱 icon@2x.png">
                <span>{{ form.email }}</span>
            </div>
        </div>
    </div>
    <div class="editBox" v-show="startEdit">
        <h3>编辑个人信息</h3>
        <div class="column-box">
            <div class="column-item">
                <div class="title">姓名</div>
                <div class="item">
                    <el-input class="white" v-model="form.name" disabled></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">当前求职状态</div>
                <div class="item">
                    <el-select class="white" v-model="form.jobStatus"></el-select>
                </div>
            </div>
            <div class="column-item">
                <div class="title">性别</div>
                <div class="item">
                    <div :class="{ btn: true, select: form_temp.gender == '男' }" @click="form_temp.gender = '男'">
                        <span>男</span>
                    </div>
                    <div :class="{ btn: true, select: form_temp.gender == '女' }" @click="form_temp.gender = '女'">
                        <span>女</span>
                    </div>
                </div>
            </div>
            <div class="column-item">
                <div class="title">我的人才身份</div>
                <div class="item">
                    <el-select class="white" v-model="form_temp.identity"></el-select>
                </div>
            </div>
            <div class="column-item">
                <div class="title">参加工作时间</div>
                <div class="item">
                    <el-date-picker class="white" v-model="form_temp.startJobTime" style="width: 100%;height: 52px;"
                        type="date" placeholder="请选择出生年月日" />
                </div>
            </div>
            <div class="column-item">
                <div class="title">电话</div>
                <div class="item">
                    <el-input class="white" v-model="form_temp.phone"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">微信号(选填)</div>
                <div class="item">
                    <el-input class="white" v-model="form_temp.vx"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">邮箱(选填)</div>
                <div class="item">
                    <el-input class="white" v-model="form_temp.email"></el-input>
                </div>
            </div>
        </div>
        <div class="sub-box">
            <div class="btn" @click="cancel">取消</div>
            <div class="btn sub" @click="submit">保存</div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
const startEdit = ref(false)
const form = defineModel()
const form_temp = ref(JSON.parse(JSON.stringify(form.value)))

const emit = defineEmits(['update'])
const cancel = () => {
    form_temp.value = JSON.parse(JSON.stringify(form.value))
    startEdit.value = false
}
const submit = () => {
    form.value = JSON.parse(JSON.stringify(form_temp.value))
    emit('update', form.value)
    startEdit.value = false
}
</script>

<style lang="scss" scoped>
.user-sub {
    display: flex;
    flex-direction: column;
    gap: 13px;

    &:hover {
        .username {
            .edit {
                opacity: 1;
            }
        }
    }

    .username {
        display: flex;
        align-items: center;

        h3 {
            font-size: 30px;
            padding: 0 16px;
        }

        .edit {
            opacity: 0;
            font-size: 14px;
            padding: 4px 16px;
            background-color: #e0e0e0;
            border-radius: 28px;
        }
    }

    .infoTag-box {
        display: flex;
        align-items: center;
        gap: 24px;
        font-size: 16px;
        padding: 0 16px;

        .item {
            display: flex;
            justify-content: center;
            align-items: center;

            img {
                width: 16px;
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
                gap: 24px;

                .btn {
                    z-index: 1;
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    height: 52px;
                    background: #fff;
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

                        &::before {
                            content: '';
                            position: absolute;
                            z-index: -1;
                            top: -1px;
                            left: -1px;
                            right: -1px;
                            bottom: -1px;
                            background: linear-gradient(90deg, #b58542, #dfbd81);
                            border-radius: 8px;
                            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            mask-composite: exclude;
                            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            -webkit-mask-composite: xor;
                            padding: 1px;
                        }
                    }
                }
            }
        }
    }

    .sub-box {
        display: flex;
        justify-content: end;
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
</style>