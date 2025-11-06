<template>
    <div class="base-talent-box">
        <div class="top">
            <h3>人才推荐</h3>
            <div class="change-box">
                <span>换一批</span>
                <img src="@/assets/images/更新 icon@2x.png">
            </div>
        </div>
        <div class="talent-list">
            <div class="item">
                <img src="@/assets/images/头像3@2x.png" class="avatar">
                <div class="talent-item-info">
                    <h3>宋晓飞</h3>
                    <span>专业月嫂·10年+</span>
                    <span class="btn">关注</span>
                </div>
            </div>
            <div class="item">
                <img src="@/assets/images/头像3@2x.png" class="avatar">
                <div class="talent-item-info">
                    <h3>宋晓飞</h3>
                    <span>专业月嫂·10年+</span>
                    <span class="btn">关注</span>
                </div>
            </div>
            <div class="item">
                <img src="@/assets/images/头像3@2x.png" class="avatar">
                <div class="talent-item-info">
                    <h3>宋晓飞</h3>
                    <span>专业月嫂·10年+</span>
                    <span class="btn">关注</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.base-talent-box {
    padding: 32px;
    background: #fafafa;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    gap: 24px;

    .top {
        display: flex;
        justify-content: space-between;
        align-items: center;

        h3 {
            font-size: 24px;
        }

        .change-box {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 16px;
            color: #666666;

            img {
                width: 17px;
                height: 17px;
            }
        }
    }

    .talent-list {
        display: grid;
        grid-template-columns: repeat(3, 1fr);

        .item {
            display: flex;
            gap: 8px;

            img.avatar {
                width: 78px;
                height: 78px;
                border-radius: 50%;
            }

            .talent-item-info {
                display: flex;
                flex-direction: column;

                h3 {
                    font-size: 18px;
                }

                span {
                    font-size: 14px;
                    color: #666666;

                    &.btn {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin-top: 4px;
                        gap: 2px;
                        width: 84px;
                        height: 28px;
                        background: rgba(224, 224, 224, 0.30);
                        border-radius: 4px;

                        &::before {
                            content: '';
                            width: 12px;
                            height: 12px;
                            background-size: 100% 100%;
                            background-image: url('@/assets/images/添加 icon@2x.png');
                        }
                    }
                }
            }
        }
    }
}
</style>