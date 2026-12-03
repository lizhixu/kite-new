import { type RefObject, useEffect } from 'react';

interface StickySidebarOptions {
  ref: RefObject<HTMLElement | null>;
  innerSelector: string;
}

const TOP_SPACING = 80;
const BOTTOM_SPACING = 20;

/**
 * 侧栏使用 CSS sticky 跟随页面滚动。
 *
 * 普通高度的侧栏吸在视口顶部下方 80px；比视口高的侧栏则把 top 设为负值，
 * 让它先自然跟随内容，等底部到达视口下沿后再固定。计算只负责写入 sticky
 * 的 top，滚动过程完全交给浏览器合成线程，避免逐帧改 transform 造成跳动。
 */
export function useStickySidebar({ ref, innerSelector }: StickySidebarOptions) {
  useEffect(() => {
    const sidebar = ref.current;
    const inner = sidebar?.querySelector<HTMLElement>(innerSelector);
    if (!sidebar || !inner) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const height = inner.offsetHeight;
      const viewportHeight = window.innerHeight;
      const top = Math.min(TOP_SPACING, viewportHeight - height - BOTTOM_SPACING);
      inner.style.top = `${Math.round(top)}px`;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(inner);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      inner.style.top = '';
    };
  }, [ref, innerSelector]);
}
