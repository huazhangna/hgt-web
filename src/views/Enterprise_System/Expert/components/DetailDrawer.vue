<template>
    <el-drawer @before-close="closeFn" size="70%" class="roundedDrawer removeTitle" v-model="openDrawer">
        <template #default>
            <div class="base-drawer-box">
                <div class="left">
                    <DetailContent></DetailContent>
                </div>
                <div class="right">
                    123
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import DetailContent from './DetailContent.vue';

const openDrawer = defineModel()
</script>

<style lang="scss" scoped>
.roundedDrawer {
    .base-drawer-box {
        display: flex;
        height: 100%;

        &:hover {
            .left {
                &::-webkit-scrollbar-thumb {
                    background-color: #c1c1c1;
                }
            }
        }

        .left {
            flex: 2;
            flex-shrink: 0;
            height: calc(100% - 24px);
            overflow: auto;
            margin-top: 24px;
            padding-left: 20px;

            &::-webkit-scrollbar-thumb {
                background-color: transparent;
            }
        }

        .right {
            flex: 1.13;
            flex-shrink: 0;
            background-color: #f7f7f7;
        }
    }
}
</style>