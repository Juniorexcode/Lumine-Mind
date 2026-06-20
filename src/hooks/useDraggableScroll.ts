import { useRef, useEffect } from 'react';

export function useDraggableScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let isDown = false;
    let isDragging = false;
    let startX: number;
    let scrollLeft: number;
    let velocity = 0;
    let animationFrameId: number;
    let lastTime: number;
    let lastX: number;

    const onMouseDown = (e: MouseEvent) => {
      isDown = true;
      isDragging = false;
      el.classList.add('cursor-grabbing');
      
      // Stop ongoing momentum
      cancelAnimationFrame(animationFrameId);
      
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      lastX = e.pageX;
      lastTime = performance.now();
      velocity = 0;
    };

    const applyMomentum = () => {
      if (Math.abs(velocity) > 0.5) {
        el.scrollLeft -= velocity;
        velocity *= 0.95; // friction factor
        animationFrameId = requestAnimationFrame(applyMomentum);
      }
    };

    const onMouseLeave = () => {
      if (isDown) {
        isDown = false;
        el.classList.remove('cursor-grabbing');
        applyMomentum();
      }
    };

    const onMouseUp = () => {
      if (isDown) {
        isDown = false;
        el.classList.remove('cursor-grabbing');
        applyMomentum();
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      
      const currentX = e.pageX;
      const currentTime = performance.now();
      const dt = currentTime - lastTime;
      
      if (dt > 0) {
        velocity = ((currentX - lastX) / dt) * 16; 
      }
      
      lastX = currentX;
      lastTime = currentTime;

      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 1; 
      
      if (Math.abs(walk) > 5) {
        isDragging = true;
      }
      
      el.scrollLeft = scrollLeft - walk;
    };

    const onClickCapture = (e: MouseEvent) => {
      if (isDragging) {
        e.stopPropagation();
        e.preventDefault();
        isDragging = false;
      }
    };

    el.addEventListener('mousedown', onMouseDown);
    el.addEventListener('mouseleave', onMouseLeave);
    el.addEventListener('mouseup', onMouseUp);
    el.addEventListener('mousemove', onMouseMove);
    el.addEventListener('click', onClickCapture, { capture: true });

    return () => {
      cancelAnimationFrame(animationFrameId);
      el.removeEventListener('mousedown', onMouseDown);
      el.removeEventListener('mouseleave', onMouseLeave);
      el.removeEventListener('mouseup', onMouseUp);
      el.removeEventListener('mousemove', onMouseMove);
      el.removeEventListener('click', onClickCapture, { capture: true });
    };
  }, []);

  return ref;
}
