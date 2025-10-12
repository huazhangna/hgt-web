<template>
    <div class="creation-item-box">
        <div class="left">
            <h3>成龙少儿编程</h3>
            <div class="tags-box">
                <div class="tag">少儿编程</div>
                <div class="tag">AI+课堂</div>
                <div class="tag">小投资大回报</div>
            </div>
        </div>
        <div class="middle">
            <span class="open">开放中</span>
        </div>
        <div class="right">
            <div class="btn">
                <span>管理</span>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.creation-item-box {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 32px;
    height: 133px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    .left {
        flex: 3;
        display: flex;
        flex-direction: column;
        gap: 8px;

        h3 {
            font-size: 22px;
        }

        .tags-box {
            display: flex;
            gap: 16px;
            align-items: center;

            .tag {
                font-size: 16px;
                padding: 4px 8px;
                background: #f0f0f0;
                border-radius: 4px;
            }
        }
    }

    .middle {
        flex: 1;

        span {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 18px;

            &.open::before {
                content: '';
                width: 9px;
                height: 9px;
                border-radius: 50%;
                background-color: #27c840;
            }
        }
    }

    .right {
        flex: 1;
        display: flex;
        justify-content: end;
        font-size: 18px;

        .btn {
            border-radius: 8px;
            padding: 8px 24px;
        }
    }

    &:hover {
        .right {
            .btn {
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
    }
}
</style>