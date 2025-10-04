<template>
  <div class="base-content">
    <el-config-provider :locale="zhCn">
      <RouterView></RouterView>
    </el-config-provider>
  </div>
</template>

<script setup>
import { ElConfigProvider } from 'element-plus';

import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { useUserStore } from './stores/user';
import { GetUserDetailAPI } from './apis/user';
const userStore = useUserStore()
if (userStore.getToken()) {
  GetUserDetailAPI().then((res) => {
    console.log(res);
    userStore.setInfo({ ...userStore.userInfo, ...res.data.user })
  })
}
</script>

<style lang="scss" scoped>
.base-content {
  box-sizing: border-box;
  width: 100vw;
  height: 100vh;
  overflow: auto;

  .base-router {
    width: 100%;
    height: 100%;
  }
}

.base-content::-webkit-scrollbar {
  display: none;
}
</style>