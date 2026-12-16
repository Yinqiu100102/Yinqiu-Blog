import { useCallback, useEffect, useRef, useState } from 'react';
import { useT } from '../context/Prefs';

interface Shot {
  src: string;
  alt: string;
  name: string;
  /** 视频附件：浮窗里用 <video> 播放，而不是 <img> */
  video?: boolean;
  /** 视频封面（可选） */
  poster?: string;
}

/* 文章内图片 / 视频附件浮窗预览 + 下载：
   - 点击 .article-body 里的图片打开图片浮窗；
   - 点击带 data-lb-video 的附件（href 指向视频文件）打开视频浮窗；
   - 正文里的视频本身以附件卡片呈现，不再内联放大显示。 */
export function Lightbox() {
  const [shot, setShot] = useState<Shot | null>(null);
  const closeTimer = useRef<number | null>(null);
  const scrollLocked = useRef(false);
  const t = useT();

  const lockScroll = useCallback(() => {
    if (scrollLocked.current) {
      return;
    }
    scrollLocked.current = true;
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    if (sbw > 0) {
      document.body.style.paddingRight = sbw + 'px';
    }
    document.body.classList.add('lb-lock');
  }, []);

  const unlockScroll = useCallback(() => {
    if (!scrollLocked.current) {
      return;
    }
    scrollLocked.current = false;
    document.body.style.paddingRight = '';
    document.body.classList.remove('lb-lock');
  }, []);

  const close = useCallback(() => {
    setShot(null);
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
    }
    closeTimer.current = window.setTimeout(unlockScroll, 300);
  }, [unlockScroll]);

  /* 事件委托：点击正文图片 / 视频附件即打开浮窗 */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!(target instanceof Element)) {
        return;
      }

      /* 视频附件：href 指向视频文件、带 data-lb-video 标记 */
      const videoLink = target.closest('.article-body a[data-lb-video]');
      if (videoLink instanceof HTMLAnchorElement) {
        e.preventDefault();
        e.stopPropagation();
        const src = videoLink.href;
        const name = src.split('/').pop()?.split('?')[0] || 'video';
        if (closeTimer.current !== null) {
          window.clearTimeout(closeTimer.current);
        }
        setShot({
          src,
          alt: videoLink.getAttribute('aria-label') || name,
          name,
          video: true,
          poster: videoLink.getAttribute('data-lb-poster') || undefined
        });
        lockScroll();
        return;
      }

      const img = target.closest('.article-body img');
      if (!(img instanceof HTMLImageElement)) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const src = img.currentSrc || img.src;
      const name = src.split('/').pop()?.split('?')[0] || 'image';
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
      }
      setShot({ src, alt: img.alt || '', name });
      lockScroll();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [lockScroll]);

  /* Esc 关闭 */
  useEffect(() => {
    if (!shot) {
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Esc') {
        close();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shot, close]);

  return (
    <div
      className={`lb${shot ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={t('图片预览')}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          close();
        }
      }}
    >
      <button type="button" className="lb-close" aria-label={t('关闭预览')} onClick={close}>
        ×
      </button>
      <figure className="lb-figure">
        {shot?.video ? (
          <video
            className="lb-video"
            src={shot.src}
            poster={shot.poster}
            controls
            autoPlay
            playsInline
            aria-label={shot.alt}
          />
        ) : (
          <img className="lb-img" alt={shot?.alt ?? ''} src={shot?.src ?? ''} />
        )}
        <figcaption className="lb-bar">
          <a className="lb-download" href={shot?.src ?? '#'} download={shot?.name}>
            {shot?.video ? t('下载视频') : t('下载图片')}
          </a>
        </figcaption>
      </figure>
    </div>
  );
}
