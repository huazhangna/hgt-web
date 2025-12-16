<template>
    <div class="counse">
        <div class="base-user-box">
            <div class="left">
                <h1>企业招聘专属顾问支持</h1>
                <p style="line-height: 48px;">专注 35+ 人才招聘的专业顾问团队
                    协助您进行岗位理解、人才匹配与招聘推进</p>
                <div class="btn">
                    <img  src="@/assets/images/dianhua1.png" />
                    <span>咨询电话    400-835-5782</span>                    
                </div>
            </div>
            <!-- <div class="middle">
                <img src="@/assets/images/顾问 图片.png" />
            </div> -->
            <div class="right">
                <img src="@/assets/images/企业微信二维码.png" />
                <p>扫码联系平台招聘支持</p>
            </div>
        </div>
        <div class="serviceContent">
            <h3>顾问服务内容</h3>
            <div class="content">
                <div class="content_item">
                    
                    <div>
                        <h3>岗位需求分析与人才匹配</h3>
                        <p>基于岗位实际需求与用人背景，协助筛选并推荐匹配度更高的 35+ 候选人，减少无效面试</p>
                    </div>
                    <img src="@/assets/images/111.png" />
                </div>
                <div class="content_item">
                    <img src="@/assets/images/444.png" />
                    <div>
                        <h3>候选人评估与推荐</h3>
                        <p>结合候选人经历、稳定性与岗位适配度，提供有针对性的推荐建议，提升录用成功率。</p>
                    </div>
                </div>
                <div class="content_item">
                    <img src="@/assets/images/面试安排.png" />
                    <div>
                        <h3>协助与沟通支持</h3>
                        <p>协助安排面试流程，提供必要的沟通支持，确保招聘过程顺畅高效。</p>
                    </div>
                </div>
                <div class="content_item">
                    <img src="@/assets/images/人才匹配.png" />
                    <div>
                        <h3>入职确认与后续支持</h3>
                        <p>在候选人入职阶段提供必要跟进，保障招聘流程完整闭环。</p>
                    </div>
                </div>

            </div>
        </div>  
        <div class="serviceTime">
            <h2>服务合规</h2>
            <div class="serviceTimeContent">
                顾问服务由平台统一管理
                沟通记录留存，服务流程透明。<br /> 本平台为依法设立的人力资源服务机构，相关招聘及推荐服务在合法合规框架内进行。 
            </div>
        </div>      
    </div>

</template>

<script setup>

</script>

<style lang="scss" scoped>
    .counse{
        padding: 20px 30px;

    .base-user-box {
        position: relative;
        z-index: 1;
        display: flex;

        justify-content: space-between;
        padding: 32px 32px;
        padding-top: 48px;
        border-radius: 20px;
        align-items: center;
        flex-shrink: 0;

        .tap-box {
            display: flex;
            align-items: center;
            gap: 8px;
            position: absolute;
            top: 32px;
            right: 0;
           
            .master {
                flex-shrink: 0;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 16px;
                gap: 3px;
                color: #fff;
                width: 110px;
                height: 38px;
                background: rgba(0, 0, 0, 0.00);
                border-radius: 28px;
                box-shadow: 3px 4px 4px 0px #000000, -3px -4px 4px 0px #404040;

                img.pen {
                    width: 14px;
                    height: 19px;
                }
            }

            .edit {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 52px;
                height: 40px;
                background: #080909;
                border-radius: 40px 0px 0px 40px;

                img.edit-icon {
                    width: 17px;
                    height: 17px;
                }
            }
        }

        &::after {
            position: absolute;
            z-index: -1;
            top: 0;
            left: 0;
            height: 0;
            content: '';
           // display: block;
            width: 100%;
            height: 280px;          
        //    background-image: linear-gradient(180deg, rgba(181, 133, 66, 0.1), rgba(223, 189, 129, 0.1));
        background: linear-gradient(180deg, #b58542, #dfbd81);
            opacity: 0.05;
            border-radius: 20px;
        }
        .left{
            h1{
                font-size: 32px;
            }
            p{
                font-size: 16px;
                margin-bottom: 12px;
            }
            .btn{
                width: 286px;
                height: 54px;
                background:linear-gradient(90deg,#b58542, #dfbd81);
                border-radius: 10px;
                display: flex;
                justify-content: center;
                align-items: center;
                color:#fff
            }
        
            img{
                width: 24px;
                height: 24px;
                margin-right: 10px;
            }
        }
        .middle{
            img{
                width:404px;
                height: 228px;
            }
        }
        .right{
            margin-right: 240px;
            img{
                width: 156px;
                height: 156px;
                margin-bottom: 12px;
            }

            p{
                font-size: 16px;
           
                text-align: center;
            }
        }
    }
    .serviceContent{
        margin-top: 60px;
        .content{
            margin-top:24px;
            display: flex;
            flex-wrap: wrap;
          

            .content_item{
                width:386px;
                height:379px;
                background-color: #fff;
                padding: 48px 32px 0;
               
                display: flex;
                flex-direction: column;
                border-radius: 10px;
                margin-right: 24px;
                margin-bottom: 24px;
                position: relative;
                h3{
                    font-size: 18px;
                    color:#dfbd81;
                }
                img{
                    position:absolute;
                    width:260px;
                    height: 260px;
                    right: 0;
                    bottom:0
                }

                p{
                    margin-top: 8px;
                    font-size: 16px;
                    line-height: 26px;
                }
            }
        }
    }
    .serviceTime{
        width:100%;
        background-color: #fff;
        border-radius: 20px;
        padding: 24px;
        h2{
            font-size: 20px;
        }
        .serviceTimeContent{
            width:100%;
            padding: 24px;
            line-height: 28px;
            background: #f5f6fa;
            border-radius: 10px;
            font-size: 16px;
        }
    }
}
</style>