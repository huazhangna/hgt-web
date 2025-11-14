<template>
    <el-drawer v-model="openDrawer" size="21%" class="roundedDrawer">
        <template #header>
            <h3 style="padding-left: 40px;">编辑地址</h3>
        </template>
        <template #default>
            <div class="base-content">
                <!-- <div class="tip">请填写真实地址，若查实造假，账号将被冻结。</div> -->
                <div class="content">
                    <!-- <div class="edit-item">
                        <div class="edit-title">工作城市</div>
                        <div class="item">
                            <el-select class="white" v-model="query.city" placeholder="请输入工作地址"></el-select>
                        </div>
                    </div>
                    <div class="edit-item">
                        <div class="edit-title">工作地点</div>
                        <div class="item">
                            <el-input clearable class="white" v-model="query.address" placeholder="请输入工作地点"></el-input>
                        </div>
                    </div> -->
                    <div class="edit-item">
                        <div class="edit-title">详细地址</div>
                        <div class="item">
                            <TextareaBox v-model="query.detail"  placeholder="请输入省、市、区、街道、门牌号"></TextareaBox>
                            <!-- <el-input clearable class="white" v-model="query.detail"  placeholder="请输入详细地址"></el-input> -->
                        </div>
                    </div>
                    <div class="edit-item map"></div>
                    <div class="edit-item">
                        <div class="btn">保存</div>
                    </div>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { ref } from 'vue';
const openDrawer = defineModel()
import TextareaBox from '@/components/TextareaBox.vue';
const query = ref({
    city: '',
    address: '',
    detail: ''
})
</script>

<style lang="scss" scoped>
.base-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    gap: 24px;
    background-color: #f5f6fa;

    .tip {
        width: 100%;
        font-size: 14px;
        padding: 10px;
        padding-left: 32px;
        background: var(--background-lightGolden2);
    }

    .content {
        display: flex;
        flex-direction: column;
        width: 100%;
        gap: 24px;
        padding: 24px 32px;

        .edit-item {
            display: flex;
            flex-direction: column;
            gap: 8px;

            .edit-title {
                font-size: 18px;
                color: #666666;
            }
            .btn{
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 16px;
                color: #fff;
                background-image: var(--background-golden);
                border-radius: 8px;
                height: 46px;
            }

            &.map {
                background-color: #e2e2e2;
                height: 178px;
            }
        }
    }

}
</style>