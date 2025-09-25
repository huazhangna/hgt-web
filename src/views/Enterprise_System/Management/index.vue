<template>
  <div class="base-box">
    <div class="top-nav-box">
      <div class="search-box">
        <div class="search-content">
          <input type="text" placeholder="输入姓名、账号进行搜索...">
        </div>
        <div class="btn">搜索</div>
      </div>
      <div class="add-btn" @click="openAddDrawer = true">＋添加账号</div>
    </div>
    <div class="content-box">
      <div class="table-container">
        <div class="table-header">
          <div class="th" style="width: 5%;"><input type="checkbox"></div>
          <div class="th" style="width: 25%;">姓名</div>
          <div class="th" style="width: 30%;">账号</div>
          <div class="th" style="width: 20%;">账号角色</div>
          <div class="th" style="width: 20%;">操作</div>
        </div>
        <div class="table-body">
          <div class="table-row" v-for="item in userInfoList">
            <div class="td" style="width: 5%;">
              <input type="checkbox">
            </div>
            <div class="td" style="width: 25%;">
              <img :src="item.avatar" class="avatar">
              <span>{{ item.name }}</span>
            </div>
            <div class="td" style="width: 30%;">{{ item.phone?.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3') || '无' }}
            </div>
            <div class="td" style="width: 20%;">{{ item.role }}</div>
            <div class="td" style="width: 20%;">
              <span class="action-btn">编辑权限</span>
              <span class="action-btn">删除</span>
              <span class="action-btn">···</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <AddDrawer v-model="openAddDrawer" v-model:list="userInfoList" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import user_pic_1 from '@/assets/images/头像1@2x.png'
import user_pic_2 from '@/assets/images/头像2@2x.png'
import user_pic_3 from '@/assets/images/头像3@2x.png'
import user_pic_4 from '@/assets/images/头像4@2x.png'
import user_pic_5 from '@/assets/images/头像5@2x.png'
import AddDrawer from './components/AddDrawer.vue';

const openAddDrawer = ref(false)
const userInfoList = ref([
  { avatar: user_pic_1, name: '钱小多', phone: '13456456223', role: 'CEO', remarks: '', show: false },
  { avatar: user_pic_2, name: '王二妮', phone: '13842182632', role: 'CFO', remarks: '', show: false },
  { avatar: user_pic_3, name: '赵菲菲', phone: '15723552022', role: 'CTO', remarks: '', show: false },
  { avatar: user_pic_4, name: '周明明', phone: '17625212202', role: '招聘HR', remarks: '', show: false },
  { avatar: user_pic_5, name: '唐小宝', phone: '18511472630', role: '招聘HR', remarks: '', show: false },
  { avatar: user_pic_1, name: '胡飞飞', phone: '13842182632', role: '招聘HR', remarks: '', show: false }
])
</script>

<style lang="scss" scoped>
.base-box {
  .top-nav-box {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 43px;
    height: 104px;
    background-color: #fff;

    .search-box {
      display: flex;
      width: 674px;
      height: 56px;
      background: #f2f2f2;
      border-radius: 8px;

      .search-content {
        flex: 1;

        input[type='text'] {
          box-sizing: border-box;
          font-family: PingFang SC, PingFang SC-400;
          font-size: 18px;
          width: 100%;
          height: 100%;
          padding: 0 26px;
          outline: none;
          border: none;
          background-color: transparent;
        }
      }

      .btn {
        flex-shrink: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 20px;
        color: #666666;
        width: 218px;
        border-radius: 0 8px 8px 0;
        background: #e0e0e0;
      }
    }

    .add-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      color: #fff;
      font-size: 16px;
      width: 132px;
      height: 56px;
      background-image: var(--background-golden);
      border-radius: 4px;
    }
  }

  .content-box {
    padding: 24px 40px;

    .table-container {
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
    }

    .table-header {
      display: flex;
      background-color: #fafafa;
      border-bottom: 1px solid #e8e8e8;
    }

    .table-body {
      .table-row {
        display: flex;

        &:hover {
          background-color: #f5f5f5;
        }
      }
    }

    .th,
    .td {
      display: flex;
      align-items: center;
      font-size: 18px;
      padding: 0 16px;
      min-height: 60px;
      box-sizing: border-box;
    }

    .th {
      font-size: 16px;
      height: 60px;
      font-weight: 600;
      color: #333;
    }

    .td {
      height: 80px;
      color: #666;

    }

    // 头像样式
    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      margin-right: 12px;
    }

    // 操作按钮样式
    .action-btn {
      margin-right: 20px;
      color: #000;
      cursor: pointer;

      &:hover {
        color: goldenrod;
      }
    }
  }
}
</style>