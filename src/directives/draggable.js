// src/directives/draggable.js
const draggable = {
  mounted(el, binding) {
    // 确保元素是绝对定位
    if (getComputedStyle(el).position !== 'absolute') {
      el.style.position = 'absolute';
    }

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;

    // 设置光标样式
    el.style.cursor = 'move';
    el.style.userSelect = 'none';

    // 鼠标按下事件
    const onMouseDown = (e) => {
      // 阻止默认行为和冒泡
      e.preventDefault();
      e.stopPropagation();

      isDragging = true;
      
      // 记录初始位置
      startX = e.clientX;
      startY = e.clientY;
      
      // 获取元素当前位置
      const rect = el.getBoundingClientRect();
      initialLeft = rect.left;
      initialTop = rect.top;

      // 添加事件监听
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      
      // 添加拖动样式类
      el.classList.add('dragging');
      
      // 触发开始拖拽事件
      if (binding.value && typeof binding.value.onStart === 'function') {
        binding.value.onStart({ x: initialLeft, y: initialTop });
      }
    };

    // 鼠标移动事件
    const onMouseMove = (e) => {
      if (!isDragging) return;

      // 计算移动距离
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      // 更新元素位置
      const newLeft = initialLeft + dx;
      const newTop = initialTop + dy;

      // 边界检查（可选）
      const boundary = binding.value?.boundary;
      if (boundary) {
        const parentRect = el.parentElement.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        
        // 确保元素不超出父容器边界
        const constrainedLeft = Math.max(0, Math.min(newLeft, parentRect.width - elRect.width));
        const constrainedTop = Math.max(0, Math.min(newTop, parentRect.height - elRect.height));
        
        el.style.left = `${constrainedLeft}px`;
        el.style.top = `${constrainedTop}px`;
      } else {
        el.style.left = `${newLeft}px`;
        el.style.top = `${newTop}px`;
      }

      // 触发拖拽中事件
      if (binding.value && typeof binding.value.onDrag === 'function') {
        binding.value.onDrag({ 
          x: parseFloat(el.style.left), 
          y: parseFloat(el.style.top),
          dx,
          dy
        });
      }
    };

    // 鼠标释放事件
    const onMouseUp = () => {
      if (!isDragging) return;

      isDragging = false;
      
      // 移除事件监听
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      
      // 移除拖动样式类
      el.classList.remove('dragging');
      
      // 触发结束拖拽事件
      if (binding.value && typeof binding.value.onEnd === 'function') {
        binding.value.onEnd({ 
          x: parseFloat(el.style.left), 
          y: parseFloat(el.style.top) 
        });
      }
    };

    // 添加鼠标按下事件监听
    el.addEventListener('mousedown', onMouseDown);

    // 保存事件处理函数以便卸载时移除
    el._draggableHandlers = {
      onMouseDown,
      onMouseMove,
      onMouseUp
    };
  },

  unmounted(el) {
    // 移除事件监听
    if (el._draggableHandlers) {
      el.removeEventListener('mousedown', el._draggableHandlers.onMouseDown);
      document.removeEventListener('mousemove', el._draggableHandlers.onMouseMove);
      document.removeEventListener('mouseup', el._draggableHandlers.onMouseUp);
    }
  }
};

export default draggable;
