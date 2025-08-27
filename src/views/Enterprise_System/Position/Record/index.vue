<template>
  <div class="record-box">
    <div class="title">
      <div class="info">
        <h3>教育客服经理</h3>
        <span>全职 | 西安 | 8-10年 | 本科 | 8-13K</span>
      </div>
      <div class="btn">
        <span>查看职位</span>
      </div>
    </div>
    <div class="content">
      <div class="navBar">
        <div class="type-box">
          <div :class="{ item: true, select: query.type == 'seeme' }" @click="query.type = 'seeme'">看过我</div>
          <div :class="{ item: true, select: query.type == 'dialog' }" @click="query.type = 'dialog'">沟通过</div>
          <div :class="{ item: true, select: query.type == 'wait' }" @click="query.type = 'wait'">感兴趣</div>
        </div>
        <div class="filter-box">
          <SelectBar v-model="query.academic" :select-list="academicList"></SelectBar>
          <SelectBar v-model="query.exp" :select-list="expList"></SelectBar>
          <SelectBar v-model="query.jobHunting" :select-list="jobHuntingList"></SelectBar>
          <div class="item">
            更多
            <img src="@/assets/images/筛选 icon@2x.png">
          </div>
          <div class="item">重置</div>
        </div>
      </div>
      <div class="box-card">

      </div>
    </div>
  </div>
</template>

<script setup>
import SelectBar from '@/components/SelectBar.vue';
import { onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
const academicList = ref([
  { label: '学历', value: '', disabled: true },
  { label: '不限', value: '' },
  { label: '初中', value: '初中' },
  { label: '高中', value: '高中' },
  { label: '本科', value: '本科' },
  { label: '大专', value: '大专' }
])
const expList = ref([
  { label: '工作经验', value: '', disabled: true },
  { label: '不限', value: '' },
  { label: '1年', value: '1年' },
  { label: '2年', value: '2年' },
  { label: '3年', value: '3年' },
  { label: '4年以上', value: '4年以上' }
])
const jobHuntingList = ref([
  { label: '工作经验', value: '', disabled: true },
  { label: '不限', value: '' },
  { label: '离职', value: '离职' },
  { label: '就职', value: '就职' }
])
const route = useRoute()

const query = reactive({
  type: route.query.qt || 'seeme',
  academic: '',
  exp: '',
  jobHunting: ''
})
</script>

<style lang="scss" scoped>
.record-box {
  .title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 40px;
    height: 92px;
    background-color: #fff;

    .info {
      display: flex;
      align-items: end;
      gap: 16px;

      h3 {
        font-size: 20px;
      }

      span {
        font-size: 16px;
        color: #666666;
      }
    }

    .btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 106px;
      height: 36px;
      border: 1px solid #e0e0e0;
      background-image: var(--background-lightGolden2);
      border-radius: 4px;

      span {
        font-size: 14px;
        font-weight: 800;
        color: transparent;
        background-clip: text;
        -webkit-background-clip: text;
        background-image: var(--background-golden);
      }
    }
  }

  .content {
    padding: 24px 42px;

    .navBar {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .type-box {
        display: flex;
        align-items: center;
        gap: 8px;

        .item {
          padding: 8px 16px;
          background-color: #fff;
          font-size: 16px;
          border-radius: 8px;

          &.select {
            background-image: var(--background-golden);
            color: #fff;
          }
        }
      }

      .filter-box {
        display: flex;
        align-items: center;
        gap: 24px;

        .item {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 8px;
          font-size: 18px;
          background: #f4f4f4;
          border-radius: 8px;

          img {
            width: 18px;
            height: 18px;
          }
        }
      }
    }

    .box-card {
      margin: 24px 0;
    }
  }
}
</style>