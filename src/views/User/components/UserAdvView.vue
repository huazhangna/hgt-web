<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>个人优势</h3>
            <div class="edit" @click="startEdit = true">
                <span>编辑</span>
            </div>
        </div>
        <div class="item">
            {{ form.content || '尚未填写' }}
        </div>
    </div>
    <div v-show="startEdit" class="editBox">
        <h3>编辑个人优势</h3>
        <div class="column-box">
            <div class="column-item">
                <!-- <div class="title">求职类型</div> -->
                <el-form ref="formRef" :model="form" :rules="rules">
                <div class="item">                  
                    <el-form-item style="width:100%" prop="content">
                        <TextareaBox v-model="form.content"></TextareaBox>
                    </el-form-item>                          
                </div>
                </el-form>
            </div>
        </div>
        <div class="sub-box">
            <div class="btn" @click="cancel">取消</div>
            <div class="btn sub" @click="submit">保存</div>
        </div>
    </div>
    <!-- 二次确认弹窗 -->
    <SecondConfirm v-model="confirmModel" @success="startEdit = false"></SecondConfirm>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue';
import { ref, computed } from 'vue'
import SecondConfirm from './SecondConfirm.vue';
import deepEqual from './general/deepequal';

const props = defineProps(['id'])
const form = defineModel()
const formRef = ref()
const form_temp = ref(JSON.parse(JSON.stringify(form.value)))

const emit = defineEmits(['update'])
const minLength = 10  // 最少字符数
const cancel = () => {
    // 是否有未提交的数据
    if (!deepEqual(form.value, form_temp.value)) {
        confirmModel.value = true
        return
    }
    form_temp.value = JSON.parse(JSON.stringify(form.value))
    startEdit.value = false
}

// 校验规则
const rules = {
    content: [
        { 
            required: true, 
            message: '个人优势不能为空', 
            trigger: 'blur' 
        },
        {
            min: minLength,
            message: `个人优势至少需要${minLength}个字符`,
            trigger: 'blur'
        },

        {
            trigger: 'blur'
        }
    ]
}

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

const submit = async() => {
    await validateForm()
    form.value = JSON.parse(JSON.stringify(form_temp.value))
    console.log(form.value)
    emit('update', form.value)
    startEdit.value = false
}
const startEdit = ref(false)
const confirmModel = ref(false)
</script>

<style lang="scss" scoped>
.user-column-box {
    padding: 16px 16px;
    border-radius: 6px;

    &:hover {
        background-color: #f2f2f2;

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
        gap: 4px;
        font-size: 22px;

        h3 {
            font-size: 22px;
        }

        .edit {
            position: absolute;
            top: 50%;
            right: 0;
            transform: translateY(-50%);
            opacity: 0;
            font-size: 14px;
            padding: 4px 16px;
            background-image: var(--background-lightGolden2);
            border-radius: 28px;
            span{
                background-image: var(--background-golden);
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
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
        gap: 32px;
        font-size: 16px;
        white-space: pre-wrap;
        word-wrap: break-word;
    }
}

.editBox {
    border-radius: 20px;
    padding: 16px;
    background-color: #f8f8f8;

    .column-box {
        display: grid;
        grid-template-columns: 1fr;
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