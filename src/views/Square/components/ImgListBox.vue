<template>
    <div class="img-box">
        <div 
            class="item" 
            v-for="(item, index) in imgList" 
            :key="index"
            :style="{ backgroundImage: `url(${item})` }"
            @click="openLightbox(index)"
        ></div>
        
        <!-- 大图查看模态框 -->
        <div v-if="showLightbox" class="lightbox" @click="closeLightbox">
            <div class="lightbox-content" @click.stop>
                <!-- 关闭按钮 -->
                <button class="close-btn" @click="closeLightbox">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
                
                <!-- 图片容器 -->
                <div class="image-container">
                    <img :src="currentImage" :alt="`图片 ${currentIndex + 1}`" />
                </div>
                
                <!-- 导航按钮 -->
                <button 
                    v-if="imgList.length > 1"
                    class="nav-btn prev-btn" 
                    @click="prevImage"
                    :disabled="currentIndex === 0"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
                
                <button 
                    v-if="imgList.length > 1"
                    class="nav-btn next-btn" 
                    @click="nextImage"
                    :disabled="currentIndex === imgList.length - 1"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
                
                <!-- 图片指示器 -->
                <div v-if="imgList.length > 1" class="image-indicator">
                    <span class="current">{{ currentIndex + 1 }}</span>
                    <span class="separator">/</span>
                    <span class="total">{{ imgList.length }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
    imgList: { type: Array, default: [] }
})

const showLightbox = ref(false)
const currentIndex = ref(0)

const currentImage = computed(() => props.imgList[currentIndex.value])

const openLightbox = (index) => {
    currentIndex.value = index
    showLightbox.value = true
    document.body.style.overflow = 'hidden' // 防止背景滚动
}

const closeLightbox = () => {
    showLightbox.value = false
    document.body.style.overflow = '' // 恢复背景滚动
}

const prevImage = () => {
    if (currentIndex.value > 0) {
        currentIndex.value--
    }
}

const nextImage = () => {
    if (currentIndex.value < props.imgList.length - 1) {
        currentIndex.value++
    }
}

// 键盘事件支持
const handleKeydown = (event) => {
    if (!showLightbox.value) return
    
    switch(event.key) {
        case 'Escape':
            closeLightbox()
            break
        case 'ArrowLeft':
            prevImage()
            break
        case 'ArrowRight':
            nextImage()
            break
    }
}

// 添加键盘事件监听
import { onMounted, onUnmounted } from 'vue'
onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
})
onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
})
</script>

<style lang="scss" scoped>
.img-box {
    margin-top: 8px;
    width: 100%;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 26px;

    .item {
        height: 130px;
        background-color: #e0e0e0;
        border-radius: 20px;
        background-position: center center;
        background-repeat: no-repeat;
        background-size: cover;
        cursor: pointer;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
        
        &:hover {
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
            
            &::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.1);
                border-radius: 20px;
            }
        }
        
        &:active {
            transform: translateY(0);
        }
    }
}

// 大图查看模态框样式
.lightbox {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    animation: fadeIn 0.3s ease;
    
    .lightbox-content {
        position: relative;
        max-width: 90vw;
        max-height: 90vh;
        display: flex;
        align-items: center;
        justify-content: center;
        
        .close-btn {
            position: absolute;
            top: -50px;
            right: 0;
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 8px;
            border-radius: 50%;
            transition: all 0.3s ease;
            z-index: 1001;
            
            &:hover {
                background: rgba(255, 255, 255, 0.1);
                transform: scale(1.1);
            }
            
            svg {
                display: block;
            }
        }
        
        .image-container {
            display: flex;
            align-items: center;
            justify-content: center;
            
            img {
                max-width: 100%;
                max-height: 80vh;
                object-fit: contain;
                border-radius: 12px;
                animation: zoomIn 0.3s ease;
            }
        }
        
        .nav-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.1);
            border: none;
            color: white;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            z-index: 1001;
            
            &:hover:not(:disabled) {
                background: rgba(255, 255, 255, 0.2);
                transform: translateY(-50%) scale(1.1);
            }
            
            &:disabled {
                opacity: 0.3;
                cursor: not-allowed;
            }
            
            &.prev-btn {
                left: -70px;
            }
            
            &.next-btn {
                right: -70px;
            }
            
            svg {
                display: block;
            }
        }
        
        .image-indicator {
            position: absolute;
            bottom: -50px;
            left: 50%;
            transform: translateX(-50%);
            color: white;
            font-size: 16px;
            font-weight: 500;
            
            .current {
                color: #fff;
            }
            
            .separator {
                margin: 0 8px;
                opacity: 0.7;
            }
            
            .total {
                opacity: 0.7;
            }
        }
    }
}

// 动画
@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@keyframes zoomIn {
    from {
        opacity: 0;
        transform: scale(0.8);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}
</style>
