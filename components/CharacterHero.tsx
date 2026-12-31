'use client';

import { useEffect, useRef } from 'react';
import { heroProfile } from '../data/characters';

function PlayHintIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M12 5v14m0 0l-5-5m5 5l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CharacterHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // 首屏内容渲染完成后再加载并播放循环视频，避免与首屏关键资源抢带宽
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const timer = window.setTimeout(() => {
      video.play().catch(() => {});
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      aria-label="人物档案"
      className="relative w-full overflow-hidden rounded-[28px] sm:rounded-[36px] border border-white/70 dark:border-white/10 bg-[#fff1f7] dark:bg-slate-900/70 shadow-[0_30px_90px_-36px_rgba(244,114,182,0.6)] dark:shadow-[0_30px_90px_-40px_rgba(129,140,248,0.45)]"
    >
      {/* 左侧柔和底色 */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#ffe3ef] via-[#fff7fb] to-[#eae6ff] dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/80" />

      {/* 右侧循环视频（手机端全宽覆盖） */}
      <div className="absolute inset-0 md:left-[31%] lg:left-[33%] overflow-hidden">
        <video
          ref={videoRef}
          className="h-full w-full object-cover object-center"
          muted
          loop
          playsInline
          preload="none"
          poster={heroProfile.poster}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={heroProfile.video} type="video/mp4" />
        </video>
        {/* 让视频左侧 / 底部自然融进底板 */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#fff4fa] via-[#fff4fa]/70 to-[#fff4fa]/10 md:bg-gradient-to-r md:from-[#fff4fa] md:via-[#fff4fa]/25 md:to-transparent dark:from-slate-950 dark:via-slate-950/75 dark:to-transparent" />
      </div>

      {/* 内容 */}
      <div className="relative z-10 flex min-h-[460px] flex-col justify-end px-6 pb-9 pt-10 sm:min-h-[500px] sm:px-10 sm:pb-11 md:min-h-[500px] md:justify-center md:px-12 lg:min-h-[530px] lg:px-14">
        <div className="max-w-xl md:max-w-[44%]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/70 dark:border-white/15 bg-white/70 dark:bg-white/10 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.22em] text-pink-500 dark:text-pink-300 backdrop-blur-md shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-400 animate-pulse" />
            {heroProfile.badge}
          </span>

          <h1 className="mt-4 text-[30px] font-black leading-[1.18] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[42px]">
            {heroProfile.titleLead}
            <br />
            <span className="inline-block whitespace-nowrap bg-gradient-to-r from-pink-500 via-rose-400 to-violet-500 bg-clip-text text-transparent">
              {heroProfile.titleAccent}
            </span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
            {heroProfile.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {heroProfile.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/70 dark:border-white/10 bg-white/60 dark:bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-200 backdrop-blur-md"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/70 dark:bg-white/10 border border-white/70 dark:border-white/10 text-pink-500 dark:text-pink-300 animate-bounce">
              <PlayHintIcon />
            </span>
            {heroProfile.hint}
          </div>
        </div>
      </div>

      {/* 角落光晕点缀 */}
      <div className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-full bg-pink-300/40 blur-3xl dark:bg-pink-500/10" />
      <div className="pointer-events-none absolute bottom-0 right-6 hidden h-40 w-40 rounded-full bg-violet-300/30 blur-3xl md:block dark:bg-violet-500/10" />
    </section>
  );
}
