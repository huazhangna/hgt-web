<template>
    <el-drawer @before-close="closeFn" size="66%" class="roundedDrawer removeTitle" v-model="openDrawer">
        <template #default>
            <UserChat v-if="identity === '用户'" v-model="openDrawer" :isHRMode="isHRMode"></UserChat>
        </template>
    </el-drawer>
</template>

<script setup>
import { ref, defineProps } from 'vue';
import UserChat from './User/UserChat.vue';
const openDrawer = defineModel()
const identity = ref('用户');

const props = defineProps({
  isHRMode: {
    type: Boolean,
    default: false, // 用户端默认 false
  },
});
const closeFn = function () {
    console.log(1);
}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    position: relative;
    height: 100%;
}
</style>