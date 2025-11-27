<template>
    <div claas="aboutUs">
        <div class="banner">
            <div class="title">
                <h3>点燃经验  照亮前路</h3>
                <p>您的经验是穿透迷雾的明灯   是引领团队前行的力量  在这里让您的光芒被看见</p>
            </div>
        </div>
        <div class="nav w">
            <span>首页</span>
            <span style="margin-left: 24px;">关于我们</span>
        </div>
        <div class="content w">
            <ul>
                <li>
                    <h3>
                        <span class="left">我们的愿景</span>
                        <span>·凭信而行</span>
                    </h3>
                    <div class="contt">
                        <img style="margin-right: 85px;" src="@/assets/images/我们的愿景.png" />
                        <div>
                            <h3>让35+不再是职场天花板，而是真正被看见、被重用的起点。</h3>
                            <p>我们希望打造一个专属平台，让每一段成熟的职业经历，都能遇见懂得它分量、需要它光芒的企业与机会。</p>
                        </div>
                    </div>
                </li>
            <li>
                <h3>
                    <span class="left">我们的使命</span>
                    <span>· 不止是工作  更是生命的同行</span>
                </h3>
                <div class="contt">
                    
                    <div style="margin-right: 85px;" >
                        <h3>为每一位35+的职场人，搭建一个能让他们持续发光的舞台，重新定义年龄的价值</h3>
                        <p>这个群体在职场、家庭与婚姻中承担着多重压力，他们需要被看见、被理解、被支持。我们致力于链接那些珍视经验、拥抱成熟的优秀企业，与宝贵的35+人才，共同创造超越年龄限制的价值。</p>
                    </div>
                    <img src="@/assets/images/我们的使命.png" />
                </div>
            </li>

            <li>
                <h3>
                    <span class="left">我们是谁</span>
                    <span>·一群平凡但与光同行的人</span>
                </h3>
                <div class="contt">
                    <img style="margin-right: 85px;" src="@/assets/images/我们是谁.png" />
                    <div>
                        <h3>我们是一群来自不同专业背景，却因共同信念走到一起的伙伴，我们中的许多人也都曾亲历或目睹35+职场人的困境，因此格外珍惜这份经验被看见、被尊重的价值。</h3>
                        <p>我们把专业能力与真诚关怀结合在一起，致力于打造一个不以年龄划线、只以能力与匹配度说话的招聘平台。这里没有华丽的光环，只有专注、专业和对每一位用户的尊重。我们相信，当经验丰富的职场人与真正欣赏他们的企业相遇，创造出的将远超一份工作本身的价值。</p>
                    </div>
                </div>
            </li>
        <li>
            <h3>
                <span class="left">我们如何做</span>
                <span>· 以专业和温暖搭建桥梁</span>
            </h3>
            <div class="contt">
                
                <div style="margin-right: 85px;" >
                    <h3>链接企业与求职者</h3>
                    <p>
                        <span style="font-weight: 400;">如果您是求职者：</span>我们将为您认真筛选并推荐那些真正认可资深人才的企业与职位。未来我们还将提供简历优化、职业咨询和社群支持等服务，陪伴您跨越职场挑战。
                    </p>
                    <p>
                        <span style="font-weight: 400;">如果您是求职者：</span>我们将为您认真筛选并推荐那些真正认可资深人才的企业与职位。未来我们还将提供简历优化、职业咨询和社群支持等服务，陪伴您跨越职场挑战。
                    </p>
                </div>
                <img src="@/assets/images/我们如何做.png" />
            </div>
        </li>
            </ul>
        </div>
        <div class="addUs">
            <div class="w">
                <img src="@/assets/images/about_logo.png" />
                <p class="font">
                    <span style="font-weight: bold;">加入我们·</span>
                    <span>一起走  走更远</span>
                </p>
                <p>我们深知个人的力量有限，但集体的行动能带来真实的改变。我们希望这个平台成为一片肥沃的土壤，让每一个来到这里的人，都能自由生长、彼此建造。<br>
                 无论您是正在寻找机会的35+朋友，是求贤若渴的企业，还是愿意加入我们的志愿者，我们都真诚地期待您的声音。</p>
            </div>
            <div class="bgg w">
                <img src="@/assets/images/背景1 icon.png"  />
            </div>
        </div>
    </div>
</template>

<script>

</script>

<style lang="scss" scoped>
.aboutUs{
    font-family: PingFang SC, PingFang SC-400;
}
.banner{

    width: 100%;
    height: calc(920px - 64px);
    background-image: url('@/assets/images/关于我们.png');
    background-size: cover;
    background-color: #f6f6f6;
    background-position: bottom right;
    background-repeat: no-repeat;
    text-align: center;
    .title{
        position: relative;
        top: 219px;
        

        h3{
            font-size: 80px;
            color: rgba(189, 138, 66, 0.8);
            font-family: PingFang SC, PingFang SC-400;
        }
        p{
            font-size: 16px;
            color:#666666;
        }
    }
}
.nav{
    height: 40px;
    display: flex;
    align-items: center;
    font-size: 14px;
}
.content{
    li{
       
        height: 640px;
        margin-top: 80px;

        h3{
            font-size: 42px;

            .left{
                color: rgba(189, 138, 66, 0.8);
                font-family: PingFang SC, PingFang SC-400;
            }
            
        }
        .contt{
            display: flex;
            margin-top: 40px;
            
            img{
               max-width:760px;
               max-height: 380px;
               border-radius: 30px;
               
            }
            h3{
                font-size: 24px;
            }
            p{
              line-height: 32px; 
              font-size: 16px; 
              margin-top: 16px;
            }
        }
    }
}
.addUs{
    width: 1920px;
    height: 640px;
    padding-top: 100px;
    background-image: linear-gradient(90deg,#b58542, #dfbd81 100%);
    
    .font{
        font-size: 62px;
        margin-top: 16px;
        
        font-family: PingFang SC, PingFang SC-400;
   
        color: #fff;
    }
    p{
        font-size: 20px;
        line-height: 30px;
        margin-top: 32px;
        font-weight: bold;
    }

}
.bgg{
    display: flex;
    justify-content: flex-end;

    img{
        opacity: 0.8;
    }
}
</style>