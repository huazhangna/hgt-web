<template>
    <div class="footer">
        <div class="w">
            <div class="top">
                <div class="left">
                    <ul>
                        <h3>快捷入口</h3>
                        <li>找工作</li>
                        <li>找人才</li>
                        <li>企业服务</li>
                        <li>关于我们</li>
                    </ul>
                    <ul>
                        <h3>服务中心</h3>
                        <li>找工作</li>
                        <li>找人才</li>
                        <li>企业服务</li>
                        <li>关于我们</li>
                    </ul>
                    <ul>
                        <h3>帮助中心</h3>
                        <li>找工作</li>
                        <li>找人才</li>
                        <li>企业服务</li>
                        <li>关于我们</li>
                    </ul>
                </div>
                <div class="right">
                    <p>下载和光通app</p>
                    <img src="@/assets/images/二维码@2x.png" alt="">
                </div>
            </div>
            <div class="buttom">
                <div class="left">
                    <span>©2025 西安和光通信息科技有限公司</span>
                    <span>陕A2-20044015号</span>
                    <span>陕公网安备44030702002688号</span>
                </div>
                <div class="right">

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.footer {
    width: 100%;
    background-color: #ffffff;
    height: 288px;

    .w {
        width: 1200px;
        overflow: hidden;

        .top {
            padding: 40px 0;
            border-bottom: 1px solid #e0e0e0;
            display: flex;
            justify-content: space-between;
            height: 228px;

            .left {
                display: flex;
                gap: 100px;

                li {
                    color: #333333;
                    font-size: 16px;
                    margin: 10px 0;
                }
            }

            .right {
                text-align: center;


                img {
                    margin-top: 20px;
                    width: 134px;
                }
            }
        }

        .buttom {
            height: 60px;
            display: flex;
            justify-content: space-between;
            align-items: center;

            .left {
                display: flex;
                gap: 10px;
                font-size: 14px;
                color: #333333;
            }
        }
    }
}
</style>