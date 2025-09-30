<template>
    <div class="base-interview-box">
        <div class="interview-box">
            <div class="left">
                <div class="calendar-box">
                    <CalendarCtx :highlighted-dates="highlightedDates"></CalendarCtx>
                </div>
            </div>
            <div class="right">
                <InterviewItem v-for="item in 7"></InterviewItem>
            </div>
        </div>
    </div>
</template>

<script setup>
import CalendarCtx from './components/CalendarCtx.vue';
import InterviewItem from './components/InterviewItem.vue';
import { ref } from 'vue';

const highlightedDates = ref([
    '2025-09-15',
    '2025-09-20',
    '2025-09-25'
])

</script>

<style lang="scss" scoped>
.base-interview-box {
    display: flex;
    flex-direction: column;
    padding: 24px 40px;
    height: 100%;

    .interview-box {
        display: flex;
        flex-shrink: 0;
        height: 812px;
        background: #ffffff;
        border-radius: 30px;


        .left {
            padding: 40px;
            width: 544px;
            border-right: 1px solid #e0e0e0;

            .calendar-box {
                width: 100%;
                height: 450px;
            }
        }

        .right {
            flex: 1;
            flex-shrink: 0;
            overflow: auto;
            display: flex;
            flex-direction: column;
            gap: 24px;
            margin: 32px;
            margin-right: 0;
            padding-right: 32px;
        }
    }
}
</style>