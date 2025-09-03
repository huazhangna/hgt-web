<template>
    <div class="expand-box">
        <div v-if="pageLen > 3" :class="{ up: true, over: selectItem == 0 }" @click="preOne">
            <img src="@/assets/images/前 icon@2x.png" alt="">
        </div>
        <div v-if="pageLen > 3" :class="{ down: true, over: selectItem >= pageLen - 3 }" @click="nextOne">
            <img src="@/assets/images/后@2x.png">
        </div>
        <div class="introduce-user-list" ref="itemContainer">
            <div :class="{ item: true }" v-for="(item, index) in cutPicList" :key="index" :data-index="index">
                <div v-for="(imgUrl, index) in item" :key="imgUrl" class="imgBox"
                    :style="{ backgroundImage: `url(${imgUrl})` }"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps({
    imgList: { type: Array, default: [] },
    pageNum: { type: Number, default: 2 }
})

const pageLen = Math.ceil(props.imgList.length / props.pageNum)

// 切割成合适的数组
const cutPicList = computed(() => {
    return props.imgList.reduce((acc, _, i) => (i % props.pageNum ? acc : [...acc, props.imgList.slice(i, i + props.pageNum)]), [])
})

const selectItem = ref(0)
const itemContainer = ref(null)

watch(selectItem, () => {
    console.log(selectItem.value);

})
const preOne = () => {
    if (selectItem.value > 0) {
        selectItem.value--
        scrollToSelected()
    }
}

const nextOne = () => {
    if (selectItem.value < cutPicList.value.length - 1) {
        selectItem.value++
        scrollToSelected()
    }
}

// 精准偏移量滚动方案
const scrollToSelected = () => {
    nextTick(() => {
        if (!itemContainer.value) return
        const container = itemContainer.value
        const selectedElement = container.querySelector(`.item[data-index="${selectItem.value}"]`)
        if (selectedElement) {
            const containerWidth = container.offsetWidth
            const itemLeft = selectedElement.offsetLeft
            let scrollTo = itemLeft
            const maxScroll = container.scrollWidth - containerWidth
            scrollTo = Math.max(0, Math.min(scrollTo, maxScroll))
            container.scrollTo({
                left: scrollTo,
                behavior: 'smooth'
            })
        }
    })
}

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
.expand-box {
    width: 100%;
    box-sizing: border-box;
    position: relative;

    &:hover .up {
        display: flex;
    }

    &:hover .down {
        display: flex;
    }

    .up,
    .down {
        user-select: none;
        display: none;
        justify-content: center;
        align-items: center;
        width: 48px;
        height: 56px;
        background-color: #ffffff8e;
        border-radius: 15px;
        box-shadow: 1px 4px 7.3px 0px rgba(0, 0, 0, 0.04);
        position: absolute;
        z-index: 1;
        top: 50%;
        transform: translateY(-50%);

        &.over {
            opacity: .5;
            pointer-events: none;
        }

        img {
            width: 32px;
        }
    }

    .up {
        left: 0;
    }

    .down {
        right: 0;
    }

    .introduce-user-list {
        width: 798px;
        user-select: none;
        display: flex;
        overflow: auto;
        gap: 12px;

        &::-webkit-scrollbar {
            height: 6px;
            background: transparent;
        }

        .item {
            display: flex;
            flex-direction: column;
            gap: 12px;
            flex-shrink: 0;
            width: 258px;

            .imgBox {
                width: 100%;
                height: 158px;
                border-radius: 20px;
                background-size: cover;
                background-position: center center;
            }
        }
    }
}
</style>