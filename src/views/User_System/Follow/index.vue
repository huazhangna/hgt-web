<template>
    <div class="top-nav">
        <div class="batch-btn">批量选择</div>
    </div>
    <div class="follow-box">
        <FollowItem v-for="item in 6"></FollowItem>
    </div>
</template>

<script setup>
import FollowItem from './components/FollowItem.vue';


</script>

<style lang="scss" scoped>
.top-nav {
    display: flex;
    justify-content: end;
    align-items: center;
    margin-bottom: 24px;

    .batch-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 18px;
        padding: 8px 16px;
        background: #ffffff;
        border-radius: 8px;
    }
}

.follow-box {
    display: grid;
    gap: 25px;
    grid-template-columns: repeat(3, 1fr);
}
</style>