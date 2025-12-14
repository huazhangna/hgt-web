<template>
    <div class="counse">
        <div class="base-user-box">
            <div class="left">
                <h1>您的专属招聘顾问</h1>
                <p style="line-height: 48px;">职畅35+为每位企业客户配备专属顾问，提供一对一招聘支持服务。想招人?想催进度?直接找顾问对接，省心又高效。</p>
                <div class="btn">
                    <img  src="@/assets/images/dianhua.png" />
                    <span>电话咨询</span>                    
                </div>
            </div>
            <div class="right">
                <img src="@/assets/images/二维码@2x.jpg" />
                <p>扫码添加顾问</p>
            </div>
        </div>
        <div class="serviceContent">
            <h3>顾问服务内容</h3>
            <div class="content">
                <div class="content_item">
                    <img src="@/assets/images/BACKGROUNDCHECK.png" />
                    <div>
                        <h3>人才匹配</h3>
                        <p>根据您的职位需求，精准匹配严选候选人</p>
                    </div>
                </div>
                <div class="content_item">
                    <img src="@/assets/images/zhinengjianlituijian.png" />
                    <div>
                        <h3>简历推荐</h3>
                        <p>获取完整候选人简历及联系方式</p>
                    </div>
                </div>
                <div class="content_item">
                    <img src="@/assets/images/shijian.png" />
                    <div>
                        <h3>面试安排</h3>
                        <p>协调加图片，安排面试事宜</p>
                    </div>
                </div>
                <div class="content_item">
                    <img src="@/assets/images/daishenpi.png" />
                    <div>
                        <h3>入职跟进</h3>
                        <p>候选人入职后的持续跟进服务</p>
                    </div>
                </div>
                <div class="content_item">
                    <img src="@/assets/images/fuwu.png" />
                    <div>
                        <h3>服务时间</h3>
                        <p>周一至周五 9:00-17:00</p>
                    </div>
                </div>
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
                width:150px;
                height: 40px;
                background-color: #fff;
                border-radius: 8px;
                display: flex;
                justify-content: center;
                align-items: center;
                color:#333;
                font-weight: bold;
            }
        
            img{
                width: 24px;
                height: 24px;
            }
        }
        .right{
            margin-right: 12px;
            img{
                width: 128px;
                height: 128px;
                margin-bottom: 12px;
            }

            p{
                width: 128px;
                font-size: 18px;
                color: #fff;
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
                width:530px;
                height:120px;
                background-color: #fff;
                border:2px solid #f1f2f4;
                display: flex;
                border-radius: 10px;
                margin-right: 24px;
                margin-bottom: 24px;
                padding:24px;

                img{
                    margin-right: 12px;
                }

                p{
                    margin-top: 12px;
                    font-size: 18px;
                }
            }
        }
    }
}
</style>