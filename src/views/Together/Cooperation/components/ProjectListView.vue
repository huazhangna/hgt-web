<template>
    <div :class="{ 'introduce-list-mask': showMask }">
        <div class="introduce-list" ref="infoListContainer">
            <div class="item" v-for="(item, index) in projectList" :key="index">
                <div class="pic" :style="{ backgroundImage: `url(${item.attachment})` }"></div>
                <div class="title">{{ item.fileName }}</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
const props = defineProps({
    projectList: { type: Array, default: [] },
    showMask: { type: Boolean, default: false }
})
const infoListContainer = ref(null)
let isDragging = false
let startX = 0
let scrollLeft = 0

const startDrag = (e) => {
    isDragging = true
    startX = e.pageX - infoListContainer.value.offsetLeft
    scrollLeft = infoListContainer.value.scrollLeft
    infoListContainer.value.style.cursor = 'grabbing'
    infoListContainer.value.style.userSelect = 'none'
}

const duringDrag = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - infoListContainer.value.offsetLeft
    const walk = (x - startX) * 2 // 乘以2增加拖动灵敏度
    infoListContainer.value.scrollLeft = scrollLeft - walk
}

const endDrag = () => {
    isDragging = false
    infoListContainer.value.style.cursor = 'grab'
}

onMounted(() => {
    if (!infoListContainer?.value) return
    const container = infoListContainer.value
    container.addEventListener('mousedown', startDrag)
    container.addEventListener('mousemove', duringDrag)
    container.addEventListener('mouseup', endDrag)
    container.addEventListener('mouseleave', endDrag)
})

onUnmounted(() => {
    if (!infoListContainer?.value) return
    const container = infoListContainer.value
    container.removeEventListener('mousedown', startDrag)
    container.removeEventListener('mousemove', duringDrag)
    container.removeEventListener('mouseup', endDrag)
    container.removeEventListener('mouseleave', endDrag)
})
</script>

<style lang="scss" scoped>
.introduce-list {
    width: 100%;
    user-select: none;
    display: flex;
    overflow: auto;
    gap: 24px;
    padding: 10px 0;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    -webkit-user-drag: none;

    * {
        -webkit-user-drag: none;
    }

    &::-webkit-scrollbar {
        height: 6px;
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        transition: .3s all;
    }

    &:hover::-webkit-scrollbar-thumb {
        background: rgba(0, 0, 0, 0.2);
        border-radius: 3px;
    }

    // 增加阴影
    .item:hover {
        box-shadow: 4px 2px 15.9px 0px rgba(0, 0, 0, 0.229);
    }

    .item {
        display: flex;
        flex-direction: column;
        width: 276px;
        height: 207px;
        transition: all .5s;
        scroll-snap-align: start;
        flex-shrink: 0;
        position: relative;
        border-radius: 20px;
        border: 1px solid #e0e0e0;

        .pic {
            height: 155px;
            border-radius: 20px 20px 0 0;
            background-color: rgb(222, 222, 222);
            background-repeat: no-repeat;
            background-position: center center;
            background-size: cover;
        }

        .title {
            flex: 1;
            padding: 16px 24px;
            font-size: 16px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
    }
}

.introduce-list-mask {
    width: 100%;
    position: relative;
    overflow: hidden;

    &::after {
        position: absolute;
        right: 0;
        top: 0;
        content: '';
        display: block;
        height: 100%;
        width: 120px;
        background-image: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.8) 50%, white 100%);
        pointer-events: none;
        z-index: 2;
    }
}
</style>