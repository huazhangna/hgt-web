<template>
    <div class="card-box">
        <div class="pic"></div>
        <div class="sub">
            <h3>西安城市消防数字孪生系统</h3>
            <div class="description">
                消防充分利用物联网感知体系,建立消防大数据中心,积极开展消防互联互防互联互防互联互
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.card-box {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 263px;
    border: 1px solid #e0e0e0;
    border-radius: 20px;

    .pic {
        height: 155px;
        border-radius: 20px 20px 0 0;
        background-image: url(@/assets/images/服务图3.png);
        background-size: cover;
        background-color: #e0e0e0;
    }

    .sub {
        flex: 1;
        width: 100%;
        padding: 16px 22px;

        h3 {
            max-width: 230px;
            font-size: 16px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            min-width: 0;
        }

        .description {
            display: -webkit-box;
            line-clamp: 2;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            max-height: 2.8em;
            font-size: 14px;
        }
    }
}
</style>