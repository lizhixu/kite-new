import { useEffect, useRef, useState } from 'react';

const PLACEHOLDER =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

type LazyImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export function LazyImage({ src, alt, className }: LazyImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const image = ref.current;
    if (!image) return;

    let cancelled = false;
    const load = () => {
      if (cancelled) return;
      const realSrc = image.dataset.src;
      if (!realSrc) return;
      image.removeAttribute('data-src');
      image.src = realSrc;
    };

    if (typeof IntersectionObserver === 'undefined') {
      load();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        load();
      },
      { rootMargin: '0px 0px 120px 0px' },
    );
    observer.observe(image);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <img
        ref={ref}
        src={PLACEHOLDER}
        data-src={src}
        alt={alt}
        className={`lazy-image${loaded ? ' is-loaded' : ''}${className ? ` ${className}` : ''}`}
        loading="lazy"
        decoding="async"
        onLoad={() => {
          if (ref.current?.dataset.src) return;
          setLoaded(true);
        }}
      />
      <noscript>
        <img src={src} alt={alt} className={className} loading="lazy" decoding="async" />
      </noscript>
    </>
  );
}
