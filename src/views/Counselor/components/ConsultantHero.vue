<template>
    <section class="relative min-h-[85vh] flex items-center overflow-hidden">
      <!-- 背景图 -->
      <div class="banner">
        <div class="bg">
            <!-- 内容区 -->
            <div class="w">
              <div class="font-container">
                <div class="max-w-2xl">
                  <h1>
                    经验有价 <span class="text-primary">·</span> 值得被看见
                  </h1>
          
                  <p class="part1">
                    和光通为35+职场人提供一对一求职对接服务。对接认可经验价值的企业，<br>协助您找到合适的工作机会。
                  </p>
          
                  <!-- <div class="flex flex-col sm:flex-row gap-4 animate-fade-up animate-delay-200">
                    <button class="inline-flex items-center justify-center bg-primary hover:bg-accent text-primary-foreground rounded-2xl px-8 py-4 text-lg font-medium shadow-gold transition-all duration-300 hover:scale-105">
                      <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      咨询热线：400-XXX-XXXX
                    </button>
                    <button class="inline-flex items-center justify-center border border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-2xl px-8 py-4 text-lg font-medium transition-all duration-300">
                      <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      在线预约 1对1 咨询
                    </button>
                  </div> -->
            
              </div>
                  <!-- 顾问二维码区域 -->
                  <div class="qrcode">
                    <div class="border">
                      <div>
                        <img src="@/assets/images/企业微信二维码.png" alt="顾问微信二维码" class="w-full h-full object-cover" />
                      </div>
                      <div class="text-left">
                        <h3 class="golden">扫码添加顾问</h3>
                        <p class="text-small">一对一沟通您的求职需求</p>
                      </div>
                    </div>
                  </div>
                </div>
            </div>          
        </div>


      </div>
  
      <!-- 向下滚动指示器 -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-up animate-delay-400">
        <div class="w-8 h-12 border-2 border-primary/40 rounded-full flex justify-center pt-2">
          <div class="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  </template>
  
  <script setup lang="ts">
  // 无需额外逻辑
  </script>

<style lang="scss" scoped>
  .banner {
    position: relative;
    width: 100%;
    height: calc(920px - 64px);
    background-image: url('@/assets/images/hero-pearl.jpg');
    background-size: cover;
    background-color: #f6f6f6;
    background-position: bottom right;
    background-repeat: no-repeat;
    .bg{
      width: 100%;
      height: calc(920px - 64px);
      background-color:rgba(255, 255, 255, 0.7);
    
    .font-container{
      
      
      position: absolute;
      top: 20%;

      h1{
        font-size: 60px;
        
      }
      p.part1{
        font-size: 20px;
        margin-top: 24px;;
        line-height: 28px;
      }

      .qrcode{
        margin-top: 48px;

        .border{
          display: flex;
          align-items: center;
          width:360px;
          padding: 20px;
          border: 2px solid #c69c53;
          border-radius: 30px;
          img{
            width:120px;
            height: 120px;
            margin-right: 12px;
          }
          h3{
            color:#c69c53;
          }
          p.text-small{
            margin-top: 8px;
            font-size: 16px;
          }
        }
      }
    }
  }
  }

    </style>
    