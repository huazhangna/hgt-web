<template>
    <el-drawer :close-on-click-modal="false" size="50%" :class="{ roundedDrawer: true }" v-model="openDrawer"
        @close="closeFn">
        <template #title>
            <h3 style="padding: 10px 32px;border-bottom: 1px solid #666666;">编辑</h3>
        </template>
        <template #default>
            <PublishCooperationView v-if="id>0" :id="id"></PublishCooperationView>
            <PublishSpaceView v-else :id="id"></PublishSpaceView>
        </template>
    </el-drawer>
</template>

<script setup>
import { reactive, ref, computed, watch, inject } from 'vue';
import PublishCooperationView from './PublishCooperationView.vue';
import PublishSpaceView from './PublishSpaceView.vue';
const { closeEditFn } = inject('edit-model');
const openDrawer = defineModel()
const props = defineProps(['id'])

watch(
  () => props.id,
  (newVal, oldVal) => {
    console.log('id变化了：', '新值:', newVal, '旧值:', oldVal);
    // 可以在这里处理id变化后的逻辑，比如重新加载数据
  },
  { immediate: true } // 初始化时立即执行一次
)


// 关闭前提示
const closeFn = () => {
    ElMessageBox.confirm('还没有提交完成,是否关闭?')
        .then(() => {
            openDrawer.value = false
        })
}

</script>

<style lang="scss" scoped>
.roundedDrawer {
    position: relative;
    height: 100%;

    .drawer-box {
        display: flex;
        height: 100%;

        .close {
            position: absolute;
            right: 32px;
            top: 16px;
            width: 36px;
            height: 36px;
        }

        .pic {
            position: relative;
            width: 496px;
            height: 100%;

            .logo {
                position: absolute;
                display: flex;
                flex-direction: column;
                align-items: start;
                top: 84px;
                left: 56px;
                font-size: 32px;
                color: #000;
                font-weight: 800;

                img {
                    width: 172px;
                    height: 55px;
                    background-color: #000;
                }

                .logo-item {
                    display: flex;
                    justify-content: center;
                    align-items: start;
                    gap: 8px;

                    .sub {
                        display: inline-block;
                        font-size: 16px;
                        color: #fff;
                        padding: 6px 10px;
                        border-radius: 16px;
                        background-image: var(--background-golden);
                    }
                }
            }

            &::before {
                content: '';
                position: absolute;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 0;
                background-image: url('@/assets/images/发布图3@2x.png');
                background-position: center right;
                background-size: 100% 100%;
                background-repeat: no-repeat;
            }
        }

        .content {
            flex: 1;
            height: 100%;
            overflow: auto;
        }
    }

}
</style>