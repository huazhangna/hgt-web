<template>
    <div class="footer">
        <div class="w">
            <div class="top">
                <div class="left">
                    <ul>
                    
                        <li @click="handleUs">关于我们</li>
                        <li @click="handleHelp">使用帮助</li>
                        <li>客服电话：400-835-5782</li>
                        <li>服务时间：工作日9：00-17：00  </li>
                    </ul>

                    <!-- <ul>
                        <h3>快捷入口</h3>
                        <li>找工作</li>
                        <li>找人才</li>
                        <li>企业服务</li>
                        <li @click="handleHelp">使用帮助</li>
                    </ul>
                    <ul>
                        <h3>服务中心</h3>
                        <li>找工作</li>
                        <li>找人才</li>
                        <li>企业服务</li>
                        <li @click="handleUs">关于我们</li>
                    </ul>
                    <ul>
                        <h3>帮助中心</h3>
                        <li>找工作</li>
                        <li>找人才</li>
                        <li>企业服务</li>
                        <li>关于我们</li>
                    </ul> -->
                </div>
                 <div class="right">
                    <p>关注服务号 获取更多资源</p>
                    <img src="@/assets/images/二维码@2x.jpg" alt="">
                </div>
            </div>
            <div class="buttom">
                <div>
                <div class="left">
                 <p> <span>Copyright © 2025 西安和光通信息科技有限公司</span>
                    <span><a href="https://beian.miit.gov.cn/#/Integrated/index">陕ICP备2025074585号</a></span>
                    <span>陕B2-20250370</span>            
                    <span>（陕）人服证字[2025]第01 04 0048 2 3号</span></p>
                   <p> <span>91610131MAEFCE3257</span>
                    <img style="width:15px; height:15px; margin:0 5px" src="@/assets/images/cd60fa2498813f409489fe4ae21b4ce6.png" />
                    <span><a href="https://beian.mps.gov.cn/#/query/webSearch">陕公网安备61011302002160号</a></span></p>
                    <!-- <span>©2025 西安和光通信息科技有限公司</span>
                    <span>陕A2-20044015号</span>
                    <span>陕公网安备44030702002688号</span> -->
                </div>   
                             
                </div>

                <div class="right">

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter()
const handleHelp = () => {
    router.push('/home/help')
}
const handleUs = () => {
    router.push('/home/aboutUs')
}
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
          /*  border-bottom: 1px solid #e0e0e0;*/
            display: flex;
            justify-content: space-between;
            height: 228px;

            .left {
                display: flex;
                flex-wrap: wrap;
                gap: 100px;

                li {
                    color: #333333;
                    font-size: 16px;
                    margin: 10px 0;
                    cursor: pointer;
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
                display:flex;
                align-items: center;
                flex-wrap: wrap;
                gap: 10px;
                font-size: 14px;
                color: #333333;

                p{
                    display:flex;
                    align-items: center;
                    
                }
                a {
                    color: #333;
                }
            }
        }
    }
}
</style>