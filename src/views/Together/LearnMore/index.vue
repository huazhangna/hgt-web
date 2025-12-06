<template>
  <div class="more">
    <div class="banner">
      <div class="title w">
        <h3>让资源与需求精准匹配</h3> 
        <p>无论是企业寻找下游服务商，还是个人专家寻找项目，都能实现资源的最优配置</p>
      </div>
    </div>
    <div class="content w">
      <div class="title">
          <h3>项目合作</h3>
          <p>您是否正手握项目，却缺少专业的上下游伙伴？您是否拥有精湛技能，正在寻找高质量的兼职或项目机会?</p>
      </div>
      
      <div class="cooperateList">
        <div class="cooperateItem">
          <img src="@/assets/images/发布需求icon.png" />
          <div class="title">
              <h3>发布需求</h3>
              <p>(发布方)</p>
          </div>   
          <p>项目发布方 (企业或个人均可)：发布B2B/C2B需求：轻松发布您的项目外包、技术合作、供应链采购等需求，寻找合适的其他企业或个人专家（兼职者）来承接。</p>       
        </div>
        <div class="cooperateItem">
          <img src="@/assets/images/精准筛选 icon.png" />
          <div class="title">
              <h3>精准筛选</h3>
              <p>(发布方)</p>
          </div>   
          <p>作为项目发布方，设定清晰的预算范围、合作方式（如小时制、项目制）、工作经验要求，快速锁定目标伙伴。</p>       
        </div>
        <div class="cooperateItem">
          <img src="@/assets/images/发现商机 icon.png" />
          <div class="title">
              <h3>发现商机</h3>
              <p>(承接方)</p>
          </div>   
          <p>发现商业机会： 浏览来自不同企业的真实项目需求，将您的专业技能和行业经验转化为实实在在的商业价值。</p>       
        </div>
        <div class="cooperateItem">
          <img src="@/assets/images/建立合作.png" />
          <div class="title">
              <h3>建立合作</h3>
              <p>(承接方)</p>
          </div>   
          <p>直接与项目方沟通，拓展您的业务网络，无论是个人承接兼职，还是企业间的强强联合。</p>       
        </div>
      </div>
      <div class="title" style="margin-top: 64px;">
        <h3>创业空间</h3>
        <p>您是否有一个好的商业构想，正寻求志同道合的合伙人？您的初创团队是否已准备就绪，只缺临门一脚的启动资金?</p>
    </div>
    <div class="space">
      <div class="spaceLeft">
        <div class="spaceItem" @mouseover="mouse(0)">
          <img src="@/assets/images/全方位  icon.png" />
          <div>
            <h3>全方位展示您的项目</h3>
            <p>清晰阐述您的项目概览 、目标用户、商业模式和市场痛点。</p>            
          </div>
        </div>

        <div class="spaceItem" @mouseover="mouse(1)">
          <img src="@/assets/images/核心团队 icon.png" />
          <div>
            <h3>组建您的核心团队</h3>
            <p>介绍创始团队背景，并发布招募需求，寻找您急需的运营、市场、技术等关键合伙人。</p>            
          </div>
        </div>

        <div class="spaceItem" @mouseover="mouse(2)">
          <img src="@/assets/images/融资需求 icon.png" />
          <div>
            <h3>明确发布融资需求</h3>
            <p>展示您的项目优势，并详细说明您的融资需求，包括融资金额、出让股份、资金用途等，精准对接投资人。</p>            
          </div>
        </div>

        <div class="spaceItem"  @mouseover="mouse(3)">
          <img src="@/assets/images/上传商业计划 icon.png" />
          <div>
            <h3>上传商业计划</h3>
            <p>上传BP（商业计划书）、产品演示PPT等附件，让潜在的合作伙伴和投资人深度了解您的项目。</p>            
          </div>
        </div>

      </div>
      <div class="spaceRight">
          <img v-if="currentIndex==0" src="@/assets/images/共创图11.png" />
          <img v-if="currentIndex==1"  src="@/assets/images/共创图22.png" />
          <img v-if="currentIndex==2"  src="@/assets/images/共创图33.png" />
          <img v-if="currentIndex==3"  src="@/assets/images/共创图44.png" />
      </div>
    </div>
    <div class="banner2">
      <div class="title">
        <h3>专为创业者打造的全方位展示与融资平台</h3>
        <p>我们助您从0到1，从创意走向成功</p>        
      </div>

    </div>
    <div class="title" style="margin-top: 120px;">
      <h3>简单三步  开启您的共创之旅</h3>
      <p>您是否有一个好的商业构想，正寻求志同道合的合伙人？您的初创团队是否已准备就绪，只缺临门一脚的启动资金?</p>
  </div>
  <div class="cooperateList1">
    <div class="cooperateItem">
      <div class="title1">
        <h2>1</h2>
        <p class="small">选择类型</p>        
      </div>

      <p>根据您的需求，选择发布「项目合作」或「创业空间」</p>       
    </div>
    <img style="width:60px; height:60px;" src="@/assets/images/共创下一步 icon.png" />
    <div class="cooperateItem">
      <div class="title1">
          <h2>2</h2>
          <p class="small">清晰发布</p>
      </div>
      <p>跟随我们清晰的指引，详细填写您的需求、优势与计划。</p>       
    </div>
    <img style="width:60px; height:60px;" src="@/assets/images/共创下一步 icon.png" />
    <div class="cooperateItem">
      <div class="title1">
          <h2>3</h2>
          <p class="small">完成发布</p>
      </div>
      <p>您的项目将展现在平台，志同道合的伙伴、投资人、兼职者与您联系。</p>       
    </div>
  </div>

  <div class="title" style="margin-top: 100px;">
    <h3>操作导航</h3>
  </div>
  <div class="navPart">
    <div class="navLeft">
      <h3>项目合作</h3>
      <div class="navTop">
        <span>个人用户</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>导航栏共创</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>发布需求</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>项目合作</span>
      </div> 
      <div class="navbottom">
        <span>企业用户</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>首页</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>导航栏共创合作</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>发布需求</span>
       
      </div> 
      <div class="navbottom" style="margin-top: 16px;">

        <span style="margin-left: 150px;">项目合作</span>
      </div>
      
    </div>
    <div class="navRight">
      <h3>创业空间</h3>
      <div class="navTop">
        <span>个人用户</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>导航栏共创</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>发布需求</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>创业空间</span>
      </div> 
      <div class="navbottom">
        <span>企业用户</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>首页</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>导航栏共创合作</span>
        <img style="width:20px; height:20px;" src="@/assets/images/共创下一步 icon.png" />
        <span>发布需求</span>
       
      </div> 
      <div class="navbottom" style="margin-top: 16px;">

        <span style="margin-left: 150px;">创业空间</span>
      </div>
    </div>
  </div>
    </div>
    <div class="foot">
      <h3>经验不应被辜负  价值在此刻放大</h3>
      <p>立即加入「职畅35+ 共创合作平台」，发布您的第一个项目，或发现您的下一个伟大机遇！</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const currentIndex = ref(0)
const mouse = (index) => {
  currentIndex.value = index
}
</script>

<style lang="scss" scoped>
.more{
  font-family: PingFang SC;
}
  .banner{

    width: 100%;
    height: 456px;
    background-image: url('@/assets/images/共创banner1.png');
   
    background-color: #111011;
    background-position: bottom center;
    background-repeat: no-repeat;
 
    .title{
        position: relative;
        top: 156px;
        left:91px;

        h3{
            font-size: 48px;
            color: rgba(223, 189, 129, 1);
            line-height: 96px;
        }
        p{
            font-size: 24px;
            color:#ffffff;
        }
    }
  }
  .content{
    padding-top: 100px;

    .title{
      h3{
        font-size: 56px;
        line-height: 78px;        
      }
      p{
        font-size: 22px;
      }

    }
    .cooperateList{
      margin-top:64px;
      display: flex;
      justify-content: space-between;

      .cooperateItem{
        width: 338px;
        height: 437px;
        background: rgba(255,255,255,0.15);
       
        transition: opacity 0.3s ease;
        border: none;

        border-radius: 23px;
        padding: 74px 40px 42px;
       
        img{
          width:84px;
          height: 84px;
        }
        &:hover{
          
          box-shadow: 4px 2px 15.9px 0px rgba(0, 0, 0, 0.5);
        }
        .title{
          display: flex;
          align-items: center;

          h3{
            font-size: 32px;
          }
          p{
            font-size: 16px;
            line-height: 32px;
          }
        }
        p{
          font-size: 16px;
          line-height: 32px;
        }
      }
    }

    .cooperateList1{
      margin-top:64px;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .cooperateItem{
        width: 338px;
        height: 437px;
        background: rgba(255,255,255,0.15);
        .title1{
          font-weight: bold;
          color: rgba(223, 189, 129, 1);
          display: flex;
          align-items: flex-end;
          h2{
            font-size:103px;
          }
          .small{
            font-size:32px;
            padding-bottom: 30px;
          }
          p{
            line-height: 32px;
          }
        }
        
        transition: opacity 0.3s ease;
        border: none;

        border-radius: 23px;
        padding: 74px 40px 42px;
       
        img{
          width:84px;
          height: 84px;
        }
        &:hover{
          
          box-shadow: 4px 2px 15.9px 0px rgba(0, 0, 0, 0.5);
        }
        .title{
          display: flex;
          align-items: center;

          h3{
            font-size: 32px;
          }
          p{
            font-size: 16px;
          }
        }
        p{
          font-size: 16px;
          line-height: 32px;
        }
      }
    }

    .space{
      width: 100%;
      display: flex;
      margin-top: 64px;
      .spaceItem{
        width:579px;
        height: 117px;
        padding: 32px;
        background: rgba(255,255,255,0.15);
        display: flex;
        align-items: center;
        
        border-radius: 16px;
        margin-bottom: 24px;

        img{
          width:48px;
          height:48px;
          margin-right: 2.5px;
        }

        &:hover{
          
          box-shadow: 4px 2px 15.9px 0px rgba(0, 0, 0, 0.5);
        }
        h3{
          font-size: 22px;
        }

        p{
          font-size: 16px;
        }
      }
      .spaceRight{
        margin-left: 24px;
         
        img{
          width: 821px;
          height: 606px;
        }
      }
    }
    .banner2{
      width: 100%;
      height: 456px;
      background-image: url('@/assets/images/共创图2.png');
      margin-top: 40px;
      background-color: #111011;
      background-position: bottom center;
      background-repeat: no-repeat;
      .title{
        position:relative;
        top:156px;
        left:91px;
          h3{
            font-size: 48px;
            color: rgba(223, 189, 129, 1);
            line-height: 96px; 
          }
          p{
            font-size: 24px;
            color:#FFF
          }        
      }
    }
    .navPart{
      width:100%;
      margin-top: 64px;
      color:#ffffff;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .navLeft, .navRight{
        width: 700px;
        height: 389px;
        padding: 40px 48px;
        background-image: linear-gradient(90deg,#b58542, #dfbd81 100%);

        border-radius: 23px;
        h3{
          font-size: 32px;
        }
        .navTop{
          width: 100%;
          margin-top: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          span{
            padding: 12px 16px;
            color:#ffffff;
            background: rgba(0,0,0,0.40);
            border-radius: 8px;
            font-size: 18px;
          }
        }

        .navbottom{
          width: 100%;
          margin-top: 46px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          span{
            padding: 12px 16px;
            color:#ffffff;
            background: rgba(0,0,0,0.40);
            border-radius: 8px;
            font-size: 18px;
          }
        }
      }
    }
  }
  .foot{
    width:100%;
    height: 608px;
    margin-top: 137px;
    background-image: linear-gradient(90deg,#b58542, #dfbd81 100%);
    color:#ffffff;
    text-align: center;
    padding-top: 210px;
    h3{
      font-size: 63px;
      line-height: 126px;   
    }
    p{
      font-size: 16px;
      line-height: 32px;
    }
  }

</style>