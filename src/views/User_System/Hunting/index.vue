<template>
    <div class="jobWant-box">
        <!-- <div class="menu-box">
            <div class="item select">
                <span>正在沟通 102</span>
            </div>
            <div class="item">
                <span>面试 8</span>
            </div>
            <div class="item">
                <span>感兴趣 10</span>
            </div>
        </div> -->
        <div class="jobHunting-content">
            <JobHuntingItem v-model="positionInfoList"></JobHuntingItem>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import JobHuntingItem from './components/JobHuntingItem.vue';
import { getMyPosition } from '@/apis/user'

const positionInfoList = ref([])
onMounted(() => {
    getMyPositionList()
})

const getMyPositionList = async() =>{
    const res = await getMyPosition()
    positionInfoList.value = res.data.items
    console.log("求", positionInfoList)
}
</script>

<style lang="scss" scoped>
.jobWant-box {
    display: flex;
    flex-direction: column;
    gap: 21px;

    .menu-box {
        flex-shrink: 0;
        display: flex;
        gap: 24px;

        .item {
            padding: 8px 16px;
            background-color: #fff;
            border-radius: 8px;

            span {
                font-size: 18px;
            }

            &.select {
                background-image: var(--background-lightGolden3);

                span {
                    font-weight: 800;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }
    }

    .jobHunting-content {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }
}
</style>