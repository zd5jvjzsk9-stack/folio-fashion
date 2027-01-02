import { type RefObject, useEffect } from 'react';

const DURATION = 750;
const TOUCH_THRESHOLD = 8;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Makes the pinned cover all-or-nothing: a small scroll down brings the page
 * fully over it, a small scroll up from the top of the page reveals it again.
 * Past the cover, scrolling is native.
 */
export function useCoverSnap(coverRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const cover = coverRef.current;
    if (!cover) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let animating = false;
    let finishedAt = -Infinity;
    let lastWheelAt = -Infinity;
    let lastY = window.scrollY;
    let goingDown = true;
    let touch: { x: number; y: number } | null = null;
    let idle = 0;

    const end = () => Math.ceil(cover.getBoundingClientRect().height);
    const between = (y = window.scrollY) => y > 1 && y < end() - 1;
    const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;
    const jump = (top: number) => window.scrollTo({ top, behavior: 'instant' });

    const snap = (down: boolean) => {
      if (animating) return;
      const from = window.scrollY;
      const to = down ? end() : 0;
      if (reduced.matches) {
        jump(to);
        finishedAt = performance.now();
        return;
      }
      animating = true;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / DURATION));
        jump(from + (to - from) * ease(t));
        if (t < 1) frame = requestAnimationFrame(step);
        else {
          animating = false;
          finishedAt = now;
        }
      };
      frame = requestAnimationFrame(step);
    };

    /** Direction to snap in for a gesture starting here, or null to scroll natively. */
    const intent = (down: boolean) => {
      const y = window.scrollY;
      if (down) return y < end() - 1 ? true : null;
      return y > 1 && y <= end() + 1 ? false : null;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || zoomed() || !e.deltaY) return;
      const now = performance.now();
      // Swallow trackpad momentum left over from the gesture that triggered the snap.
      const momentum = now - lastWheelAt < 100 && now - finishedAt < 600;
      lastWheelAt = now;
      if (animating || momentum) {
        e.preventDefault();
        return;
      }
      const direction = intent(e.deltaY > 0);
      if (direction === null) return;
      e.preventDefault();
      snap(direction);
    };

    const onTouchStart = (e: TouchEvent) => {
      touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!touch || e.touches.length !== 1 || zoomed() || !e.cancelable) return;
      if (animating) {
        e.preventDefault();
        return;
      }
      const dy = touch.y - e.touches[0].clientY;
      if (!dy || Math.abs(dy) < Math.abs(touch.x - e.touches[0].clientX)) return;
      const direction = intent(dy > 0);
      if (direction === null) return;
      e.preventDefault();
      if (Math.abs(dy) >= TOUCH_THRESHOLD) {
        snap(direction);
      }
    };

    // Keyboard, scrollbar and leftover momentum scroll natively, then settle.
    const settle = () => {
      if (!animating && !touch && !zoomed() && between()) snap(goingDown);
    };
    const settleSoon = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, 140);
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length) return;
      touch = null;
      settleSoon();
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) goingDown = y > lastY;
      lastY = y;
      if (!animating) settleSoon();
    };

    const active = { passive: false } as const;
    window.addEventListener('wheel', onWheel, active);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, active);
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', settleSoon);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', settleSoon);
    };
  }, [coverRef]);
}
