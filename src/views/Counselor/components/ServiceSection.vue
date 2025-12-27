<template>

      <div class="container w">
        <div class="title">
          <h2>我们的服务</h2>
          <p>
            和光通对求职者提供免费一对一顾问服务，全程协助您的求职过程。
          </p>
        </div>
  
        <div>
          <div

            class=" bg-card "
            :style="{ animationDelay: `${index * 100}ms` }"
          >
          <div class="card" v-for="(service, index) in services" :key="index">
            <img :src="service.icon" />
            <h3 class="font-serif text-xl font-semibold text-foreground mb-2">{{ service.title }}</h3>
            <p class="text-primary font-medium text-sm mb-4">{{ service.subtitle }}</p>
            <p class="text-muted-foreground text-sm leading-relaxed">{{ service.description }}</p>            
          </div>

          </div>
        </div>
      </div>

  </template>
  
  <script setup lang="ts">
    import GemIcon from  "@/assets/images/单选-选择@2x.png"
    import HandshakeIcon from  "@/assets/images/建立合作.png"
    import ShieldIcon from  "@/assets/images/发现商机 icon.png"
    import TrendingUpIcon from  "@/assets/images/经验广场-选中icon@2x.png"
  

  const services = [
    { icon: GemIcon, title: '让价值被清晰看见',  description: '通过与您的沟通，梳理职场优势与核心竞争力，将厚重的经历转化为企业更易理解的职业画像，实现价值的精准传递。' },
    { icon: HandshakeIcon, title: '精准企业撮合',  description: '我们专注连接真正认可人才价值的合作企业。坚持通过人工对接，更真诚地洞察您的求职诉求与职场定位，让匹配更有温度、更具效率。' },
    { icon: ShieldIcon, title: '真实需求对标',  description: '我们专注挖掘企业真实的业务诉求。还原岗位真实的挑战，协助您将自身经验与企业痛点精准对标，每一次连接都是基于企业真实需求的深度匹配。' },
    { icon: TrendingUpIcon, title: '全程透明反馈',  description: "我们拒绝'石沉大海'。无论结果如何，我们都会为您同步最真实的进度与反馈。让您的每一次尝试都能得到应有的尊重与清晰的回音。" }
  ]
  </script>

<style lang="scss" scoped>
.container{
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

  .bg-card{
    display: flex;
    justify-content: space-between;

    .card{
      width:303px;
      height: 332px;
      background-color: #fff;
      border-radius: 30px;
      padding: 36px 20px;
      box-shadow: 3px 3px 10px 2px #eee;

      p{
        font-size: 16px;
        margin-top: 30px;
        line-height: 32px;
      }
      img{
        width:32px;
        height: 32px;
      }
    }
  }
}
</style>