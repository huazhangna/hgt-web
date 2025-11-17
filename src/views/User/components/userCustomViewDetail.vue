<template>
    <div class="user-column-box" v-show="!startEdit" :id="id">
        <div class="user-column" v-for="(form, index) in forms" :key="index">
            <div class="nav-title">
                <h3>{{ form.title }}</h3>
            </div>
            <div class="item">
                <ExpandBox_Shrink v-if="form.imgList" :img-list="showImgList(form)" :page-num="1"></ExpandBox_Shrink>
                <div class="text">
                    {{ form.content }}
                </div>
                <!-- <div class="edit">
                    <div class="btn" @click="updateCustomCustom(form)">
                        <img src="@/assets/images/编辑 icon@2x.png"
                            style="height: 12px;vertical-align: middle;margin-right: 2px;">
                        <span>编辑</span>
                    </div>
                    <div class="btn" @click="delCustomItem(form)">
                        <span>删除</span>
                    </div>
                </div> -->
            </div>
        </div>
        <!-- <div class="edit" @click="addCustom">
            <img src="@/assets/images/添加 icon@2x.png" style="height: 12px;vertical-align: middle;margin-right: 2px;">
            <span>添加</span>
        </div> -->
    </div>
    <!-- <div v-show="startEdit" class="editBox">
        <h3>自定义添加</h3>
        <div class="column-box">
            <div class="column-item">
                <div class="title">添加名称</div>
                <div class="item">
                    <el-input v-model="currentForm.title" class="white" placeholder="例如：我的作品"></el-input>
                </div>
            </div>
            <div class="column-item" style="grid-column: 1 / 3;">
                <div class="title">添加名称</div>
                <div class="item">
                    <TextareaBox v-model="currentForm.content" placeholder="输入你所添加的，自定义版块介绍..." :max-len="1000"
                        :show-ai="true"></TextareaBox>
                </div>
            </div>
            <div class="column-item" style="grid-column: 1 / 3;">
                <div class="title">添加照片(选填)</div>
                <div class="item">
                    <UploadPicView v-model="currentForm.imgList" @uploadItem="handleUpload" @delItem="handleDelete">
                    </UploadPicView>
                </div>
            </div>
        </div>
        <div class="sub-box">
            <div class="btn" @click="cancel">取消</div>
            <div class="btn sub" @click="submit">保存</div>
        </div>
    </div> -->
    <!-- 二次确认弹窗 -->
    <SecondConfirm v-model="confirmModel" @success="startEdit = false"></SecondConfirm>
</template>

<script setup>
import ExpandBox_Shrink from '@/components/ExpandBox_Shrink.vue'
import TextareaBox from '@/components/TextareaBox.vue'
import { ref, computed } from 'vue'
import UploadPicView from './UploadPicView.vue'
import SecondConfirm from './SecondConfirm.vue'
import deepEqual from './general/deepequal'

const props = defineProps(['id'])
const forms = defineModel({ default: [] })
// 暂存进度
const beforForm = ref({})
const confirmModel = ref(false)
const startEdit = ref(false)

const showImgList = (item) => {
    return item.imgList.map(i => i.path)
}
const currentForm = ref({
    id: undefined,
    title: '',
    content: '',
    imgList: []
})
const clear = () => {
    beforForm.value = {
        id: undefined,
        title: '',
        content: '',
        imgList: []
    }
    currentForm.value = {
        id: undefined,
        title: '',
        content: '',
        imgList: []
    }
}

const emit = defineEmits(['update'])

const addCustom = () => {
    clear()
    startEdit.value = true
}
const updateCustomCustom = (item) => {
    clear()
    startEdit.value = true
    beforForm.value = item
    currentForm.value = JSON.parse(JSON.stringify(item))
}

// 上传图片
const handleUpload = (e) => {
    console.log(e);
}

// 删除图片
const handleDelete = (e) => {
    console.log(e);
}

const delCustomItem = (form) => {
    forms.value = forms.value.filter((item) => item.id !== form.id)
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
        const index = forms.value.findIndex((item) => item.id == currentForm.value.id)
        if (index == -1) return startEdit.value = false
        forms.value[index] = currentForm.value
    } else {
        currentForm.value.id = +new Date()
        forms.value.push(currentForm.value)
        console.log(currentForm.value);
    }
    clear()
    startEdit.value = false
}

</script>

<style lang="scss" scoped>
.user-column-box {
    display: flex;
    flex-direction: column;
    position: relative;
    gap: 32px;
    border-radius: 6px;


    &:hover {
        .edit {
            opacity: 1;
        }
    }

    .edit {
        position: absolute;
        top: 16px;
        right: 32px;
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

    .nav-title {
        display: flex;
        align-items: center;
        font-weight: 800;
        margin-bottom: 16px;
        padding: 0 16px;
        gap: 4px;
        font-size: 22px;

        h3 {
            font-size: 22px;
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

       /* &:hover {
            background-color: #f2f2f2;

            .edit {
                opacity: 1;
            }
        }*/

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