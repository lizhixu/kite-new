import { useEffect, useRef, useState } from 'react';
import type { SiteConfig } from './types';
import { ChevronIcon } from './icons';
import { SearchBox } from './SearchBox';

interface HeaderProps {
  site: SiteConfig;
  active?: 'home' | 'special' | 'tags';
}

export function BlogHeader({ site, active }: HeaderProps) {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const hoveredNavRef = useRef<HTMLElement | null>(null);

  const moveIndicatorTo = (target: HTMLElement | null) => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;
    if (!target) {
      indicator.classList.remove('is-visible');
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    indicator.style.width = `${targetRect.width}px`;
    indicator.style.transform = `translate3d(${targetRect.left - navRect.left}px, 0, 0)`;
    indicator.classList.add('is-visible');
  };

  const syncIndicator = () => {
    const activeItem = navRef.current?.querySelector<HTMLElement>('.is-active') || null;
    moveIndicatorTo(hoveredNavRef.current || activeItem);
  };

  useEffect(() => {
    syncIndicator();
    window.addEventListener('resize', syncIndicator);
    const observer = new ResizeObserver(syncIndicator);
    if (navRef.current) observer.observe(navRef.current);
    return () => {
      window.removeEventListener('resize', syncIndicator);
      observer.disconnect();
    };
  }, [active]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      if (current < window.innerHeight) {
        setHidden(false);
      } else {
        setHidden(current > last);
      }
      last = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`kite-header-wrap${hidden ? ' is-hidden' : ''}`}>
        <div className="kite-header">
          <a className="kite-brand" href="/" aria-label="爱的飞行日记">
            <img src="/logo.png" alt="爱的飞行日记" />
          </a>
          <span className="kite-header-divider" />
          <nav
            className="kite-nav"
            ref={navRef}
            onPointerLeave={() => {
              hoveredNavRef.current = null;
              syncIndicator();
            }}
          >
            <a
              className={active === 'home' ? 'is-active' : ''}
              href="/"
              onPointerEnter={(event) => {
                hoveredNavRef.current = event.currentTarget;
                moveIndicatorTo(event.currentTarget);
              }}
            >
              首页
            </a>
            <div
              className={`kite-nav-dropdown${menuOpen ? ' is-open' : ''}`}
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                className={active === 'special' ? 'is-active' : ''}
                onPointerEnter={(event) => {
                  hoveredNavRef.current = event.currentTarget;
                  moveIndicatorTo(event.currentTarget);
                }}
              >
                专栏
                <ChevronIcon />
              </button>
              <ul>
                {site.categories
                  .filter((category) => category.status)
                  .map((category) => (
                    <li key={category.id}>
                      <a href={`/special/${category.slug || category.id}`}>{category.name}</a>
                    </li>
                  ))}
              </ul>
            </div>
            <span className="kite-nav-indicator" ref={indicatorRef} aria-hidden="true" />
          </nav>
          <div className="kite-header-spacer" />
          <SearchBox />
        </div>
      </div>
  );
}
