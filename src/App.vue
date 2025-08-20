<template>
  <div class="nav-title" :class="{ 'nav-theme-black': $route.meta.theme === 'black' }">
    <div class="nav-bar w">
      <div class="left-nav">
        <div class="logo-container">
          <img src="./assets/images/和光通35@2x.png" @click="$router.push('/')" alt="和光通" class="logo">
        </div>
        <div class="nav-links">
          <RouterLink to="/home">首页</RouterLink>
          <RouterLink to="/position">职位</RouterLink>
          <RouterLink to="/talent">人才</RouterLink>
          <RouterLink to="/together">共创</RouterLink>
          <RouterLink to="/square">广场</RouterLink>
        </div>
      </div>
      <div class="right-actions">
        <span>我要招聘</span>
        <a class="gold-outline-button" @click="modelRef = true">登录/注册</a>
      </div>
    </div>
  </div>
  <div class="router-content">
    <RouterView></RouterView>
  </div>
  <LoginModel v-model="modelRef"></LoginModel>
</template>

<script setup>
import { ref } from 'vue';
import LoginModel from './components/LoginModel.vue';
const modelRef = ref(false)
</script>

<style lang="scss">
.nav-title {
  user-select: none;
  width: 100vw;
  height: 64px;
  background-color: #fff;

  .nav-bar {
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .left-nav {
      display: flex;
      align-items: center;
      height: 100%;

      .logo-container {
        height: 42px;
        width: 124px;
        margin-right: 90px;

        img {
          width: 100%;
          height: 100%;
        }
      }
    }

    .nav-links {
      a {
        display: inline-block;
        padding: 0 5px;
        line-height: 64px;
        height: 64px;
        font-size: 20px;
        font-family: "PingFang SC", "PingFang SC-400";
        font-weight: 400;
        text-align: left;
        color: #666666;
        margin: 0 20px;

        &.router-link-exact-active {
          position: relative;
          background: var(--background-golden);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;

          &::after {
            position: absolute;
            display: block;
            content: '';
            bottom: 0;
            left: 0;
            width: 100%;
            height: 3px;
            border-radius: 3px;
            background-color: #b58542;
          }
        }
      }
    }

    .right-actions {
      display: flex;
      align-items: center;
      font-size: 20px;
      font-family: "PingFang SC", "PingFang SC-400";
      font-weight: 400;
      text-align: left;
      color: #666666;
    }

    .gold-outline-button {
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 18px;
      margin-left: 40px;
      color: #fff;
      width: 120px;
      height: 45px;
      background-image: linear-gradient(90deg, #b58542, #dfbd81 100%);
      border-radius: 45px;
    }
  }
}

.router-content {
  box-sizing: border-box;
  width: 100vw;
  overflow: auto;
  height: calc(100vh - 64px);
}

.router-content::-webkit-scrollbar {
  display: none;
}
</style>
