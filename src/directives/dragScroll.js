// directives/dragScroll.js
export const dragScroll = {
    mounted(el, binding) {
        const options = {
            hideScrollbar: binding.value?.hideScrollbar ?? true,
            dragEnabled: binding.value?.dragEnabled ?? true,
            sensitivity: binding.value?.sensitivity ?? 1.5
        }

        // 添加基础样式
        Object.assign(el.style, {
            overflow: 'auto',
            cursor: 'grab',
            userSelect: 'none',
            WebkitUserSelect: 'none'
        })

        // 隐藏滚动条
        if (options.hideScrollbar) {
            hideScrollbar(el)
        }

        // 启用拖拽功能
        if (options.dragEnabled) {
            setupDragScroll(el, options.sensitivity)
        }

        el._dragScrollOptions = options
    },

    updated(el, binding) {
        if (el._dragScrollOptions) {
            Object.assign(el._dragScrollOptions, binding.value)
        }
    },

    unmounted(el) {
        cleanup(el)
    }
}

function hideScrollbar(el) {
    if (!el.classList.contains('hide-scrollbar')) {
        el.classList.add('hide-scrollbar')
    }
}

function setupDragScroll(el, sensitivity) {
    let isDragging = false
    let startX, startY
    let scrollLeft, scrollTop

    const onMouseDown = (e) => {
        if (e.button !== 0) return

        isDragging = true
        el.style.cursor = 'grabbing'

        startX = e.pageX - el.offsetLeft
        startY = e.pageY - el.offsetTop
        scrollLeft = el.scrollLeft
        scrollTop = el.scrollTop

        e.preventDefault()
        e.stopPropagation()
    }

    const onMouseMove = (e) => {
        if (!isDragging) return

        const x = e.pageX - el.offsetLeft
        const y = e.pageY - el.offsetTop

        el.scrollLeft = scrollLeft - (x - startX) * sensitivity
        el.scrollTop = scrollTop - (y - startY) * sensitivity
    }

    const onMouseUp = () => {
        isDragging = false
        el.style.cursor = 'grab'
    }

    // 添加事件监听
    el.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)

    // 保存引用
    el._dragScrollHandlers = { onMouseDown, onMouseMove, onMouseUp }

    // 添加触摸支持
    setupTouchEvents(el, sensitivity)
}

function setupTouchEvents(el, sensitivity) {
    let startX, startY
    let scrollLeft, scrollTop

    const onTouchStart = (e) => {
        if (e.touches.length !== 1) return

        const touch = e.touches[0]
        startX = touch.clientX
        startY = touch.clientY
        scrollLeft = el.scrollLeft
        scrollTop = el.scrollTop

        e.preventDefault()
    }

    const onTouchMove = (e) => {
        if (e.touches.length !== 1) return

        const touch = e.touches[0]
        const x = touch.clientX
        const y = touch.clientY

        el.scrollLeft = scrollLeft - (x - startX) * sensitivity
        el.scrollTop = scrollTop - (y - startY) * sensitivity

        e.preventDefault()
    }

    el.addEventListener('touchstart', onTouchStart, { passive: false })
    el.addEventListener('touchmove', onTouchMove, { passive: false })

    el._touchHandlers = { onTouchStart, onTouchMove }
}

function cleanup(el) {
    // 清理鼠标事件
    if (el._dragScrollHandlers) {
        const { onMouseDown, onMouseMove, onMouseUp } = el._dragScrollHandlers
        el.removeEventListener('mousedown', onMouseDown)
        document.removeEventListener('mousemove', onMouseMove)
        document.removeEventListener('mouseup', onMouseUp)
    }

    // 清理触摸事件
    if (el._touchHandlers) {
        const { onTouchStart, onTouchMove } = el._touchHandlers
        el.removeEventListener('touchstart', onTouchStart)
        el.removeEventListener('touchmove', onTouchMove)
    }
}
