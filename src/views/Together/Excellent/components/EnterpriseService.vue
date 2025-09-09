<template>
    <div class="card-box">
        <div class="pic"></div>
        <div class="sub">
            <h3>数字孪生系统</h3>
            <div class="description">
                <span>2000</span>元起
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
    height: 194px;
    border: 1px solid #e0e0e0;
    border-radius: 20px;

    .pic {
        height: 113px;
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
            font-size: 18px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            min-width: 0;
        }

        .description {
            font-size: 16px;
            color: #f33535;
            span{
                font-weight: 800;
            }
        }
    }
}
</style>