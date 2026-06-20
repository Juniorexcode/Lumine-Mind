import { useEffect, type RefObject } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

export const useTiltEffect = (ref: RefObject<HTMLElement>) => {
  // const _x = useMotionValue(0);
  // const _y = useMotionValue(0);

  // Smooth springs for rotation
  const rotateX = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 });

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      
      const width = rect.width;
      const height = rect.height;

      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Calculate percentage from center (-0.5 to +0.5)
      const xPct = mouseX / width - 0.5;
      const yPct = mouseY / height - 0.5;

      // Update motion values inside requestAnimationFrame for better performance
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        // Multiplier to increase/decrease tilt intensity
        rotateX.set(yPct * -20); // Tilt up/down
        rotateY.set(xPct * 20);  // Tilt left/right
      });
    };

    const handleMouseLeave = () => {
      cancelAnimationFrame(animationFrameId);
      rotateX.set(0);
      rotateY.set(0);
    };

    const node = ref.current;
    if (node) {
      node.addEventListener('mousemove', handleMouseMove);
      node.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (node) {
        node.removeEventListener('mousemove', handleMouseMove);
        node.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [ref, rotateX, rotateY]);

  return { rotateX, rotateY };
};
