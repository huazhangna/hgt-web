<template>
    <div class="base-content">
        <div class="left">
            <div class="search-box">
                <img src="@/assets/images/搜索 icon@2x.png" alt="" class="search-icon">
                <input type="text" placeholder="搜索30天内的联系人">
            </div>
            <div class="tags">
                <div class="tag"><span>全部</span></div>
                <div class="tag unread"><span>未读</span><span>[99+]</span>
                </div>
                <div class="tag"><span>新招呼</span></div>
                <div class="tag"><span>沟通中</span></div>
                <div class="tag"><img src="@/assets/images/更多_icon@2x.png" class="more"></div>
            </div>
            <div class="users-box">
                <UserItem v-for="(item, index) in 22" :select="selectUser == index" @click="selectUser = index"></UserItem>
                
            </div>
        </div>
        <div class="right">
            <div class="toolbar">
                <div style="display:flex">
                    <div  style="display:flex">
                        <img class="mr" src="@/assets/images/icon1.png" />
                        <img class="mr" src="@/assets/images/icon2.png" />
                        <img class="mr" src="@/assets/images/icon3.png" />
                        <img class="mr" src="@/assets/images/icon4.png" />
                    </div>
                    <div style="display:flex">
                        <div class="btn mr">求简历</div>
                        <div class="btn mr">换电话</div>
                        <div class="btn mr">接微信</div>
                        <div class="btn">约面试</div>                        
                    </div>

                </div>
                <div>
                    <div class="btn">不合适</div>
                </div>
            </div>
            <textarea 
                v-model="content"
                rows="8" 
                class="txtarea"
                @keydown="handleKeydown">
            </textarea>
            <div class="sendd">
                <div></div>
                <div style="display:flex; align-items: center;">
                    <div style="color: #666666;">
                        按Enter键发送，按Ctrl+Enter键换行
                    </div>
                    <div class="send">发送</div>                    
                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
import UserItem from './components/UserItem.vue';
import { ref } from 'vue';

const content = ref('');
const selectUser = ref(0)
const closeFn = () => {
    const openDrawer = defineModel()
}

const handleKeydown = (e) => {
  // Ctrl+Enter 实现换行
  if (e.ctrlKey && e.key === 'Enter') {
    e.preventDefault(); // 阻止默认行为
    
    // 获取光标位置
    const start = e.target.selectionStart;
    const end = e.target.selectionEnd;
    
    // 在光标位置插入换行符
    content.value = 
      content.value.substring(0, start) + 
      '\n' + 
      content.value.substring(end);
      console.log("contt", content)
    // 重新设置光标位置到换行符后面
    setTimeout(() => {
      e.target.selectionStart = e.target.selectionEnd = start + 1;
    }, 0);
  } 
}
</script>

<style lang="scss" scoped>
.base-content {
    display: flex;
    width: 100%;
    height: 100%;


    .left {
        flex: 1;
        display: flex;
        height: 100%;
        flex-shrink: 0;
        flex-direction: column;
        background-color: #fff;

        .search-box {
            position: relative;
            display: flex;
            padding: 24px;

            img.search-icon {
                position: absolute;
                width: 20px;
                height: 20px;
                left: 40px;
                top: 50%;
                transform: translateY(-50%);
            }

            input[type="text"] {
                box-sizing: border-box;
                font-size: 14px;
                width: 100%;
                height: 45px;
                padding: 12px;
                padding-left: 48px;
                border: none;
                outline: none;
                border-radius: 4px;
                background: #f7f8fa;
            }
        }

        .tags {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 0 23px;



            .tag {
                position: relative;
                display: flex;
                height: 30px;
                padding: 4px 10px;
                background: #f0f0f0;
                border-radius: 4px;

                img.more {
                    width: 20px;
                    height: 20px;
                }

                span {
                    font-size: 16px;
                }

                &.unread::after {
                    position: absolute;
                    display: block;
                    content: '';
                    top: -2px;
                    right: -2px;
                    height: 8px;
                    width: 8px;
                    background-color: #FF383C;
                    border-radius: 50%;
                }
            }
        }

        .users-box {
            flex: 1;
            width: 100%;
            display: flex;
            flex-direction: column;
            overflow: auto;
            flex-shrink: 0;
            gap: 12px;
            padding: 26px 12px;


        }
    }

    .right {
        flex: 2;
        flex-shrink: 0;
        height: 100%;
        background: #f7f8fa;

        .txtarea{
            position: absolute;
            border: none;
            width: 100%;
            bottom: 40px;
            outline: none;
            background-color: #f7f8fa;
            padding: 0 15px;
        }
        .toolbar{
            width: 68%;
            height: 40px;
            
            font-size: 16px;
            position: absolute;
            bottom: 180px;
            box-shadow: #f0f0f0 5px 5px 30px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 35px 0 15px;

            .btn{
                width: 80px;
                height: 24px;
                text-align: center;
                border: 1px solid #e0e0e0;
                border-radius: 4px;
                box-shadow: 0px 1px 0px 0px rgba(0,0,0,0.10); 
            }
            .mr{
                margin-right: 10px;
            }
        }
        .sendd{
            width: 65%;
            position: absolute;
            bottom: 20px;
            display: flex;
            justify-content: space-between;
            font-size: 14px;
        }
        .send{
            width: 76px;
            height: 32px;
            margin-left: 7px;
            border-radius: 4px;
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            background-image: linear-gradient(to right, #B58542, #DFBD81);
        }
    }
}
</style>