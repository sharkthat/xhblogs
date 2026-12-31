'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { characters, type CharacterProfile } from '../data/characters';

const accents = {
  pink: {
    hex: '#f472b6',
    text: 'text-pink-500 dark:text-pink-300',
    ring: 'border-pink-200/70 dark:border-pink-400/20',
    stage:
      'from-pink-100/85 via-rose-50/70 to-purple-100/75 dark:from-pink-500/15 dark:via-rose-500/5 dark:to-purple-500/15',
    soft: 'rgba(244,114,182,0.34)',
    glow: 'rgba(244,114,182,0.5)',
    chip: 'linear-gradient(135deg,#f472b6,#fb7185)',
  },
  blue: {
    hex: '#60a5fa',
    text: 'text-sky-500 dark:text-sky-300',
    ring: 'border-sky-200/70 dark:border-sky-400/20',
    stage:
      'from-sky-100/85 via-indigo-50/70 to-violet-100/75 dark:from-sky-500/15 dark:via-indigo-500/5 dark:to-violet-500/15',
    soft: 'rgba(96,165,250,0.32)',
    glow: 'rgba(129,140,248,0.48)',
    chip: 'linear-gradient(135deg,#60a5fa,#818cf8)',
  },
} as const;

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.2l1.9 6.4 6.4 1.9-6.4 1.9L12 18.8l-1.9-6.4-6.4-1.9 6.4-1.9L12 2.2z" />
      <path d="M19 15.5l.8 2.7 2.7.8-2.7.8-.8 2.7-.8-2.7-2.7-.8 2.7-.8.8-2.7z" opacity="0.55" />
    </svg>
  );
}

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M9.6 5.4C6.1 6.6 3.6 9.6 3.6 13.4c0 2.9 1.8 4.9 4.1 4.9 2 0 3.5-1.4 3.5-3.4 0-1.9-1.3-3.2-3.1-3.2-.3 0-.6 0-.8.1.4-1.6 1.7-2.9 3.4-3.6l-1.1-2.8zm9 0c-3.5 1.2-6 4.2-6 8 0 2.9 1.8 4.9 4.1 4.9 2 0 3.5-1.4 3.5-3.4 0-1.9-1.3-3.2-3.1-3.2-.3 0-.6 0-.8.1.4-1.6 1.7-2.9 3.4-3.6l-1.1-2.8z" />
    </svg>
  );
}

function CharacterCard({ character, index }: { character: CharacterProfile; index: number }) {
  const accent = accents[character.accent];
  const total = character.expressions.length;
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const expr = character.expressions[current] ?? character.expressions[0];

  const select = useCallback(
    (i: number) => {
      setAutoPlay(false);
      setCurrent(((i % total) + total) % total);
    },
    [total]
  );

  const next = useCallback(() => {
    setAutoPlay(false);
    setCurrent((p) => (p + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!autoPlay || hovered || total <= 1) return;
    const timer = window.setInterval(() => {
      setCurrent((p) => (p + 1) % total);
    }, 4200 + index * 900);
    return () => window.clearInterval(timer);
  }, [autoPlay, hovered, total, index]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col overflow-hidden rounded-[28px] border border-white/60 dark:border-white/10 bg-white/45 dark:bg-slate-900/50 p-5 sm:p-7 backdrop-blur-xl shadow-[0_24px_70px_-38px_rgba(15,23,42,0.4)]"
    >
      {/* 顶部信息 */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="text-[10px] font-bold tracking-[0.28em] text-slate-500 dark:text-slate-400">
            {character.enName}
          </span>
          <h3 className="mt-1 flex items-center gap-2 text-2xl font-black text-slate-900 dark:text-white sm:text-[28px]">
            {character.name}
            <span className="inline-block h-2 w-2 rounded-full animate-pulse" style={{ background: accent.hex }} />
          </h3>
          <p className={`mt-1 text-sm font-bold ${accent.text}`}>{character.tagline}</p>
        </div>
        <span
          className="shrink-0 rounded-full border border-white/70 dark:border-white/10 bg-white/60 dark:bg-white/[0.06] px-3 py-1 text-[11px] font-bold tabular-nums text-slate-500 dark:text-slate-300"
        >
          {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {character.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {character.traits.map((trait) => (
          <span
            key={trait}
            className="rounded-full border border-white/60 dark:border-white/10 bg-white/55 dark:bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300"
          >
            #{trait}
          </span>
        ))}
      </div>

      {/* 角色舞台 */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`切换${character.name}的表情`}
        onClick={next}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            next();
          }
        }}
        className={`group relative mt-5 h-[330px] sm:h-[390px] cursor-pointer select-none overflow-hidden rounded-[24px] border ${accent.ring} bg-gradient-to-br ${accent.stage} outline-none focus-visible:ring-2 focus-visible:ring-pink-400/70`}
      >
        {/* 聚光与地面光晕 */}
        <div
          className="pointer-events-none absolute left-1/2 top-[40%] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px] opacity-70"
          style={{ background: accent.soft }}
        />
        <div
          className="pointer-events-none absolute bottom-1 left-1/2 h-14 w-[64%] -translate-x-1/2 rounded-[50%] blur-2xl opacity-60"
          style={{ background: accent.glow }}
        />
        {/* 装饰小星点 */}
        <SparkleIcon className="pointer-events-none absolute left-[12%] top-[26%] h-4 w-4 opacity-50 animate-pulse" />
        <SparkleIcon className="pointer-events-none absolute right-[14%] top-[46%] h-3 w-3 opacity-40 animate-pulse [animation-delay:1.2s]" />
        <SparkleIcon className="pointer-events-none absolute left-[18%] top-[62%] h-2.5 w-2.5 opacity-40 animate-pulse [animation-delay:2s]" />

        {/* 当前表情标签 */}
        <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5 rounded-full border border-white/70 dark:border-white/10 bg-white/75 dark:bg-slate-900/70 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-100 shadow-sm backdrop-blur-md">
          <SparkleIcon className="h-3.5 w-3.5" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={expr.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.16 }}
            >
              {expr.label}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="absolute right-3 top-3 z-20 hidden rounded-full border border-white/70 dark:border-white/10 bg-white/60 dark:bg-slate-900/55 px-3 py-1.5 text-[10px] font-medium text-slate-600 dark:text-slate-300 backdrop-blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
          点击角色换表情
        </div>

        {/* 角色本体（所有表情叠放，切换时柔和过渡） */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-2 flex items-end justify-center"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.6 + index * 0.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {character.expressions.map((item, i) => {
            const active = i === current;
            // 首屏只加载当前表情与下一张（用于平滑过渡），其余表情切换时再按需加载
            const isNext = i === (current + 1) % total;
            if (!active && !isNext) return null;
            return (
              <img
                key={item.id}
                src={item.image}
                alt={`${character.name} · ${item.label}`}
                draggable={false}
                loading="eager"
                decoding="async"
                className="absolute bottom-0 left-1/2 h-[98%] w-auto max-w-none object-contain transition-all duration-500 ease-out will-change-transform"
                style={{
                  opacity: active ? 1 : 0,
                  transform: `translateX(-50%) translateY(${active ? 0 : 12}px) scale(${active ? 1 : 0.95})`,
                  filter: 'drop-shadow(0 18px 26px rgba(15,23,42,0.20))',
                }}
              />
            );
          })}
        </motion.div>
      </div>

      {/* 台词气泡 */}
      <div className="mt-4 flex min-h-[54px] items-center gap-3 rounded-2xl border border-white/60 dark:border-white/10 bg-white/55 dark:bg-white/[0.04] px-4 py-3 backdrop-blur-md">
        <QuoteIcon className={`h-4 w-4 shrink-0 ${accent.text}`} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={expr.id}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18 }}
            className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200"
          >
            “{expr.quote}”
          </motion.p>
        </AnimatePresence>
      </div>

      {/* 表情选择 */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span>表情图鉴 · 共 {total} 种</span>
          <span>{autoPlay && !hovered ? '自动轮播中' : '点击切换'}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2 pb-1">
          {character.expressions.map((item, i) => {
            const active = i === current;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => select(i)}
                aria-pressed={active}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-300 ${
                  active
                    ? 'border-transparent text-white shadow-md shadow-pink-500/20 scale-[1.03]'
                    : 'border-white/60 dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 hover:bg-white/85 dark:hover:bg-white/10'
                }`}
                style={active ? { background: accent.chip } : undefined}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}

export default function CharacterShowcase() {
  return (
    <section aria-label="人物介绍" className="w-full">
      <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
        <div>
          <span className="text-[11px] font-bold tracking-[0.3em] text-pink-500/80 dark:text-pink-300/80">
            MEET THE CHARACTERS
          </span>
          <h2 className="mt-1 text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">
            人物介绍
          </h2>
        </div>
        <p className="hidden text-sm text-slate-600 dark:text-slate-300 sm:block">
          点击角色或表情名字，看看她们不一样的样子
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {characters.map((character, i) => (
          <CharacterCard key={character.id} character={character} index={i} />
        ))}
      </div>
    </section>
  );
}
