<template>
    <div class="box-card">
        <div class="left">
            <h3>找工作,就上和光通35</h3>
            <span>扫码打开和光通小程序<br />随时随地关注更多机会</span>
        </div>
        <div class="right">
            <img src="@/assets/images/二维码@2x.png" alt="" class="code">
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.box-card {
    height: 198px;
    display: flex;
    padding: 39px;
    justify-content: space-between;
    align-items: center;

    .left {
        h3 {
            font-size: 24px;
            margin-bottom: 16px;
        }

        span {
            font-size: 16px;
        }
    }

    .right {
        img.code {
            width: 120px;
            height: 120px;
        }
    }
}
</style>