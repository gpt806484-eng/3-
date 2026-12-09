"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAge, AgePicker } from "@/components/AgeContext";
import { quizzes, skillSuggestions, type QuizQuestion } from "@/lib/content/quizzes";
import { FeedbackBox, ProgressDots } from "@/components/games/shared";
import { awardBadge } from "@/lib/content/extras";
import { saveLocalQuizResult } from "@/lib/local-classes";
import { useScore } from "@/components/ScoreContext";

type SkillStat = { skill: string; correct: number; total: number };

const promptOf = (q: QuizQuestion) => q.prompt;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* سؤال ترتيب داخل الاختبار */
function OrderQuestion({
  steps,
  onDone,
}: {
  steps: string[];
  onDone: (correct: boolean) => void;
}) {
  const [pool, setPool] = useState(() => shuffle(steps));
  const [chosen, setChosen] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const correct = chosen.every((s, i) => s === steps[i]) && chosen.length === steps.length;

  return (
    <div>
      <ol className="grid gap-2" aria-label="ترتيبك">
        {chosen.map((s, i) => (
          <li
            key={s}
            className={`flex items-center gap-2 rounded-2xl border-2 p-3 font-bold ${
              checked
                ? s === steps[i]
                  ? "border-brand bg-brand-light"
                  : "border-coral bg-coral-soft"
                : "border-brand/30 bg-brand-light/50"
            }`}
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-sm text-white">{i + 1}</span>
            <span className="flex-1">{s}</span>
            {!checked && (
              <button
                type="button"
                aria-label={`إزالة ${s}`}
                onClick={() => {
                  setChosen(chosen.filter((x) => x !== s));
                  setPool([...pool, s]);
                }}
                className="rounded-full bg-ivory px-2.5 py-1 text-sm"
              >
                ↩️
              </button>
            )}
          </li>
        ))}
      </ol>
      {pool.length > 0 && (
        <div className="mt-3 grid gap-2">
          {pool.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setChosen([...chosen, s]);
                setPool(pool.filter((x) => x !== s));
              }}
              className="rounded-2xl border-2 border-ivory-dark bg-ivory p-3 text-right font-bold hover:border-brand"
            >
              {s}
            </button>
          ))}
        </div>
      )}
      {chosen.length === steps.length && !checked && (
        <button
          type="button"
          onClick={() => {
            setChecked(true);
            onDone(correct);
          }}
          className="mt-4 w-full rounded-full bg-sun px-6 py-3 font-extrabold text-ink hover:brightness-95"
        >
          تحقق من ترتيبي ✔️
        </button>
      )}
    </div>
  );
}

export default function QuizRunner() {
  const { age } = useAge();
  return <QuizInner key={age} age={age} />;
}

function QuizInner({ age }: { age: ReturnType<typeof useAge>["age"] }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [orderResult, setOrderResult] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [skillMap, setSkillMap] = useState<Record<string, SkillStat>>({});
  const [done, setDone] = useState(false);
  const [orderKey, setOrderKey] = useState(0);
  const [log, setLog] = useState<
    { prompt: string; given: string; correctText: string; explain: string; skill: string }[]
  >([]);
  const [reviewOnly, setReviewOnly] = useState(false);
  const { addPoints } = useScore();

  // حفظ اختياري للنتيجة في صف المعلم
  const [classCode, setClassCode] = useState("");
  const [studentCode, setStudentCode] = useState("");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "ok" | "error">("idle");
  const [saveMsg, setSaveMsg] = useState("");

  const allQuestions = quizzes[age];
  const wrongPrompts = useMemo(() => new Set(log.map((l) => l.prompt)), [log]);
  const questions =
    reviewOnly && wrongPrompts.size
      ? allQuestions.filter((x) => wrongPrompts.has(promptOf(x)))
      : allQuestions;
  const q: QuizQuestion = questions[Math.min(index, questions.length - 1)];
  const answered = q.type === "order" ? orderResult !== null : picked !== null;
  const percent = Math.round((score / Math.max(questions.length, 1)) * 100);

  const recordSkill = (skill: string, correct: boolean) => {
    setSkillMap((m) => {
      const cur = m[skill] ?? { skill, correct: 0, total: 0 };
      return {
        ...m,
        [skill]: { skill, correct: cur.correct + (correct ? 1 : 0), total: cur.total + 1 },
      };
    });
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setDone(true);
      awardBadge("safe-explorer");
    } else {
      setIndex(index + 1);
      setPicked(null);
      setOrderResult(null);
      setOrderKey((k) => k + 1);
    }
  };

  const restart = (onlyWrong = false) => {
    if (!onlyWrong) {
      setLog([]);
      setSkillMap({});
      setReviewOnly(false);
    }
    setIndex(0);
    setPicked(null);
    setOrderResult(null);
    setScore(0);
    setDone(false);
    setOrderKey((k) => k + 1);
    setSaveState("idle");
    setSaveMsg("");
  };

  const skills = useMemo(() => Object.values(skillMap), [skillMap]);
  const mastered = skills.filter((s) => s.correct === s.total);
  const needsWork = skills.filter((s) => s.correct < s.total);

  const saveResult = async () => {
    if (!classCode.trim() || !studentCode.trim()) {
      setSaveState("error");
      setSaveMsg("أدخل رمز الصف ورمز الطالب أولًا.");
      return;
    }
    setSaveState("saving");
    try {
      const res = await fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classCode: classCode.trim(),
          studentCode: studentCode.trim(),
          quizId: `quiz-${age}`,
          score,
          total: questions.length,
          skills,
        }),
      });
      const data = await res.json();
      if (res.status === 503 && data?.code === "DB_NOT_CONFIGURED") {
        saveLocalQuizResult({
          classCode: classCode.trim(),
          studentCode: studentCode.trim(),
          quizId: `quiz-${age}`,
          score,
          total: questions.length,
          skills,
        });
        setSaveState("ok");
        setSaveMsg("تم حفظ نتيجتك في صفك على هذا الجهاز بنجاح! 🎉");
        return;
      }
      if (!res.ok) throw new Error(data.error ?? "تعذر الحفظ");
      setSaveState("ok");
      setSaveMsg("تم حفظ نتيجتك في صفك بنجاح! 🎉");
    } catch (e) {
      setSaveState("error");
      setSaveMsg(e instanceof Error ? e.message : "تعذر الحفظ، تأكد من الرموز وحاول مجددًا.");
    }
  };

  if (done) {
    return (
      <div className="grid gap-5">
        <div className="rounded-3xl border-4 border-sun bg-white p-6 text-center shadow-lg">
          <p className="text-5xl" aria-hidden>{percent >= 80 ? "🏆" : percent >= 50 ? "🎉" : "🌱"}</p>
          <h2 className="mt-2 text-2xl font-extrabold text-brand-dark">أنهيت الاختبار!</h2>
          <p className="mt-2 text-xl">
            إجاباتك الصحيحة: <strong>{score}</strong> من <strong>{questions.length}</strong>
          </p>

          {/* النسبة المئوية */}
          <div className="mx-auto mt-4 grid max-w-xs place-items-center">
            <div className="relative h-28 w-28">
              <svg viewBox="0 0 36 36" className="h-28 w-28 -rotate-90" role="img" aria-label={`نسبة النجاح ${percent}%`}>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#efe6d4" strokeWidth="4" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke={percent >= 80 ? "#247C69" : percent >= 50 ? "#F2C94C" : "#E98269"}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${percent} ${100 - percent}`}
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center text-2xl font-extrabold text-brand-dark">
                {percent}%
              </span>
            </div>
            <p className="mt-2 font-extrabold">
              {percent >= 80
                ? "ممتاز! أنت خبير سلامة حقيقي 👏"
                : percent >= 50
                ? "جيد جدًا — راجع الأسئلة الخاطئة وستصل إلى الامتياز 💪"
                : "بداية جيدة! راجع الدروس ثم أعد الاختبار 🌱"}
            </p>
          </div>

          <p className="mt-3 inline-block rounded-full bg-sun-soft border-2 border-sun px-4 py-1.5 font-bold">
            🧭 حصلت على شارة «مستكشف الطريق الآمن»
          </p>
          {reviewOnly && (
            <p className="mt-2 inline-block w-full rounded-xl bg-brand-light px-3 py-1.5 text-sm font-bold text-brand-dark">
              هذه نتيجة مراجعة الأسئلة التي أخطأت فيها سابقًا.
            </p>
          )}
        </div>

        {/* مراجعة الإجابات الخاطئة */}
        {log.length > 0 && (
          <div className="rounded-3xl bg-white p-5 shadow">
            <h3 className="font-extrabold text-brand-dark">📝 مراجعة إجاباتك الخاطئة ({log.length})</h3>
            <ul className="mt-3 grid gap-3">
              {log.map((l, i) => (
                <li key={i} className="rounded-2xl border-2 border-coral bg-coral-soft p-4">
                  <p className="font-extrabold">س: {l.prompt}</p>
                  <p className="mt-1 text-sm font-bold text-ink/80">إجابتك: {l.given} ❌</p>
                  <p className="mt-1 text-sm font-bold text-brand-dark">الإجابة الصحيحة: {l.correctText} ✅</p>
                  <p className="mt-1 text-sm leading-relaxed">💡 {l.explain}</p>
                  <p className="mt-1 text-xs font-bold text-ink/60">المهارة: {l.skill}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-brand-light p-5">
            <h3 className="font-extrabold text-brand-dark">💪 مهارات أتقنتها</h3>
            {mastered.length ? (
              <ul className="mt-2 grid gap-1 text-sm font-bold">
                {mastered.map((s) => (
                  <li key={s.skill}>✅ {s.skill} ({s.correct}/{s.total})</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm">كل مهارة تحتاج تدريبًا بعد — وهذا طبيعي تمامًا!</p>
            )}
          </div>
          <div className="rounded-3xl bg-coral-soft p-5">
            <h3 className="font-extrabold">🌱 مهارات نراجعها معًا</h3>
            {needsWork.length ? (
              <ul className="mt-2 grid gap-2 text-sm font-bold">
                {needsWork.map((s) => {
                  const sug = skillSuggestions[s.skill];
                  return (
                    <li key={s.skill}>
                      🔄 {s.skill} ({s.correct}/{s.total})
                      {sug && (
                        <>
                          {" — "}
                          <Link href={sug.href} className="text-brand-dark underline">
                            {sug.label}
                          </Link>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2 text-sm font-bold">لا شيء! أتقنت كل المهارات 🎉</p>
            )}
          </div>
        </div>

        {/* حفظ اختياري للنتيجة */}
        <div className="rounded-3xl bg-white p-5 shadow">
          <h3 className="font-extrabold text-brand-dark">🏫 هل أنت في صف مشارك؟ (اختياري)</h3>
          <p className="mt-1 text-sm text-ink/70">
            إذا أعطاك معلمك رمز الصف ورمزك الخاص، يمكنك حفظ نتيجتك ليراها
            المعلم. لا نحفظ أي اسم حقيقي — الرموز فقط.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <label className="flex-1 min-w-40 text-sm font-bold">
              رمز الصف
              <input
                value={classCode}
                onChange={(e) => setClassCode(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-ivory-dark p-2.5 font-mono"
                placeholder="مثال: QS7K2M"
              />
            </label>
            <label className="flex-1 min-w-40 text-sm font-bold">
              رمز الطالب
              <input
                value={studentCode}
                onChange={(e) => setStudentCode(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-ivory-dark p-2.5 font-mono"
                placeholder="مثال: T4"
              />
            </label>
          </div>
          <button
            type="button"
            onClick={saveResult}
            disabled={saveState === "saving" || saveState === "ok"}
            className="mt-3 rounded-full bg-brand px-6 py-2.5 font-extrabold text-white hover:bg-brand-dark disabled:opacity-50"
          >
            {saveState === "saving" ? "جارٍ الحفظ..." : saveState === "ok" ? "تم الحفظ ✓" : "احفظ نتيجتي في صفي"}
          </button>
          {saveMsg && (
            <p className={`mt-2 text-sm font-bold ${saveState === "ok" ? "text-brand-dark" : "text-coral"}`} role="status">
              {saveMsg}
            </p>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => restart(false)} className="rounded-full bg-sun px-6 py-2.5 font-extrabold text-ink hover:brightness-95">
            🔄 أعد الاختبار كاملًا
          </button>
          {log.length > 0 && !reviewOnly && (
            <button type="button" onClick={() => restart(true)} className="rounded-full bg-brand px-6 py-2.5 font-extrabold text-white hover:bg-brand-dark">
              🎯 أعد الأسئلة الخاطئة فقط ({log.length})
            </button>
          )}
          <Link href="/games" className="rounded-full border-2 border-brand px-6 py-2.5 font-extrabold text-brand-dark hover:bg-brand-light">
            🎮 إلى الألعاب
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <ProgressDots current={index} total={questions.length} />
        <span className="text-sm font-bold text-ink/60">⭐ {score}</span>
      </div>
      <p className="text-xs font-bold text-coral">
        {q.type === "order" ? "ترتيب خطوات" : q.type === "truefalse" ? "صح أم خطأ" : q.type === "situation" ? "موقف واقعي" : "اختيار من متعدد"}
        {" · "}المهارة: {q.skill}
      </p>
      <h2 className="mt-1 text-xl font-extrabold leading-relaxed">{q.prompt}</h2>

      {q.type === "order" ? (
        <div className="mt-4">
          <OrderQuestion
            key={orderKey}
            steps={q.steps}
            onDone={(correct) => {
              setOrderResult(correct);
              if (correct) {
                setScore((s) => s + 1);
                addPoints(8);
              } else {
                setLog((l) => [
                  ...l.filter((x) => x.prompt !== q.prompt),
                  {
                    prompt: q.prompt,
                    given: "ترتيب غير صحيح للخطوات",
                    correctText: q.type === "order" ? q.steps.join(" ← ") : "",
                    explain: q.explain,
                    skill: q.skill,
                  },
                ]);
              }
              recordSkill(q.skill, correct);
            }}
          />
          {orderResult !== null && <FeedbackBox correct={orderResult} text={q.explain} />}
        </div>
      ) : (
        <div className="mt-4 grid gap-3">
          {q.options.map((opt, i) => {
            let style = "border-ivory-dark bg-ivory hover:border-brand";
            if (picked !== null) {
              if (i === q.correctIndex) style = "border-brand bg-brand-light";
              else if (i === picked) style = "border-coral bg-coral-soft";
              else style = "border-ivory-dark bg-ivory opacity-60";
            }
            return (
              <button
                key={i}
                type="button"
                disabled={picked !== null}
                onClick={() => {
                  setPicked(i);
                  const correct = i === q.correctIndex;
                  if (correct) {
                    setScore((s) => s + 1);
                    addPoints(5);
                  } else {
                    setLog((l) => [
                      ...l.filter((x) => x.prompt !== q.prompt),
                      {
                        prompt: q.prompt,
                        given: opt,
                        correctText: q.options[q.correctIndex],
                        explain: q.explain,
                        skill: q.skill,
                      },
                    ]);
                  }
                  recordSkill(q.skill, correct);
                }}
                className={`rounded-2xl border-2 p-4 text-right text-lg font-bold transition-colors ${style}`}
              >
                {opt}
              </button>
            );
          })}
          {picked !== null && <FeedbackBox correct={picked === q.correctIndex} text={q.explain} />}
        </div>
      )}

      {answered && (
        <button
          type="button"
          onClick={next}
          className="mt-4 w-full rounded-full bg-sun px-6 py-3 text-lg font-extrabold text-ink hover:brightness-95"
        >
          {index + 1 >= questions.length ? "شاهد نتيجتي 🏁" : "السؤال التالي ←"}
        </button>
      )}
    </div>
  );
}
