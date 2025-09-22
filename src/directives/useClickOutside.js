// src/directives/clickOutside.js
export const clickOutside = {
    beforeMount(el, binding) {
        el._clickOutsideHandler = function(event) {
            // 检查点击是否在元素外部
            if (!(el === event.target || el.contains(event.target))) {
                // 调用绑定的方法
                binding.value(event)
            }
        }
        setTimeout(() => {
            document.addEventListener('click', el._clickOutsideHandler)
        }, 0)
    },
    unmounted(el) {
        if (el._clickOutsideHandler) {
            document.removeEventListener('click', el._clickOutsideHandler)
            delete el._clickOutsideHandler
        }
    }
}
