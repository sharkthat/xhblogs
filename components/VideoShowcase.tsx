// components/VideoShowcase.tsx
// 首页视频区：用 B 站投稿（快照数据）替代原来的文章/相册/杂谈占位卡片
"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface VideoItem {
  bvid: string;
  title: string;
  cover: string;
  url: string;
  duration?: string;
  play?: number;
  date?: string;
  publishedAt?: number;
}

/** 640 -> 1280 封面，用于大图位置 */
function hdCover(cover: string) {
  return cover.replace(/@\d+w_\d+h/, '@1280w_720h');
}

function formatPlay(play?: number) {
  const n = Number(play) || 0;
  if (n >= 100000000) return `${(n / 100000000).toFixed(1).replace(/\.0$/, '')}亿`;
  if (n >= 10000) return `${(n / 10000).toFixed(1).replace(/\.0$/, '')}万`;
  return String(n);
}

function PlayIcon({ className = 'w-3 h-3' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

/* ---------- 1. 顶部大海报：播放量最高的一期 ---------- */
export function FeaturedVideoBanner({ video }: { video: VideoItem }) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full rounded-3xl bg-white/40 dark:bg-slate-800/50 backdrop-blur-md border border-white/40 dark:border-white/10 shadow-xl overflow-hidden transition-all duration-700 hover:scale-[1.02] relative group min-h-[200px] sm:min-h-[220px] flex-shrink-0 block"
      aria-label={`去 B 站看 ${video.title}`}
    >
      <img
        src={hdCover(video.cover)}
        alt={video.title}
        referrerPolicy="no-referrer"
        className="w-full h-full absolute inset-0 object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10 group-hover:from-black/70 transition-colors duration-500" />

      <div className="absolute top-4 left-4 sm:top-5 sm:left-6 flex items-center gap-2">
        <span className="px-2.5 py-1 bg-rose-500/90 backdrop-blur-lg rounded-full text-[10px] text-white font-black uppercase tracking-widest shadow-lg flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          最高播放
        </span>
        <span className="px-2.5 py-1 bg-black/45 backdrop-blur-md border border-white/15 rounded-full text-[10px] text-white/90 font-mono tracking-wider flex items-center gap-1">
          <PlayIcon /> {formatPlay(video.play)} 播放
        </span>
      </div>

      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 right-6">
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1.5 line-clamp-1 drop-shadow-md group-hover:text-rose-200 transition-colors">
          {video.title}
        </h3>
        <p className="text-white/85 text-xs sm:text-sm flex items-center gap-3 drop-shadow">
          {video.duration && <span>时长 {video.duration}</span>}
          {video.date && <span>{video.date}</span>}
          <span className="inline-flex items-center gap-1 text-rose-200 font-semibold">
            去 B 站观看
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </p>
      </div>
    </a>
  );
}

/* ---------- 2. 左侧竖卡：最新投稿轮播 ---------- */
export function LatestVideosCarousel({ videos }: { videos: VideoItem[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (videos.length <= 1) return;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % videos.length), 5000);
    return () => clearInterval(timer);
  }, [videos.length]);

  if (!videos || videos.length === 0) return null;
  const video = videos[index % videos.length];

  return (
    <div className="md:col-span-4 rounded-3xl bg-white/40 dark:bg-slate-800/50 backdrop-blur-md border border-white/40 dark:border-white/10 shadow-xl overflow-hidden relative group min-h-[420px] h-full flex flex-col">
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-20"
        aria-label={`去 B 站看 ${video.title}`}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={video.bvid + index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={hdCover(video.cover)}
            alt={video.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex flex-col justify-end p-6 w-full mt-auto h-full pointer-events-none">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="px-3 py-1 bg-indigo-500/80 backdrop-blur-lg rounded-full text-[10px] text-white font-black uppercase tracking-widest shadow-lg flex items-center gap-1.5">
            <PlayIcon className="w-2.5 h-2.5" /> Latest Video
          </span>
          {video.date && (
            <span className="px-2 py-1 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-[10px] text-white/90 font-mono tracking-wider">
              {video.date}
            </span>
          )}
          {video.duration && (
            <span className="px-2 py-1 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-[10px] text-white/90 font-mono tracking-wider">
              {video.duration}
            </span>
          )}
        </div>
        <h2 className="text-2xl font-bold text-white mb-2 group-hover:-translate-y-1 transition-transform drop-shadow-md line-clamp-2">
          {video.title}
        </h2>
        <p className="text-sm text-gray-200 line-clamp-1 drop-shadow-sm mb-6 flex items-center gap-1.5">
          <PlayIcon className="w-3.5 h-3.5 text-rose-300" />
          {formatPlay(video.play)} 播放
        </p>
      </div>

      {videos.length > 1 && (
        <div className="absolute bottom-4 right-6 z-30 flex gap-2">
          {videos.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === index % videos.length ? 'w-6 bg-indigo-400' : 'w-2 bg-white/40 hover:bg-white/80'}`}
              aria-label={`切换到第 ${i + 1} 个视频`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- 3. 底部：高播放视频封面三连 ---------- */
export function HotVideosGrid({ videos }: { videos: VideoItem[] }) {
  if (!videos || videos.length === 0) return null;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full h-full min-h-[200px]">
      {videos.slice(0, 3).map((video, i) => (
        <a
          key={video.bvid}
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`relative rounded-2xl overflow-hidden group border border-white/30 dark:border-white/10 shadow-lg bg-slate-900 min-h-[140px] ${
            i === 2 ? 'col-span-2 sm:col-span-1' : ''
          }`}
          aria-label={`去 B 站看 ${video.title}`}
        >
          <img
            src={video.cover}
            alt={video.title}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5" />

          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-bold text-white/95 flex items-center gap-1">
            <PlayIcon className="w-2.5 h-2.5 text-rose-300" />
            {formatPlay(video.play)}
          </span>

          {video.duration && (
            <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded bg-black/60 text-[10px] font-mono text-white/90">
              {video.duration}
            </span>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-3">
            <h4 className="text-xs sm:text-[13px] font-bold text-white leading-snug line-clamp-2 drop-shadow group-hover:text-rose-200 transition-colors">
              {video.title}
            </h4>
          </div>

          <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <span className="w-10 h-10 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center text-white">
              <PlayIcon className="w-4 h-4 translate-x-[1px]" />
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
