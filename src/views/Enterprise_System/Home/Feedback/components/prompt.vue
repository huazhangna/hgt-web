<template>
  <div class="promp">
    <div style="display:flex; align-items: center;">
      <img class="help_icon" src="@/assets/images/意见反馈提示 icon@2x.png" />
      提交后，客服会在48小时内回复的您的意见反馈
    </div>
    <img class="close_icon" src="@/assets/images/menu _ close_big_1@2x.png" />
  </div>
</template>

<script>

</script>

<style lang="scss" scoped>
.promp{
    width: 100%;
    height: 40px;
    background: linear-gradient(90deg,rgba(181, 133, 66, 0.1), rgba(223, 189, 129, 0.1) 100%);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    padding: 0 30px;

    img.close_icon{
        width: 20px;
        height: 20px;
    }
    .help_icon{
      width: 18px;
      height: 18px;
      margin-right: 5px;
    }
}
</style>