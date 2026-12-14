'use client';

import React, { useEffect, useRef, useState } from 'react';
import { withBase } from '@/lib/basePath';

type SceneId = 'merge' | 'images' | 'word';

export function HeroCanvas() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [mode, setMode] = useState<'off' | 'still' | 'play'>('off');
  useEffect(() => {
    if (window.matchMedia('(max-width: 767px)').matches) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = () => setMode(reduce ? 'still' : 'play');
    const idle = window.requestIdleCallback?.(() => start()) ?? window.setTimeout(start, 700);
    return () => {
      if (typeof idle === 'number') {
        window.cancelIdleCallback?.(idle);
        window.clearTimeout(idle);
      }
    };
  }, []);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || mode !== 'play') return;
    video.load();
    video.play().catch(() => undefined);
  }, [mode]);
  return (
    <div className="relative hidden h-full min-h-[200px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#1e1b4b] via-indigo-800 to-indigo-400 shadow-[0_28px_50px_-24px_rgba(30,27,75,0.85)] ring-1 ring-indigo-950/15 md:block" aria-hidden>
      {mode === 'still' && <img src={withBase('/media/merge.webp')} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      {mode === 'play' && (
        <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover" muted playsInline loop autoPlay poster={withBase('/media/merge.webp')}>
          <source src={withBase('/media/merge.webm')} type="video/webm" />
          <source src={withBase('/media/merge.mp4')} type="video/mp4" />
        </video>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0f172a]/45 via-transparent to-white/20" />
      {mode === 'play' && <div className="cinematic-sheen pointer-events-none absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/35 to-transparent" />}
    </div>
  );
}

const SCENES: { id: SceneId; webm: string; mp4: string; poster: string }[] = [
  { id: 'merge', webm: withBase('/media/merge.webm'), mp4: withBase('/media/merge.mp4'), poster: withBase('/media/merge.webp') },
  { id: 'images', webm: withBase('/media/images.webm'), mp4: withBase('/media/images.mp4'), poster: withBase('/media/images.webp') },
  { id: 'word', webm: withBase('/media/word.webm'), mp4: withBase('/media/word.mp4'), poster: withBase('/media/word.webp') },
];

export function ShowcaseBands({ labels }: { labels: Record<SceneId, string> }) {
  const [active, setActive] = useState<Record<string, boolean>>({});
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {SCENES.map((scene) => (
        <SceneCard
          key={scene.id}
          scene={scene}
          label={labels[scene.id]}
          play={Boolean(active[scene.id]) && !reduce}
          onVisible={() => setActive((prev) => (prev[scene.id] ? prev : { ...prev, [scene.id]: true }))}
        />
      ))}
    </div>
  );
}

function SceneCard({
  scene,
  label,
  play,
  onVisible,
}: {
  scene: (typeof SCENES)[number];
  label: string;
  play: boolean;
  onVisible: () => void;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shift, setShift] = useState(0);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !play) return;
    video.load();
    video.play().catch(() => undefined);
  }, [play]);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) onVisible();
    }, { rootMargin: '200px' });
    observer.observe(node);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onScroll = () => {
      if (media.matches) return;
      const rect = node.getBoundingClientRect();
      const next = Math.max(-16, Math.min(16, (rect.top - 400) / 40));
      setShift(next);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [onVisible]);

  return (
    <figure
      ref={ref}
      className="scene-card overflow-hidden rounded-2xl border border-indigo-950/40 bg-[#1e1b4b] shadow-[0_18px_40px_-24px_rgba(30,27,75,0.9)]"
      style={{ transform: `translateY(${shift}px)` }}
    >
      <div className="relative aspect-video">
        <img src={scene.poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover ${play ? 'opacity-100' : 'opacity-0'}`}
          muted
          playsInline
          loop
          preload="none"
          poster={scene.poster}
          aria-label={label}
          autoPlay={play}
        >
          {play && (
            <>
              <source src={scene.webm} type="video/webm" />
              <source src={scene.mp4} type="video/mp4" />
            </>
          )}
        </video>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1e1b4b]/55 via-transparent to-white/10" />
        {play && <div className="cinematic-sheen pointer-events-none absolute inset-y-0 w-1/5 bg-gradient-to-r from-transparent via-white/30 to-transparent" />}
      </div>
      <figcaption className="px-3 py-2 text-xs font-semibold text-slate-100">{label}</figcaption>
    </figure>
  );
}
