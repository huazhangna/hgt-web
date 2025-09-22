<template>
    <div class="calendar-container" :style="{ width: '100%', height: '98%' }">
        <div class="calendar-header">
            <h3 class="current-month">{{ currentYear }}年&nbsp;{{ currentMonth + 1 }}月</h3>
            <div class="btn-box">
                <button class="nav-btn" @click="beforeMonth"></button>
                <button class="nav-btn next" @click="nextMonth"></button>
            </div>
        </div>

        <div class="calendar-weekdays">
            <div class="weekday" v-for="day in weekdays" :key="day">{{ day }}</div>
        </div>

        <div class="calendar-days">
            <div v-for="(day, index) in calendarDays" :key="index" class="day" :class="{
                'current-month': day.isCurrentMonth,
                'today': isToday(day.date),
                'highlighted': isHighlighted(day.date),
                'weekend': isWeekend(day.date)
            }" @click="handleDayClick(day)">
                <span>{{ day.date.getDate() }}</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

const props = defineProps({
    // 高亮日期数组
    highlightedDates: {
        type: Array,
        default: () => []
    },
    // 初始日期
    initialDate: {
        type: Date,
        default: () => new Date()
    }
})

const emit = defineEmits(['date-click', 'month-change'])

const currentDate = ref(new Date(props.initialDate))
const currentYear = ref(currentDate.value.getFullYear())
const currentMonth = ref(currentDate.value.getMonth())

const weekdays = ['周一', '周二', '周三', '周四', '周五', '周六', '周天']

// 计算当前月的日历天数
const calendarDays = computed(() => {
    const year = currentYear.value
    const month = currentMonth.value

    // 获取当月第一天
    const firstDay = new Date(year, month, 1)
    // 获取当月最后一天
    const lastDay = new Date(year, month + 1, 0)
    // 获取当月第一天是周几 (0-6, 0是周日)
    const firstDayWeekday = firstDay.getDay()
    // 调整周一到周日显示，需要计算偏移
    const startOffset = firstDayWeekday === 0 ? 6 : firstDayWeekday - 1

    // 获取上个月的最后几天
    const prevMonthLastDay = new Date(year, month, 0).getDate()
    const days = []

    // 添加上个月的日期
    for (let i = startOffset - 1; i >= 0; i--) {
        const date = new Date(year, month - 1, prevMonthLastDay - i)
        days.push({
            date,
            isCurrentMonth: false
        })
    }

    // 添加当月的日期
    for (let i = 1; i <= lastDay.getDate(); i++) {
        const date = new Date(year, month, i)
        days.push({
            date,
            isCurrentMonth: true
        })
    }

    // 添加下个月的日期（补齐42个格子）
    const remainingDays = 42 - days.length
    for (let i = 1; i <= remainingDays; i++) {
        const date = new Date(year, month + 1, i)
        days.push({
            date,
            isCurrentMonth: false
        })
    }

    return days
})

// 检查是否是今天
const isToday = (date) => {
    const today = new Date()
    return (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
    )
}

// 检查是否是周末
const isWeekend = (date) => {
    const weekday = date.getDay()
    return weekday === 0 || weekday === 6
}

// 检查是否高亮
const isHighlighted = (date) => {
    return props.highlightedDates.some(highlightDate =>
        isSameDay(new Date(highlightDate), date)
    )
}

// 比较两个日期是否是同一天
const isSameDay = (date1, date2) => {
    return (
        date1.getDate() === date2.getDate() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getFullYear() === date2.getFullYear()
    )
}

// 下个月
const nextMonth = () => {
    if (currentMonth.value === 11) {
        currentMonth.value = 0
        currentYear.value++
    } else {
        currentMonth.value++
    }
    emitMonthChange()
}

// 上个月
const beforeMonth = () => {
    if (currentMonth.value === 0) {
        currentMonth.value = 11
        currentYear.value--
    } else {
        currentMonth.value--
    }
    emitMonthChange()
}

// 发射月份变化事件
const emitMonthChange = () => {
    emit('month-change', {
        year: currentYear.value,
        month: currentMonth.value + 1,
        date: new Date(currentYear.value, currentMonth.value, 1)
    })
}

// 日期点击事件
const handleDayClick = (day) => {
    emit('date-click', day.date)
}

// 监听初始日期变化
watch(() => props.initialDate, (newDate) => {
    currentDate.value = new Date(newDate)
    currentYear.value = currentDate.value.getFullYear()
    currentMonth.value = currentDate.value.getMonth()
})

// 暴露方法给父组件
defineExpose({
    nextMonth,
    beforeMonth,
    goToToday: () => {
        const today = new Date()
        currentYear.value = today.getFullYear()
        currentMonth.value = today.getMonth()
        emitMonthChange()
    },
    getCurrentDate: () => new Date(currentYear.value, currentMonth.value, 1)
})
</script>

<style scoped>
.calendar-container {
    display: flex;
    flex-direction: column;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    padding-bottom: 30px;
}

.calendar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px 0;
}

.current-month {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
}

.btn-box {
    display: flex;
    gap: 8px;
}

.nav-btn {
    border: none;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    cursor: pointer;
    background-image: url(@/assets/images/上一月@2x.png);
    background-size: cover;
    transition: all 0.3s;
}

.nav-btn.next {
    background-image: url(@/assets/images/下一月@2x.png);
}

.calendar-weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
}

.weekday {
    padding: 12px;
    text-align: center;
    font-size: 12px;
    font-weight: 600;
    color: #909399;
    margin-bottom: 20px;
}



.calendar-days {
    display: grid;
    gap: 6px;
    grid-template-columns: repeat(7, 1fr);
    grid-template-rows: repeat(6, 1fr);
    flex: 1;
}

.day {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    cursor: pointer;
    border: 1px solid transparent;
    transition: all 0.2s;
}

.day:hover {
    background: #f5f7fa;
    border-color: #e4e7ed;
}

.day.current-month {
    color: #606266;
}

.day:not(.current-month) {
    color: #c0c4cc;
    opacity: 0.6;
}

.day.today {
    border: 1px solid goldenrod;
    color: #000;
    border-radius: 4px;
    font-weight: 600;
}

.day.highlighted span {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 30px;
    height: 30px;
    background-image: var(--background-golden);
    color: white;
    border-radius: 50%;
    font-weight: 600;
}

.day.weekend:not(.today):not(.highlighted) {
    color: #f56c6c;
}

.day.weekend:not(.current-month) {
    color: #f8a5a5;
}
</style>
