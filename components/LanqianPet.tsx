'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';

type PetMode = 'idle' | 'walk' | 'sit' | 'sleep' | 'scratch' | 'lift' | 'clock' | 'drink' | 'lucky';

const BASE = '/pets/xiaolanqian';

const PET_IMAGES: Record<PetMode, string> = {
  idle: `${BASE}/idle.gif`,
  walk: `${BASE}/walk.gif`,
  sit: `${BASE}/sit.gif`,
  sleep: `${BASE}/sleep.gif`,
  scratch: `${BASE}/scratch_foot.gif`,
  lift: `${BASE}/lift.gif`,
  clock: `${BASE}/clock.gif`,
  drink: `${BASE}/drink.gif`,
  lucky: `${BASE}/lucky.gif`,
};

const QUOTES = [
  '哼，本蓝前可是半恶魔半天使的游戏高手！',
  '上号！今天也要带飞全场～',
  '直播间怎么没人说话呀，好无聊哦。',
  '别一直盯着我看啦，再看我可要收钱了！',
  '偷偷告诉你：我其实有 112 岁哦。',
  '今天手感超好，一局都没输捏！',
  '喂，你也是来陪我打游戏的吗？',
  '不许摸头！……好吧，就这一次。',
  '恶魔蓝前在线营业，天使蓝前负责给你加油～',
  '好饿，凡间的钱怎么这么难赚……',
  '女巫说只要真心实意地送我珍视之物就能变强，你懂吧？',
  '嘿嘿，看什么看，没见过魅魔打游戏吗？',
  '再熬夜打游戏，我就把你的网线拔掉！',
  '唔……今天的快乐也要分你一半。',
];

const POSITION_KEY = 'xhblogs:lanqian:position';
const SOUND_KEY = 'xhblogs:lanqian:sound';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

function positionLimits(size: number) {
  const vw = typeof window === 'undefined' ? 1280 : window.innerWidth;
  const vh = typeof window === 'undefined' ? 800 : window.innerHeight;
  return { maxX: Math.max(4, vw - size - 4), maxY: Math.max(4, vh - size - 4) };
}

function defaultPosition(size: number) {
  const vw = typeof window === 'undefined' ? 1280 : window.innerWidth;
  const vh = typeof window === 'undefined' ? 800 : window.innerHeight;
  const marginX = vw < 640 ? 8 : 26;
  const marginY = vw < 640 ? 14 : 26;
  return { x: Math.max(4, vw - size - marginX), y: Math.max(4, vh - size - marginY) };
}

function preferredSize() {
  if (typeof window === 'undefined') return 160;
  return window.innerWidth < 640 ? 112 : 164;
}

export default function LanqianPet() {
  const [size, setSize] = useState(0);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [mode, setMode] = useState<PetMode>('idle');
  const [speech, setSpeech] = useState<{ text: string; key: number } | null>(null);
  const [plus, setPlus] = useState(false);
  const [walking, setWalking] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [flipped, setFlipped] = useState(false);

  const posRef = useRef<{ x: number; y: number } | null>(null);
  const sizeRef = useRef(0);
  const modeRef = useRef<PetMode>('idle');
  const soundRef = useRef(true);
  const dragRef = useRef<{ pointerId: number; startX: number; startY: number; originX: number; originY: number; moved: boolean } | null>(null);
  const actionTimer = useRef<number | null>(null);
  const speechTimer = useRef<number | null>(null);
  const clickTimer = useRef<number | null>(null);
  const lastQuote = useRef(-1);

  const setModeSafe = useCallback((next: PetMode) => {
    modeRef.current = next;
    setMode(next);
  }, []);

  const clearActionTimer = useCallback(() => {
    if (actionTimer.current !== null) {
      window.clearTimeout(actionTimer.current);
      actionTimer.current = null;
    }
  }, []);

  const updatePos = useCallback((next: { x: number; y: number }, save = false) => {
    const { maxX, maxY } = positionLimits(sizeRef.current || 116);
    const clamped = { x: clamp(next.x, 4, maxX), y: clamp(next.y, 4, maxY) };
    posRef.current = clamped;
    setPos(clamped);
    if (save) {
      try {
        localStorage.setItem(POSITION_KEY, JSON.stringify(clamped));
      } catch {
        /* ignore private mode */
      }
    }
    return clamped;
  }, []);

  const showSpeech = useCallback((text: string, duration = 4200) => {
    setSpeech({ text, key: Date.now() });
    if (speechTimer.current !== null) window.clearTimeout(speechTimer.current);
    speechTimer.current = window.setTimeout(() => setSpeech(null), duration);
  }, []);

  const playLuckySound = useCallback(() => {
    if (!soundRef.current) return;
    try {
      const audio = new Audio(`${BASE}/lucky.mp3`);
      audio.volume = 0.5;
      void audio.play().catch(() => undefined);
    } catch {
      /* audio unavailable */
    }
  }, []);

  const runTimed = useCallback(
    (next: PetMode, duration: number, after?: () => void) => {
      clearActionTimer();
      setWalking(false);
      setModeSafe(next);
      actionTimer.current = window.setTimeout(() => {
        actionTimer.current = null;
        if (after) after();
        else setModeSafe('idle');
      }, duration);
    },
    [clearActionTimer, setModeSafe]
  );

  const triggerLucky = useCallback(() => {
    clearActionTimer();
    setWalking(false);
    setMenuOpen(false);
    setFlipped(false);
    setPlus(true);
    setModeSafe('lucky');
    showSpeech('功德 +1！好运分你一半～', 4200);
    playLuckySound();
    actionTimer.current = window.setTimeout(() => {
      actionTimer.current = null;
      setPlus(false);
      setModeSafe('idle');
    }, 4600);
  }, [clearActionTimer, playLuckySound, setModeSafe, showSpeech]);

  const saySomething = useCallback(
    (text?: string) => {
      let next = text;
      if (!next) {
        let index = Math.floor(Math.random() * QUOTES.length);
        if (index === lastQuote.current) index = (index + 1) % QUOTES.length;
        lastQuote.current = index;
        next = QUOTES[index];
      }
      showSpeech(next, 4200);
    },
    [showSpeech]
  );

  const poke = useCallback(() => {
    if (modeRef.current === 'sleep') {
      clearActionTimer();
      setModeSafe('idle');
      showSpeech('唔……我醒啦，别戳了别戳了。', 3200);
      return;
    }
    saySomething();
    runTimed('sit', 1500);
  }, [clearActionTimer, runTimed, saySomething, setModeSafe, showSpeech]);

  // 初始化：尺寸、位置、音效偏好
  useEffect(() => {
    const nextSize = preferredSize();
    sizeRef.current = nextSize;
    setSize(nextSize);

    let saved: { x?: unknown; y?: unknown } | null = null;
    try {
      saved = JSON.parse(localStorage.getItem(POSITION_KEY) ?? 'null');
    } catch {
      saved = null;
    }
    const { maxX, maxY } = positionLimits(nextSize);
    if (typeof saved?.x === 'number' && typeof saved?.y === 'number' && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
      const initial = { x: clamp(saved.x, 4, maxX), y: clamp(saved.y, 4, maxY) };
      posRef.current = initial;
      setPos(initial);
    } else {
      const initial = defaultPosition(nextSize);
      posRef.current = initial;
      setPos(initial);
    }

    try {
      const storedSound = localStorage.getItem(SOUND_KEY);
      if (storedSound === 'off') {
        soundRef.current = false;
        setSoundOn(false);
      }
    } catch {
      /* ignore */
    }

    // 预加载所有动画，切换状态时更顺滑
    Object.values(PET_IMAGES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const onResize = () => {
      const newSize = preferredSize();
      sizeRef.current = newSize;
      setSize(newSize);
      if (posRef.current) updatePos(posRef.current);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [updatePos]);

  // 随机行为
  useEffect(() => {
    if (!pos) return;
    let timer = 0;
    let cancelled = false;

    const schedule = (delay: number) => {
      timer = window.setTimeout(act, delay);
    };

    const act = () => {
      if (cancelled) return;
      const busy = dragRef.current || menuOpen || document.hidden || modeRef.current !== 'idle';
      if (busy) {
        schedule(1800);
        return;
      }
      const roll = Math.random();
      if (roll < 0.14) {
        const direction = Math.random() < 0.5 ? -1 : 1;
        setFlipped(direction < 0);
        setWalking(true);
        setModeSafe('walk');
        const current = posRef.current ?? { x: 0, y: 0 };
        const distance = 46 + Math.random() * 70;
        updatePos({ x: current.x + direction * distance, y: current.y });
        actionTimer.current = window.setTimeout(() => {
          actionTimer.current = null;
          setWalking(false);
          setModeSafe('idle');
        }, 1900);
      } else if (roll < 0.28) {
        runTimed('sit', 3200);
      } else if (roll < 0.38) {
        showSpeech('唔……好困，我先眯一小会儿……', 4200);
        runTimed('sleep', 7600);
      } else if (roll < 0.48) {
        runTimed('scratch', 3600);
      } else if (roll < 0.57) {
        triggerLucky();
      } else if (roll < 0.64) {
        showSpeech('让我看看现在几点了……该起来活动一下啦！', 3600);
        runTimed('clock', 3000);
      } else {
        setFlipped(false);
        saySomething();
      }
      schedule(5200 + Math.random() * 5200);
    };

    schedule(3800 + Math.random() * 2600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pos, menuOpen, runTimed, saySomething, setModeSafe, showSpeech, triggerLucky, updatePos]);

  useEffect(
    () => () => {
      clearActionTimer();
      if (speechTimer.current !== null) window.clearTimeout(speechTimer.current);
      if (clickTimer.current !== null) window.clearTimeout(clickTimer.current);
    },
    [clearActionTimer]
  );

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    if (!posRef.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: posRef.current.x,
      originY: posRef.current.y,
      moved: false,
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 5) {
      drag.moved = true;
      clearActionTimer();
      setWalking(false);
      setMenuOpen(false);
      setFlipped(false);
      setPlus(false);
      setModeSafe('lift');
      showSpeech('哇——别拎着我呀！', 2400);
    }
    if (drag.moved) {
      updatePos({ x: drag.originX + dx, y: drag.originY + dy });
    }
  };

  const finishPointer = (event: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* ignore */
    }

    if (cancelled) {
      setModeSafe('idle');
      return;
    }

    if (drag.moved) {
      setModeSafe('idle');
      updatePos(posRef.current ?? { x: 0, y: 0 }, true);
      showSpeech('呼……站稳了！', 2200);
      return;
    }

    // 没有移动：当作点击（区分单击与双击）
    if (clickTimer.current !== null) {
      window.clearTimeout(clickTimer.current);
      clickTimer.current = null;
      triggerLucky();
    } else {
      clickTimer.current = window.setTimeout(() => {
        clickTimer.current = null;
        poke();
      }, 260);
    }
  };

  const toggleSound = () => {
    const next = !soundRef.current;
    soundRef.current = next;
    setSoundOn(next);
    try {
      localStorage.setItem(SOUND_KEY, next ? 'on' : 'off');
    } catch {
      /* ignore */
    }
  };

  const resetPosition = () => {
    setWalking(false);
    setFlipped(false);
    const next = defaultPosition(sizeRef.current || 116);
    updatePos(next, true);
    setModeSafe('idle');
    setMenuOpen(false);
    showSpeech('好啦，我回老位置待着～', 2600);
  };

  const bubbleOnLeft = (pos?.x ?? 9999) < 250;

  return (
    <div
      data-site-pet="lanqian"
      className="fixed z-[9999] select-none touch-none"
      style={{
        left: pos?.x ?? 0,
        top: pos?.y ?? 0,
        width: size || 116,
        height: size || 116,
        visibility: pos ? 'visible' : 'hidden',
        transition: walking ? 'left 1.9s linear' : 'none',
      }}
    >
      <style>{`
        @keyframes lanqian-pop {
          from { opacity: 0; transform: translateY(8px) scale(0.94); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes lanqian-plus {
          0% { opacity: 0; transform: translateY(10px) scale(0.8); }
          18% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-26px) scale(1.05); }
        }
        @keyframes lanqian-bounce {
          0%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
      `}</style>

      {/* 台词气泡 */}
      {speech && (
        <div
          key={speech.key}
          role="status"
          className="pointer-events-none absolute bottom-full z-20 mb-3 w-max max-w-[230px] sm:max-w-[260px]"
          style={{ right: bubbleOnLeft ? 'auto' : 0, left: bubbleOnLeft ? 0 : 'auto' }}
        >
          <div
            className="relative rounded-[18px] border border-[#efcfc4] bg-[#fff6ef]/95 px-3.5 py-2.5 text-[13px] font-medium leading-relaxed text-[#5b4741] shadow-[0_10px_30px_-10px_rgba(180,120,100,0.45)] backdrop-blur-sm dark:border-slate-600 dark:bg-slate-800/95 dark:text-slate-100 sm:text-sm"
            style={{ animation: 'lanqian-pop 0.24s ease-out' }}
          >
            {speech.text}
            <span
              className="absolute -bottom-[6px] h-3 w-3 rotate-45 border-b border-r border-[#efcfc4] bg-[#fff6ef] dark:border-slate-600 dark:bg-slate-800"
              style={{ [bubbleOnLeft ? 'left' : 'right']: 26 } as CSSProperties}
              aria-hidden="true"
            />
          </div>
        </div>
      )}

      {/* 功德 +1 浮动动画 */}
      {plus && (
        <img
          src={`${BASE}/bubble.gif`}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute -top-3 right-0 z-30 w-16 sm:w-20"
          style={{ animation: 'lanqian-plus 2.4s ease-out infinite' }}
        />
      )}

      {/* 右键菜单 */}
      {menuOpen && (
        <div
          className="absolute bottom-full right-0 z-40 mb-3 w-40 overflow-hidden rounded-2xl border border-white/70 bg-white/90 p-1.5 text-[13px] font-medium text-slate-700 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-800/95 dark:text-slate-100"
          role="menu"
        >
          {[
            { label: '摸摸头', action: () => { setMenuOpen(false); poke(); } },
            { label: '功德 +1', action: () => { setMenuOpen(false); triggerLucky(); } },
            { label: '喝口水', action: () => { setMenuOpen(false); showSpeech('咕嘟咕嘟……你也要记得多喝水哦～', 3600); runTimed('drink', 3400); } },
            { label: '打个盹', action: () => { setMenuOpen(false); showSpeech('唔……好困，我先眯一小会儿……', 4200); runTimed('sleep', 6400); } },
            { label: soundOn ? '关闭音效' : '开启音效', action: toggleSound },
            { label: '回到右下角', action: resetPosition },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              onClick={item.action}
              className="block w-full rounded-xl px-3 py-1.5 text-left transition-colors hover:bg-[#ffe6da] dark:hover:bg-white/10"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* 宠物本体 */}
      <div
        role="button"
        tabIndex={0}
        aria-label="小蓝前桌面宠物：点击说话，双击功德加一，拖动可移动，右键打开菜单"
        title="小蓝前 · 单击说话 / 双击功德+1 / 拖动移动 / 右键菜单"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => finishPointer(event, false)}
        onPointerCancel={(event) => finishPointer(event, true)}
        onContextMenu={(event) => {
          event.preventDefault();
          clearActionTimer();
          setWalking(false);
          setPlus(false);
          setModeSafe('idle');
          setMenuOpen((open) => !open);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            poke();
          }
          if (event.key === 'Escape') setMenuOpen(false);
        }}
        className="h-full w-full cursor-grab outline-none transition-transform hover:scale-[1.03] active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-pink-300/80 rounded-2xl"
      >
        <img
          src={PET_IMAGES[mode]}
          alt="小蓝前"
          draggable={false}
          className="h-full w-full object-contain"
          style={{
            transform: flipped ? 'scaleX(-1)' : undefined,
            filter: 'drop-shadow(0 12px 18px rgba(80,45,60,0.22))',
          }}
        />
      </div>
    </div>
  );
}
