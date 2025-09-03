<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title">
            <h3>{{ form.title }}</h3>
            <div class="edit">
                <img src="@/assets/images/添加 icon@2x.png"
                    style="height: 12px;vertical-align: middle;margin-right: 2px;">
                <span>添加</span>
            </div>
        </div>
        <div class="item">
            <ExpandBox_Shrink v-if="form.imgList" :img-list="form.imgList" :page-num="1"></ExpandBox_Shrink>
            <div class="text">
                {{ form.content }}
            </div>
            <div class="edit">
                <div class="btn">
                    <img src="@/assets/images/编辑 icon@2x.png"
                        style="height: 12px;vertical-align: middle;margin-right: 2px;">
                    <span>编辑</span>
                </div>
                <div class="btn">
                    <span>删除</span>
                </div>
            </div>
        </div>
    </div>
    <div v-show="startEdit" class="editBox">
        <h3>添加资格证书</h3>
        <div class="column-box">
            <div class="column-item">
                <div class="title">资格证书</div>
                <div class="item">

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
import ExpandBox_Shrink from '@/components/ExpandBox_Shrink.vue'
import { ref, computed } from 'vue'
const form = defineModel()
const form_temp = ref(JSON.parse(JSON.stringify(form.value)))
const startEdit = ref(false)

const currentForm = ref({
    id: undefined,
    name: ''
})
const clear = () => {
    currentForm.value = {
        id: undefined,
        name: ''
    }
}

const emit = defineEmits(['update'])
const addCertificate = () => {
    clear()
    startEdit.value = true
}
const changeCertificate = (item) => {
    currentForm.value = JSON.parse(JSON.stringify(item))
    startEdit.value = true
}
const delCertificate = (item) => {
    form.value = form.value.filter((i) => i.id !== item.id)
}

const cancel = () => {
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
        margin-bottom: 16px;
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
            border-radius: 28px;
            background: #f2f2f2;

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
        padding: 16px 16px;
        position: relative;
        gap: 8px;
        font-size: 16px;
        border-radius: 6px;
        white-space: pre-wrap;
        word-wrap: break-word;

        &:hover {
            background-color: #f2f2f2;

            .edit {
                opacity: 1;
            }
        }

        .text {
            font-size: 16px;
            word-wrap: break-word;
            white-space: pre-wrap;
        }

        .edit {
            position: absolute;
            display: flex;
            gap: 16px;
            top: 30px;
            right: 16px;
            transform: translateY(-50%);
            opacity: 0;

            .btn {
                font-size: 14px;
                padding: 4px 16px;
                border-radius: 28px;
                background: #e0e0e0;

                span {
                    color: #000000;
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