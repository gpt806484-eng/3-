"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type AgeGroup = "5-6" | "7-8" | "9-10";

export const AGE_GROUPS: { id: AgeGroup; label: string; emoji: string; desc: string }[] = [
  { id: "5-6", label: "من 5 إلى 6 سنوات", emoji: "🧒", desc: "كلمات بسيطة وصور كبيرة" },
  { id: "7-8", label: "من 7 إلى 8 سنوات", emoji: "👧", desc: "مواقف من الحي والمدرسة" },
  { id: "9-10", label: "من 9 إلى 10 سنوات", emoji: "🧑", desc: "قرارات وتحدّيات أصعب" },
];

type AgeContextValue = {
  age: AgeGroup;
  setAge: (a: AgeGroup) => void;
  chosen: boolean;
};

const AgeContext = createContext<AgeContextValue>({
  age: "7-8",
  setAge: () => {},
  chosen: false,
});

export function AgeProvider({ children }: { children: ReactNode }) {
  const [age, setAgeState] = useState<AgeGroup>("7-8");
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("safe-street-age");
      if (saved === "5-6" || saved === "7-8" || saved === "9-10") {
        setAgeState(saved);
        setChosen(true);
      }
    } catch {
      // التخزين المحلي غير متاح — نتابع بالقيمة الافتراضية
    }
  }, []);

  const setAge = (a: AgeGroup) => {
    setAgeState(a);
    setChosen(true);
    try {
      window.localStorage.setItem("safe-street-age", a);
    } catch {
      // تجاهل أخطاء التخزين
    }
  };

  return (
    <AgeContext.Provider value={{ age, setAge, chosen }}>
      {children}
    </AgeContext.Provider>
  );
}

export function useAge() {
  return useContext(AgeContext);
}

/** مكوّن اختيار العمر — يُستخدم في الرئيسية وصفحات الأنشطة */
export function AgePicker({ compact = false }: { compact?: boolean }) {
  const { age, setAge, chosen } = useAge();
  return (
    <div className={compact ? "flex flex-wrap gap-2 justify-center" : "grid gap-4 sm:grid-cols-3"}>
      {AGE_GROUPS.map((g) => {
        const active = chosen && age === g.id;
        return (
          <button
            key={g.id}
            type="button"
            onClick={() => setAge(g.id)}
            aria-pressed={active}
            className={
              compact
                ? `rounded-full px-4 py-2 text-sm font-bold border-2 transition-colors ${
                    active
                      ? "bg-brand text-white border-brand"
                      : "bg-white text-brand border-brand/40 hover:border-brand"
                  }`
                : `card-pop rounded-3xl border-4 p-5 text-center bg-white ${
                    active ? "border-sun shadow-lg" : "border-transparent shadow"
                  }`
            }
          >
            {compact ? (
              <span>
                {g.emoji} {g.label}
              </span>
            ) : (
              <span className="block">
                <span className="text-4xl block mb-2" aria-hidden>
                  {g.emoji}
                </span>
                <span className="block text-lg font-extrabold text-brand-dark">
                  أنا {g.label}
                </span>
                <span className="block text-sm text-ink/70 mt-1">{g.desc}</span>
                {active && (
                  <span className="mt-2 inline-block rounded-full bg-sun px-3 py-0.5 text-xs font-bold text-ink">
                    ✓ هذا عمري
                  </span>
                )}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
