import { useEffect } from 'react';

const isScrollableElement = (element: HTMLElement | null) => {
  let node = element;

  while (node && node !== document.body) {
    const styles = window.getComputedStyle(node);
    const canScrollY = /(auto|scroll|overlay)/.test(styles.overflowY);

    if (canScrollY && node.scrollHeight > node.clientHeight + 1) {
      return true;
    }

    node = node.parentElement;
  }

  return false;
};

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const useSmoothScroll = () => {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hasCoarsePointer = window.matchMedia('(pointer: coarse)');

    if (prefersReducedMotion.matches || hasCoarsePointer.matches) {
      return undefined;
    }

    let frameId: number | null = null;
    let currentY = window.scrollY;
    let targetY = window.scrollY;

    const getMaxScroll = () => Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);

    const stopAnimation = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const animate = () => {
      const distance = targetY - currentY;

      if (Math.abs(distance) < 0.5) {
        currentY = targetY;
        window.scrollTo({ top: targetY, behavior: 'auto' });
        stopAnimation();
        return;
      }

      currentY += distance * 0.14;
      window.scrollTo({ top: currentY, behavior: 'auto' });
      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) {
        return;
      }

      const eventTarget = event.target instanceof HTMLElement ? event.target : null;

      if (isScrollableElement(eventTarget)) {
        return;
      }

      event.preventDefault();
      targetY = clamp(targetY + event.deltaY, 0, getMaxScroll());
      startAnimation();
    };

    const syncScrollState = () => {
      if (frameId !== null) {
        return;
      }

      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', syncScrollState, { passive: true });
    window.addEventListener('resize', syncScrollState);

    return () => {
      stopAnimation();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', syncScrollState);
      window.removeEventListener('resize', syncScrollState);
    };
  }, []);
};