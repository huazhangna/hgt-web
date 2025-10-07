<template>
    <div class="follow-item-box">
        <div class="user-info">
            <img src="@/assets/images/头像2222@2x.png" class="avatar" />
            <div class="user-info-sub">
                <h3>李小龙</h3>
                <span>丑团工程师·10年+</span>
            </div>
        </div>
        <div class="submit-btn">
            <span>发消息</span>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.follow-item-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    height: 361px;
    padding-bottom: 33px;
    background-color: #ffffff;
    background-image: url('@/assets/images/bj2@2x.png');
    background-repeat: no-repeat;
    background-size: 101% auto;
    background-position: center top;
    border-radius: 30px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    &:hover {
        .submit-btn {
            background-image: var(--background-lightGolden3);

            span {
                font-weight: 800;
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                background-image: var(--background-golden);
            }
        }
    }

    .user-info {
        display: flex;
        align-items: center;
        flex-direction: column;
        gap: 16px;
        margin-top: 48px;

        img.avatar {
            width: 108px;
            height: 108px;
            object-fit: contain;
            border-radius: 50%;
            overflow: hidden;
        }

        .user-info-sub {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;

            h3 {
                font-size: 22px;
            }

            span {
                font-size: 18px;
                color: #666666;
            }
        }
    }

    .submit-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 225px;
        height: 57px;
        background: #f7f7f7;
        border-radius: 10px;
    }
}
</style>