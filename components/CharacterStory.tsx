import { backstory } from '../data/characters';

export default function CharacterStory() {
  return (
    <section aria-label="背景故事" className="w-full">
      <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
        <div>
          <span className="text-[11px] font-bold tracking-[0.3em] text-indigo-500/80 dark:text-indigo-300/80">
            {backstory.badge}
          </span>
          <h2 className="mt-1 text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">
            {backstory.title}
          </h2>
        </div>
        <p className="hidden text-sm text-slate-600 dark:text-slate-300 sm:block">
          一个来自天堂与地狱之间的故事
        </p>
      </div>

      <div className="relative overflow-hidden rounded-[28px] border border-white/60 dark:border-white/10 bg-white/45 dark:bg-slate-900/50 p-5 sm:p-8 backdrop-blur-xl shadow-[0_24px_70px_-38px_rgba(15,23,42,0.4)]">
        {/* 背景光晕 */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-pink-300/30 blur-3xl dark:bg-pink-500/10" />
        <div className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl dark:bg-indigo-500/10" />

        <p className="relative max-w-3xl text-[15px] font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
          {backstory.lead}
        </p>

        <ol className="relative mt-6 space-y-4 sm:mt-7 sm:space-y-5">
          {backstory.chapters.map((chapter) => (
            <li
              key={chapter.id}
              className="relative rounded-2xl border border-white/60 dark:border-white/10 bg-white/55 dark:bg-white/[0.04] p-4 sm:p-5 backdrop-blur-md transition-colors duration-300 hover:bg-white/75 dark:hover:bg-white/[0.07]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-indigo-400 text-xs font-black tabular-nums text-white shadow-md shadow-pink-500/20">
                  {chapter.no}
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white sm:text-lg">
                  {chapter.title}
                </h3>
              </div>
              <p className="mt-3 pl-0 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:pl-11">
                {chapter.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="relative mt-6 flex items-start gap-3 rounded-2xl border border-pink-200/60 dark:border-pink-400/20 bg-gradient-to-r from-pink-100/70 via-rose-50/60 to-indigo-100/60 dark:from-pink-500/10 dark:via-rose-500/5 dark:to-indigo-500/10 px-4 py-4 sm:mt-7 sm:px-5">
          <span className="mt-0.5 text-lg text-pink-400" aria-hidden="true">
            ♥
          </span>
          <p className="text-sm font-bold leading-relaxed text-slate-700 dark:text-slate-200 sm:text-[15px]">
            {backstory.outro}
          </p>
        </div>
      </div>
    </section>
  );
}
