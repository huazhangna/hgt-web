<template>
    <div class="box-card">
        <div class="title">
            <h3>精选职位推荐</h3>
            <div class="moreBox">
                <span>换一批</span>
                <img class="update" src="@/assets/images/更新 icon@2x.png">
            </div>
        </div>
        <div class="recommendBox">
            <div class="item">
                <div class="title">
                    <h3>客服经理</h3>
                    <h3 class="salary">8-12k</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>爵冠口腔</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <h3>客服经理</h3>
                    <h3 class="salary">8-12k</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>爵冠口腔</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <h3>客服经理</h3>
                    <h3 class="salary">8-12k</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>爵冠口腔</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <h3>客服经理</h3>
                    <h3 class="salary">8-12k</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>爵冠口腔</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <h3>客服经理</h3>
                    <h3 class="salary">8-12k</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>爵冠口腔</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
            <div class="item">
                <div class="title">
                    <h3>客服经理</h3>
                    <h3 class="salary">8-12k</h3>
                </div>
                <div class="source">
                    <span class="by">
                        <img class="byIcon" src="@/assets/images/默认头像@2x.png">
                        <span>爵冠口腔</span>
                    </span>
                    <span class="address">
                        西安
                    </span>
                </div>
            </div>
        </div>
        <div class="search-box">
            <div class="search-bar">
                <div class="search-content">
                    <img src="@/assets/images/搜索icon@2x.png" class="searchIcon">
                    <input type="text" placeholder="搜索职业">
                    <div class="map">
                        <img src="@/assets/images/定位 icon@2x.png" class="address-icon">
                        <span>西安</span>
                    </div>
                </div>
                <div class="search-btn">搜索</div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.box-card {
    .title {
        display: flex;
        justify-content: space-between;
        align-items: start;

        h3 {
            font-size: 24px;
        }

        .moreBox {
            span {
                font-size: 16px;
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
            }

            img.update {
                width: 20px;
                height: 20px;
                vertical-align: middle;
                margin-left: 4px;
            }
        }
    }

    .recommendBox {
        margin-top: 24px;
        display: grid;
        gap: 24px;
        grid-template-columns: repeat(3, 1fr);

        .item {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            height: 114px;
            padding: 24px;
            background: #f7f8fb;
            border-radius: 20px;

            .title {
                h3 {
                    font-size: 18px;

                    &.salary {
                        font-weight: 800;
                        color: #F33535;
                    }
                }
            }
        }

        .source {
            display: flex;
            justify-content: space-between;

            span {
                font-size: 16px;
            }

            img.byIcon {
                vertical-align: middle;
                width: 20px;
                height: 20px;
                margin-right: 4px;
            }
        }
    }

    .search-box {
        margin-top: 32px;

        .search-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            overflow: hidden;
            background-color: #fff;
            border: 1px solid #ccc;
            height: 64px;
            border: 1px solid #e0e0e0;
            border-radius: 16px;

            .search-btn {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 214px;
                height: 100%;
                background-image: var(--background-golden);
                font-size: 20px;

                &:hover{
                    opacity: 0.9;
                }
            }
        }

        .search-content {
            flex: 1;
            padding: 0 32px;
            position: relative;
            display: flex;

            input[type="text"] {
                flex: 1;
                outline: none;
                border: none;
                font-size: 20px;
            }

            img.searchIcon {
                width: 24px;
                height: 24px;
                margin-right: 8px;
                vertical-align: middle;
            }

            .map {
                position: absolute;
                top: 50%;
                transform: translateY(-50%);
                right: 103px;

                span {
                    font-size: 20px;
                }

                .address-icon {
                    width: 18px;
                    margin-right: 5px;
                    vertical-align: middle;
                }
            }
        }
    }
}
</style>