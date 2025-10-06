<template>
    <div class="collection-item-box">
        <div class="top">
            <div class="top-left">
                <h3>电商客服经理</h3>
                <div class="sub">
                    <h3 class="salary">7-12K</h3>
                    <div class="tags-box">
                        <div class="tag">本科</div>
                        <div class="tag">全职</div>
                        <div class="tag">五险一金</div>
                    </div>
                </div>
            </div>
            <div class="top-right">
                <div class="btn">
                    <span>取消收藏</span>
                </div>
                <div class="more">
                    <img src="@/assets/images/更多_icon@2x.png" class="more-icon">
                </div>
            </div>
        </div>
        <div class="bottom">
            <div class="hr-info">
                <img src="@/assets/images/头像1@2x.png" class="avatar">
                王女士
            </div>
            <span>人事</span>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.collection-item-box {
    display: flex;
    flex-direction: column;
    height: 186px;
    background: #ffffff;
    border-radius: 30px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    &:hover {
        .top {
            .top-right {
                .btn {
                    background-image: var(--background-lightGolden3);
                    border: none;

                    span {
                        font-weight: 800;
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }
                }
            }
        }
    }

    .top {
        flex: 1;
        flex-shrink: 0;
        padding: 0 32px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .top-left {
            flex: 2;
            display: flex;
            flex-direction: column;
            gap: 24px;

            h3 {
                font-size: 22px;

                &.salary {
                    color: #FF5F57;
                }
            }

            .sub {
                display: flex;
                align-items: center;
                gap: 16px;

                .tags-box {
                    display: flex;
                    gap: 16px;

                    .tag {
                        font-size: 16px;
                        padding: 4px 8px;
                        background: #f0f0f0;
                        border-radius: 4px;
                        color: #666666;
                    }
                }
            }
        }

        .top-right {
            flex: 1;
            display: flex;
            justify-content: end;
            align-items: center;
            gap: 24px;
            width: 290px;

            .btn {
                border-radius: 8px;
                padding: 8px 32px;
                border: 1px solid #e0e0e0;

                span {
                    font-size: 16px;
                }
            }

            .more {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 40px;
                height: 40px;
                border-radius: 8px;
                border: 1px solid #e0e0e0;

                img.more-icon {
                    width: 24px;
                    height: 24px;
                }
            }
        }
    }

    .bottom {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        height: 53px;
        padding: 0 33px;
        gap: 16px;
        font-size: 16px;

        .hr-info {
            display: flex;
            gap: 4px;

            img.avatar {
                width: 23px;
                height: 23px;
                background: #ffffff;
                border-radius: 4px;
            }
        }
    }
}
</style>