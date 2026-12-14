'use client';

import React, { useEffect, useRef, useState } from 'react';

type SceneId = 'merge' | 'images' | 'word';

function drawScene(ctx: CanvasRenderingContext2D, scene: SceneId, t: number, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#1e1b4b');
  g.addColorStop(1, '#312e81');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.arc(w * 0.8, h * 0.2, 80, 0, Math.PI * 2);
  ctx.fill();

  const paper = (x: number, y: number, pw: number, ph: number, tilt: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.fillStyle = 'rgba(15,23,42,0.25)';
    ctx.fillRect(8, 10, pw, ph);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, pw, ph);
    ctx.fillStyle = '#c7d2fe';
    for (let i = 0; i < 5; i++) ctx.fillRect(12, 16 + i * 14, pw - 36, 4);
    ctx.restore();
  };

  if (scene === 'merge') {
    const slide = Math.sin(t) * 28;
    paper(w * 0.22 + slide, h * 0.28, 90, 120, -0.12);
    paper(w * 0.42, h * 0.24, 96, 128, 0.02);
    paper(w * 0.6 - slide, h * 0.3, 90, 120, 0.14);
  } else if (scene === 'images') {
    paper(w * 0.18, h * 0.26, 100, 130, -0.04);
    const tiles = 4;
    for (let i = 0; i < tiles; i++) {
      const x = w * 0.48 + (i % 2) * 70;
      const y = h * 0.22 + Math.floor(i / 2) * 78 + Math.sin(t + i) * 4;
      ctx.fillStyle = i % 2 ? '#fde68a' : '#bfdbfe';
      ctx.fillRect(x, y, 62, 70);
      ctx.strokeStyle = '#fff';
      ctx.strokeRect(x, y, 62, 70);
    }
  } else {
    paper(w * 0.28, h * 0.22, 110, 150, -0.05);
    ctx.fillStyle = '#eef2ff';
    ctx.fillRect(w * 0.52, h * 0.24, 150, 150);
    ctx.fillStyle = '#312e81';
    const lines = 6;
    for (let i = 0; i < lines; i++) {
      const width = 40 + ((Math.sin(t + i) + 1) / 2) * 80;
      ctx.fillRect(w * 0.56, h * 0.32 + i * 16, width, 5);
    }
  }
}

export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || window.matchMedia('(max-width: 767px)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let frame = 0;
    let raf = 0;
    const start = () => {
      const tick = (time: number) => {
        drawScene(ctx, 'merge', time / 900, canvas.width, canvas.height);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const idle = window.requestIdleCallback?.(() => start()) ?? window.setTimeout(start, 400);
    return () => {
      cancelAnimationFrame(raf);
      if (typeof idle === 'number') {
        window.cancelIdleCallback?.(idle);
        window.clearTimeout(idle);
      }
      frame += 0;
    };
  }, []);
  return <canvas ref={ref} width={640} height={360} className="hidden h-full w-full rounded-2xl md:block" aria-hidden />;
}

const SCENES: { id: SceneId; webm: string; mp4: string; poster: string }[] = [
  { id: 'merge', webm: '/media/merge.webm', mp4: '/media/merge.mp4', poster: '/media/merge.webp' },
  { id: 'images', webm: '/media/images.webm', mp4: '/media/images.mp4', poster: '/media/images.webp' },
  { id: 'word', webm: '/media/word.webm', mp4: '/media/word.mp4', poster: '/media/word.webp' },
];

export function ShowcaseBands({ labels }: { labels: Record<SceneId, string> }) {
  const [active, setActive] = useState<Record<string, boolean>>({});
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {SCENES.map((scene) => (
        <SceneCard key={scene.id} scene={scene} label={labels[scene.id]} play={Boolean(active[scene.id]) && !reduce} onVisible={() => setActive((prev) => ({ ...prev, [scene.id]: true }))} />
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
  const [shift, setShift] = useState(0);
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
    <figure ref={ref} className="overflow-hidden rounded-2xl border border-slate-200 bg-[#1e1b4b] shadow-sm" style={{ transform: `translateY(${shift}px)` }}>
      <video
        className="aspect-video w-full object-cover"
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
      <figcaption className="px-3 py-2 text-xs font-semibold text-slate-100">{label}</figcaption>
    </figure>
  );
}
