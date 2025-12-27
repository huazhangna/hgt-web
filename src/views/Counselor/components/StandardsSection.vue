<template>
    <section class="stand">
      <div class="container w">
        <div class="title">
          <h2 >合作企业标准</h2>
          <p>
            我们对合作企业有基本的筛选要求，确保推荐的机会具有一定质量。
          </p>
        </div>
  
        <div class="grid">
         
            <div v-for="(standard, index) in standards" :key="index">
              <div class="block" >
                <div class="imgBg">
                  <img :src="standard.icon" />
                  <div class="round">{{standard.number}}</div>
                </div>
              
              <h3 class="font-serif text-xl font-semibold text-foreground mb-3">{{ standard.title }}</h3>
              <p class="text-muted-foreground leading-relaxed max-w-xs mx-auto" v-html="standard.description"></p>
              </div>
                     
          </div>

        </div>
      </div>
    </section>
  </template>
  
  <script setup lang="ts">
  import { h } from 'vue'
  import AwardIcon from  "@/assets/images/jinengrenzheng.png"
  import HeartIcon from  "@/assets/images/aixin.png"
  import StarIcon from  "@/assets/images/star.png"
import { number } from 'echarts'
  
  
  const standards = [
    { icon: AwardIcon, title: '认可经验价值', description: '合作企业更尊重经验和沉淀带来的业务确定<br>性。让每一份职场积淀都能获得公正的市场对<br>待与专业尊重。', number :1 },
    { icon: HeartIcon, title: '注重长期发展', description: '我们优先选择有清晰发展规划、重视员工成长<br>的企业进行合作。', number :2 },
    { icon: StarIcon, title: '信息真实透明', description: '我们如实告知岗位情况和企业背景，不夸大机<br>会，帮您做出知情的职业选择。', number :3  }
  ]
  </script>

<style lang="scss" scoped>
.stand{
  padding-bottom: 120px;
  .title{
    padding: 120px 0;
    text-align: center;

    h2{
      font-size: 48px;
    }
    p{
      font-size:18px;
      margin-top: 12px;
    }
  }
  .grid{
    width:1560px;
    margin: 0 auto;
      display: flex;
      justify-content: center;
      text-align: center;      
      gap:50px,
  }
  .block{
    display: flex;
    align-items: center;
    flex-direction: column;
    gap:12px;

    .imgBg{
      background-color: #f2eee6;
      padding: 16px;
      border-radius: 50%;
      position: relative;

        img{
          width: 32px;
          height: 32px;
          background-color: #fff;
          padding: 16px;
          border-radius: 50%;
        } 
        .round{
          position: absolute;
          top: 0;
          right: -16px;
          background-color: #c69c53;
          color: #fff;
          width:32px;
          height: 32px;
          border-radius: 50%;
          text-align: center;
          line-height: 32px;
        }     
    }

  }
}
</style>
    