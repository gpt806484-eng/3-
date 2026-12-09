"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export const LEVELS = [
  { min: 0, title: "مستكشف مبتدئ", icon: "🌱" },
  { min: 60, title: "مراقب الطريق", icon: "👀" },
  { min: 150, title: "بطل الرصيف", icon: "🦸" },
  { min: 280, title: "خبير السلامة", icon: "🏆" },
  { min: 450, title: "أسطورة الشارع الآمن", icon: "🌟" },
];

const KEY = "safe-street-points";

type ScoreValue = {
  points: number;
  levelIndex: number;
  level: (typeof LEVELS)[number];
  nextLevel: (typeof LEVELS)[number] | null;
  progressToNext: number;
  addPoints: (n: number) => void;
  resetPoints: () => void;
  ready: boolean;
};

const ScoreContext = createContext<ScoreValue>({
  points: 0,
  levelIndex: 0,
  level: LEVELS[0],
  nextLevel: LEVELS[1],
  progressToNext: 0,
  addPoints: () => {},
  resetPoints: () => {},
  ready: false,
});

export function ScoreProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(KEY) ?? "0");
      if (Number.isFinite(saved) && saved > 0) setPoints(saved);
    } catch {
      // التخزين المحلي غير متاح
    }
    setReady(true);
  }, []);

  const addPoints = (n: number) => {
    setPoints((p) => {
      const next = Math.max(0, p + n);
      try {
        window.localStorage.setItem(KEY, String(next));
      } catch {
        // تجاهل أخطاء التخزين
      }
      return next;
    });
  };

  const resetPoints = () => {
    setPoints(0);
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      // تجاهل أخطاء التخزين
    }
  };

  let levelIndex = 0;
  for (let i = 0; i < LEVELS.length; i++) if (points >= LEVELS[i].min) levelIndex = i;
  const level = LEVELS[levelIndex];
  const nextLevel = LEVELS[levelIndex + 1] ?? null;
  const span = nextLevel ? nextLevel.min - level.min : 1;
  const progressToNext = nextLevel
    ? Math.min(100, Math.round(((points - level.min) / span) * 100))
    : 100;

  return (
    <ScoreContext.Provider
      value={{ points, levelIndex, level, nextLevel, progressToNext, addPoints, resetPoints, ready }}
    >
      {children}
    </ScoreContext.Provider>
  );
}

export function useScore() {
  return useContext(ScoreContext);
}

/** شريط النقاط والمستوى — يظهر أعلى الألعاب والاختبار */
export function ScoreBar() {
  const { points, level, nextLevel, progressToNext, resetPoints, ready } = useScore();
  if (!ready) return null;
  return (
    <div className="mb-4 rounded-2xl border-2 border-sun bg-sun-soft p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-extrabold text-ink">
          <span aria-hidden>{level.icon}</span> {level.title} · <span className="text-brand-dark">{points} نقطة</span>
        </p>
        {points > 0 && (
          <button
            type="button"
            onClick={resetPoints}
            className="rounded-full border border-ink/20 bg-white px-3 py-1 text-xs font-bold text-ink/70 hover:bg-coral-soft"
          >
            تصفير النقاط
          </button>
        )}
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${progressToNext}%` }} />
      </div>
      {nextLevel && (
        <p className="mt-1 text-xs font-bold text-ink/60">
          تبقى {nextLevel.min - points} نقطة للوصول إلى «{nextLevel.title}»
        </p>
      )}
    </div>
  );
}
